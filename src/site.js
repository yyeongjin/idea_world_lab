const DEFAULT_SITE_ORIGIN = 'https://ideaworldlab.com';

export const SITE_NAME = 'idea_world_lab';
export const SITE_ORIGIN = normalizeOrigin(
  process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_ORIGIN,
);

export function absoluteUrl(path = '/') {
  return new URL(path, `${SITE_ORIGIN}/`).toString();
}

export function buildSiteVerificationMetadata() {
  const verification = {};
  const google = readEnvironmentValue('GOOGLE_SITE_VERIFICATION');
  const yandex = readEnvironmentValue('YANDEX_SITE_VERIFICATION');
  const other = Object.fromEntries(
    [
      ['msvalidate.01', readEnvironmentValue('BING_SITE_VERIFICATION')],
      ['naver-site-verification', readEnvironmentValue('NAVER_SITE_VERIFICATION')],
      ['baidu-site-verification', readEnvironmentValue('BAIDU_SITE_VERIFICATION')],
    ].filter(([, value]) => value),
  );

  if (google) {
    verification.google = google;
  }
  if (yandex) {
    verification.yandex = yandex;
  }
  if (Object.keys(other).length > 0) {
    verification.other = other;
  }

  return Object.keys(verification).length > 0 ? verification : undefined;
}

function normalizeOrigin(value) {
  try {
    const url = new URL(value);
    return url.origin;
  } catch {
    return DEFAULT_SITE_ORIGIN;
  }
}

function readEnvironmentValue(name) {
  return process.env[name]?.trim() || '';
}
