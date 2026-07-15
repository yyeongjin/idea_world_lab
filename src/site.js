const DEFAULT_SITE_ORIGIN = 'https://ideaworldlab.com';

export const SITE_NAME = 'idea_world_lab';
export const GITHUB_URL = 'https://github.com/yyeongjin/idea_world_lab';
export const SITE_ORIGIN = normalizeOrigin(
  process.env.SITE_URL || process.env.NEXT_PUBLIC_SITE_URL || DEFAULT_SITE_ORIGIN,
);
export const SOCIAL_IMAGE_ALT = `${SITE_NAME} multilingual development journal`;
export const SOCIAL_IMAGE_URL = absoluteUrl('/social-card.png');
export const SOCIAL_IMAGE = {
  alt: SOCIAL_IMAGE_ALT,
  height: 630,
  url: SOCIAL_IMAGE_URL,
  width: 1200,
};

export function absoluteUrl(path = '/') {
  return new URL(path, `${SITE_ORIGIN}/`).toString();
}

export function buildWebsiteStructuredData(lang, languages) {
  const activeLanguage = languages.find((language) => language.code === lang) || languages[0];
  const languageLocales = languages.map((language) => language.locale);

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@id': `${SITE_ORIGIN}/#website`,
        '@type': 'WebSite',
        inLanguage: languageLocales,
        name: SITE_NAME,
        sameAs: [GITHUB_URL],
        url: SITE_ORIGIN,
      },
      {
        '@id': `${absoluteUrl(`/${lang}/about`)}#blog`,
        '@type': 'Blog',
        inLanguage: activeLanguage?.locale || lang,
        isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
        name: `${SITE_NAME} Dev Journal`,
        url: absoluteUrl(`/${lang}/about`),
      },
    ],
  };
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
