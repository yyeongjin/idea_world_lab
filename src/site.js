const DEFAULT_SITE_ORIGIN = 'https://ideaworldlab.com';

export const SITE_NAME = 'idea_world_lab';
export const SITE_ORIGIN = normalizeOrigin(
  process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_ORIGIN,
);

export function absoluteUrl(path = '/') {
  return new URL(path, `${SITE_ORIGIN}/`).toString();
}

function normalizeOrigin(value) {
  try {
    const url = new URL(value);
    return url.origin;
  } catch {
    return DEFAULT_SITE_ORIGIN;
  }
}
