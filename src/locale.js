const DEFAULT_LANGUAGE = 'en';

export function selectPreferredLanguage(acceptLanguage, languages) {
  const fallback = findLanguage(languages, DEFAULT_LANGUAGE) || languages[0];
  const preferences = parseAcceptLanguage(acceptLanguage);

  for (const preference of preferences) {
    if (preference.range === '*') {
      return fallback?.code || DEFAULT_LANGUAGE;
    }

    const exact = languages.find((language) => {
      const code = normalizeTag(language.code);
      const locale = normalizeTag(language.locale);
      return code === preference.range || locale === preference.range;
    });
    if (exact) {
      return exact.code;
    }

    const base = preference.range.split('-')[0];
    const baseMatch = languages.find((language) => {
      return (
        normalizeTag(language.code).split('-')[0] === base ||
        normalizeTag(language.locale).split('-')[0] === base
      );
    });
    if (baseMatch) {
      return baseMatch.code;
    }
  }

  return fallback?.code || DEFAULT_LANGUAGE;
}

function parseAcceptLanguage(value) {
  return String(value || '')
    .split(',')
    .map((part, index) => {
      const [rawRange, ...parameters] = part.trim().split(';');
      const qualityParameter = parameters.find((parameter) => {
        return parameter.trim().toLowerCase().startsWith('q=');
      });
      const quality = qualityParameter
        ? Number.parseFloat(qualityParameter.split('=')[1])
        : 1;

      return {
        index,
        quality: Number.isFinite(quality) ? quality : 0,
        range: normalizeTag(rawRange),
      };
    })
    .filter((preference) => preference.range && preference.quality > 0)
    .sort((left, right) => right.quality - left.quality || left.index - right.index);
}

function findLanguage(languages, code) {
  return languages.find((language) => normalizeTag(language.code) === normalizeTag(code));
}

function normalizeTag(value) {
  return String(value || '')
    .trim()
    .toLowerCase();
}
