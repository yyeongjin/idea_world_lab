const DEFAULT_SITE_ORIGIN = 'https://ideaworldlab.com';

export const SITE_NAME = 'idea_world_lab';
export const SITE_ALTERNATE_NAMES = ['Idea World Lab', 'ideaworldlab.com'];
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

export function buildBaseMetadata() {
  return {
    metadataBase: new URL(SITE_ORIGIN),
    title: `${SITE_NAME} | Dev Journal`,
    description:
      'A multilingual engineering journal about Godot documentation, data collection, retrieval, validation, and debugging.',
    openGraph: {
      images: [SOCIAL_IMAGE],
      siteName: SITE_NAME,
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      images: [SOCIAL_IMAGE_URL],
    },
    verification: buildSiteVerificationMetadata(),
  };
}

export function buildEntryPageTitle(entry) {
  const label = entry.categoryLabel || entry.label;
  return `${entry.title} - ${label} | ${SITE_NAME}`;
}

export function buildHomeMetadata({
  canonicalPath,
  data,
  languageCodes,
  xDefaultPath,
}) {
  const description = data.homeEntries[0]?.excerpt || data.copy.subtitle;
  const title = `${SITE_NAME} | ${data.copy.journal}`;
  const locale = data.languages.find((language) => language.code === data.lang)?.locale;

  return {
    alternates: {
      canonical: absoluteUrl(canonicalPath),
      languages: Object.fromEntries([
        ...languageCodes.map((code) => [code, absoluteUrl(`/${code}`)]),
        ['x-default', absoluteUrl(xDefaultPath)],
      ]),
    },
    description,
    openGraph: {
      description,
      images: [SOCIAL_IMAGE],
      ...(locale ? { locale } : {}),
      siteName: SITE_NAME,
      title,
      type: 'website',
      url: absoluteUrl(canonicalPath),
    },
    title,
    twitter: {
      card: 'summary_large_image',
      description,
      images: [SOCIAL_IMAGE_URL],
      title,
    },
  };
}

export function absoluteUrl(path = '/') {
  return new URL(path, `${SITE_ORIGIN}/`).toString();
}

export function buildWebsiteStructuredData(languages) {
  const languageLocales = languages.map((language) => language.locale);

  return {
    '@context': 'https://schema.org',
    '@id': `${SITE_ORIGIN}/#website`,
    '@type': 'WebSite',
    alternateName: SITE_ALTERNATE_NAMES,
    inLanguage: languageLocales,
    name: SITE_NAME,
    sameAs: [GITHUB_URL],
    url: absoluteUrl('/'),
  };
}

export function buildBlogStructuredData(lang, languages) {
  const activeLanguage = languages.find((language) => language.code === lang) || languages[0];

  return {
    '@context': 'https://schema.org',
    '@id': `${absoluteUrl(`/${lang}`)}#blog`,
    '@type': 'Blog',
    inLanguage: activeLanguage?.locale || lang,
    isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
    name: `${SITE_NAME} Dev Journal`,
    url: absoluteUrl(`/${lang}`),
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

export function withDefaultLanguage(languages) {
  if (languages['x-default']) {
    return languages;
  }
  const fallback = languages.en || languages.ko || Object.values(languages)[0];
  return fallback ? { ...languages, 'x-default': fallback } : languages;
}

function normalizeOrigin(value) {
  try {
    const url = new URL(value);
    return url.origin;
  } catch (error) {
    // eslint-disable-next-line no-console
    console.warn(
      `Invalid site origin "${value}", falling back to ${DEFAULT_SITE_ORIGIN}: ${error.message}`,
    );
    return DEFAULT_SITE_ORIGIN;
  }
}

function readEnvironmentValue(name) {
  return process.env[name]?.trim() || '';
}
