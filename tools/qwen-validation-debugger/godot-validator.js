/* eslint-disable no-await-in-loop */

import { spawn } from 'node:child_process';
import { constants } from 'node:fs';
import { access, mkdtemp, rm, stat, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import process from 'node:process';

const DEFAULT_VALIDATOR_ROOT = path.join(
  os.homedir(),
  '.local',
  'share',
  'mac_workflow',
  'godot-validators',
);

const ENGINE_CONFIG = {
  godot3: {
    envName: 'GODOT3_BIN',
    candidates: [
      path.join(DEFAULT_VALIDATOR_ROOT, 'Godot3.app', 'Contents', 'MacOS', 'Godot'),
      '/Applications/Godot3.app/Contents/MacOS/Godot',
    ],
    args: ['--no-window', '--check-only', '--script'],
    smokeArgs: ['--no-window', '--script'],
    runnerSource: `extends SceneTree

var instance = null

func _init():
	print("QWEN_GODOT_SMOKE_STARTED")
	var source = load("res://snippet.gd")
	if source == null:
		quit(2)
		return
	instance = source.new()
	if instance is Node:
		get_root().add_child(instance)
	quit()
`,
  },
  godot4: {
    envName: 'GODOT4_BIN',
    candidates: [
      path.join(DEFAULT_VALIDATOR_ROOT, 'Godot4.app', 'Contents', 'MacOS', 'Godot'),
      '/Applications/Godot4.app/Contents/MacOS/Godot',
      '/Applications/Godot.app/Contents/MacOS/Godot',
    ],
    args: ['--headless', '--check-only', '--script'],
    smokeArgs: ['--headless', '--script'],
    runnerSource: `extends SceneTree

var instance = null

func _initialize():
	print("QWEN_GODOT_SMOKE_STARTED")
	var source = load("res://snippet.gd")
	if source == null:
		quit(2)
		return
	instance = source.new()
	if instance is Node:
		root.add_child(instance)
	quit()
`,
  },
};

export function hasExtendsDeclaration(sourceCode) {
  return /^\s*extends\s+[^\s#]+/m.test(sourceCode);
}

export function getValidationVersions(targetVersion) {
  if (targetVersion === 'common') {
    return ['godot3', 'godot4'];
  }
  if (targetVersion === 'godot3' || targetVersion === 'godot4') {
    return [targetVersion];
  }
  throw new Error(`unsupported targetVersion: ${targetVersion}`);
}

export function hasGodotValidationFailure(output) {
  const normalizedOutput = String(output ?? '').replaceAll(
    new RegExp(`${String.fromCharCode(27)}\\[[0-9;]*m`, 'g'),
    '',
  );
  return /(?:^|\n)\s*(?:SCRIPT ERROR:|ERROR:)|Parse Error:|Failed to load script/i.test(
    normalizedOutput,
  );
}

export async function validateGodotSource({ targetVersion, sourceCode }) {
  if (!hasExtendsDeclaration(sourceCode)) {
    return {
      valid: false,
      diagnostic: 'source_code must include an explicit extends declaration',
    };
  }

  for (const version of getValidationVersions(targetVersion)) {
    const binary = await resolveGodotBinary(version);
    if (!binary) {
      const envName = ENGINE_CONFIG[version].envName;
      throw new Error(`${version} validator is unavailable; set ${envName}`);
    }
    const result = await checkWithEngine({ version, binary, sourceCode });
    if (!result.valid) {
      return result;
    }
  }

  return { valid: true, diagnostic: '' };
}

async function resolveGodotBinary(version) {
  const config = ENGINE_CONFIG[version];
  const configured = String(process.env[config.envName] ?? '').trim();
  const candidates = configured ? [configured, ...config.candidates] : config.candidates;
  for (const candidate of candidates) {
    try {
      const candidateStat = await stat(candidate);
      if (!candidateStat.isFile()) {
        continue;
      }
      await access(candidate, constants.X_OK);
      return candidate;
    } catch {
      // Try the next configured location.
    }
  }
  return '';
}

async function checkWithEngine({ version, binary, sourceCode }) {
  const tempDirectory = await mkdtemp(path.join(os.tmpdir(), 'qwen-godot-check-'));
  const scriptPath = path.join(tempDirectory, 'snippet.gd');
  const runnerPath = path.join(tempDirectory, 'runner.gd');
  try {
    await writeFile(scriptPath, `${sourceCode.trim()}\n`, 'utf8');
    const syntaxResult = await runProcess(binary, [...ENGINE_CONFIG[version].args, scriptPath], {
      cwd: tempDirectory,
      timeoutMs: 30_000,
    });
    if (
      syntaxResult.exitCode !== 0 ||
      hasGodotValidationFailure(syntaxResult.output)
    ) {
      return {
        valid: false,
        diagnostic: sanitizeDiagnostic(syntaxResult.output, tempDirectory, version, 'syntax'),
      };
    }

    await writeFile(runnerPath, ENGINE_CONFIG[version].runnerSource, 'utf8');
    const smokeResult = await runProcess(
      binary,
      [...ENGINE_CONFIG[version].smokeArgs, runnerPath],
      {
        cwd: tempDirectory,
        timeoutMs: 30_000,
      },
    );
    if (
      smokeResult.exitCode === 0 &&
      smokeResult.output.includes('QWEN_GODOT_SMOKE_STARTED') &&
      !hasGodotValidationFailure(smokeResult.output)
    ) {
      return { valid: true, diagnostic: '' };
    }
    if (!smokeResult.output.includes('QWEN_GODOT_SMOKE_STARTED')) {
      smokeResult.output += '\nruntime smoke runner did not start';
    }
    return {
      valid: false,
      diagnostic: sanitizeDiagnostic(smokeResult.output, tempDirectory, version, 'runtime smoke'),
    };
  } finally {
    await rm(tempDirectory, { recursive: true, force: true });
  }
}

function runProcess(command, args, { cwd, timeoutMs }) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { cwd, stdio: ['ignore', 'pipe', 'pipe'] });
    let output = '';
    let timedOut = false;
    const timeout = setTimeout(() => {
      timedOut = true;
      child.kill('SIGKILL');
    }, timeoutMs);

    child.stdout.on('data', (chunk) => {
      output += chunk;
    });
    child.stderr.on('data', (chunk) => {
      output += chunk;
    });
    child.on('error', (error) => {
      clearTimeout(timeout);
      reject(error);
    });
    child.on('close', (exitCode) => {
      clearTimeout(timeout);
      resolve({
        exitCode: timedOut ? 124 : (exitCode ?? 1),
        output: timedOut ? `${output}\nengine validation timed out` : output,
      });
    });
  });
}

function sanitizeDiagnostic(output, tempDirectory, version, phase) {
  const withoutPaths = String(output)
    .split(tempDirectory)
    .join('<temp>')
    .split(os.homedir())
    .join('<home>')
    .replaceAll(new RegExp(`${String.fromCharCode(27)}\\[[0-9;]*m`, 'g'), '');
  const usefulLines = withoutPaths
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(
      (line) =>
        line &&
        !/^\d+:\s/.test(line) &&
        !line.startsWith('Godot Engine v') &&
        !line.startsWith('arguments') &&
        !line.startsWith('Current path:') &&
        !line.startsWith('OpenGL ') &&
        !line.startsWith('Async. ') &&
        !line.startsWith('UNSUPPORTED ') &&
        !line.startsWith('Registered camera '),
    )
    .slice(-12);
  return `${version} ${phase} failed:\n${usefulLines.join('\n')}`.trim();
}
