import fs from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { marked } from 'marked';
import { gfmHeadingId } from 'marked-gfm-heading-id';
import bashLang from '@shikijs/langs/bash';
import gdscriptLang from '@shikijs/langs/gdscript';
import javascriptLang from '@shikijs/langs/javascript';
import jsonLang from '@shikijs/langs/json';
import markdownLang from '@shikijs/langs/markdown';
import mermaidLang from '@shikijs/langs/mermaid';
import pythonLang from '@shikijs/langs/python';
import sqlLang from '@shikijs/langs/sql';
import typescriptLang from '@shikijs/langs/typescript';
import yamlLang from '@shikijs/langs/yaml';
import githubDarkTheme from '@shikijs/themes/github-dark';
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript';
import { createHighlighterCoreSync } from 'shiki/core';
import entryRouteRegistry from './entry-route-registry.json' with { type: 'json' };
import { absoluteUrl, GITHUB_URL, SITE_NAME, SITE_ORIGIN } from './site.js';

const ROOT = process.cwd();
const DOCS_DIR = path.join(ROOT, 'docs');
const fileContentCache = new Map();
const rawEntriesCache = new Map();
const visibleEntriesCache = new Map();
const overviewHtmlCache = new Map();
const overviewDescriptionCache = new Map();
const markdownHtmlCache = new Map();
let sharedDateSetCache = null;
const MARKDOWN_HTML_CACHE_LIMIT = 64;
const CODE_THEME = 'github-dark';
const codeHighlighter = createHighlighterCoreSync({
  engine: createJavaScriptRegexEngine(),
  langs: [
    bashLang,
    gdscriptLang,
    javascriptLang,
    jsonLang,
    markdownLang,
    mermaidLang,
    pythonLang,
    sqlLang,
    typescriptLang,
    yamlLang,
  ],
  themes: [githubDarkTheme],
});
const supportedCodeLanguages = new Set(codeHighlighter.getLoadedLanguages());
const codeLanguageAliases = new Map(
  Object.entries({
    gd: 'gdscript',
    js: 'javascript',
    md: 'markdown',
    plain: '',
    plaintext: '',
    shell: 'bash',
    sh: 'bash',
    text: '',
    ts: 'typescript',
    txt: '',
    yml: 'yaml',
  }),
);

export const LANGUAGES = [
  { code: 'ko', label: '한국어', short: 'KO', locale: 'ko-KR' },
  { code: 'en', label: 'English', short: 'EN', locale: 'en-US' },
  { code: 'ja', label: '日本語', short: 'JA', locale: 'ja-JP' },
  { code: 'zh', label: '中文', short: 'ZH', locale: 'zh-CN' },
  { code: 'pt-BR', label: 'Português', short: 'PT', locale: 'pt-BR' },
  { code: 'es', label: 'Español', short: 'ES', locale: 'es-ES' },
  { code: 'fr', label: 'Français', short: 'FR', locale: 'fr-FR' },
  { code: 'de', label: 'Deutsch', short: 'DE', locale: 'de-DE' },
  { code: 'ru', label: 'Русский', short: 'RU', locale: 'ru-RU' },
];

const COPY = {
  ko: {
    sidebarTitle: '날짜별 기록',
    subtitle: 'README와 docs에서 자동으로 읽어온 다국어 개발 일지',
    home: '기록',
    journal: '개발 일지',
    overview: '페이지 소개',
    license: '라이선스',
    close: '닫기',
    previous: '이전 날짜',
    next: '다음 날짜',
    empty: '이 날짜에 표시할 기록이 없습니다.',
  },
  en: {
    sidebarTitle: 'Journal Dates',
    subtitle: 'A multilingual journal generated from README and docs',
    home: 'Journal',
    journal: 'Dev Journal',
    overview: 'Page Intro',
    license: 'License',
    close: 'Close',
    previous: 'Previous date',
    next: 'Next date',
    empty: 'No entries for this date.',
  },
  ja: {
    sidebarTitle: '日付別記録',
    subtitle: 'READMEとdocsから自動で読み込んだ多言語開発日誌',
    home: '日誌',
    journal: '開発日誌',
    overview: 'ページ紹介',
    license: 'ライセンス',
    close: '閉じる',
    previous: '前の日付',
    next: '次の日付',
    empty: 'この日付に表示する記録はありません。',
  },
  zh: {
    sidebarTitle: '按日期记录',
    subtitle: '从 README 和 docs 自动读取的多语言开发日志',
    home: '日志',
    journal: '开发日志',
    overview: '页面介绍',
    license: '许可证',
    close: '关闭',
    previous: '上一个日期',
    next: '下一个日期',
    empty: '此日期没有可显示的记录。',
  },
  'pt-BR': {
    sidebarTitle: 'Registros por data',
    subtitle: 'Diário de desenvolvimento multilíngue lido automaticamente do README e de docs',
    home: 'Diário',
    journal: 'Diário de desenvolvimento',
    overview: 'Sobre a página',
    license: 'Licença',
    close: 'Fechar',
    previous: 'Data anterior',
    next: 'Próxima data',
    empty: 'Não há registros para esta data.',
  },
  es: {
    sidebarTitle: 'Registros por fecha',
    subtitle: 'Diario de desarrollo multilingüe leído automáticamente desde README y docs',
    home: 'Diario',
    journal: 'Diario de desarrollo',
    overview: 'Acerca de la página',
    license: 'Licencia',
    close: 'Cerrar',
    previous: 'Fecha anterior',
    next: 'Fecha siguiente',
    empty: 'No hay registros para esta fecha.',
  },
  fr: {
    sidebarTitle: 'Archives par date',
    subtitle: 'Journal de développement multilingue lu automatiquement depuis README et docs',
    home: 'Journal',
    journal: 'Journal de développement',
    overview: 'Présentation',
    license: 'Licence',
    close: 'Fermer',
    previous: 'Date précédente',
    next: 'Date suivante',
    empty: 'Aucun article pour cette date.',
  },
  de: {
    sidebarTitle: 'Einträge nach Datum',
    subtitle: 'Mehrsprachiges Entwicklungstagebuch, automatisch aus README und docs eingelesen',
    home: 'Journal',
    journal: 'Entwicklungstagebuch',
    overview: 'Seiteninfo',
    license: 'Lizenz',
    close: 'Schließen',
    previous: 'Vorheriges Datum',
    next: 'Nächstes Datum',
    empty: 'Keine Einträge für dieses Datum.',
  },
  ru: {
    sidebarTitle: 'Записи по датам',
    subtitle: 'Многоязычный журнал разработки, автоматически загружаемый из README и docs',
    home: 'Журнал',
    journal: 'Журнал разработки',
    overview: 'О странице',
    license: 'Лицензия',
    close: 'Закрыть',
    previous: 'Предыдущая дата',
    next: 'Следующая дата',
    empty: 'За эту дату записей нет.',
  },
};

const CATEGORY_LABELS = {
  database: 'Database',
  diagrams: 'Diagram',
  meetings: 'Meeting',
  observations: 'Observation',
  'readme-journal': 'Dev Journal',
  'research-notes': 'Research Note',
  retrospectives: 'Retrospective',
  roadmaps: 'Roadmap',
  story: 'Story',
};

const CATEGORY_ORDER = {
  'readme-journal': 0,
  retrospectives: 1,
  story: 2,
  observations: 3,
  roadmaps: 4,
  'research-notes': 5,
  database: 6,
  meetings: 7,
};

const IMAGE_EXTENSIONS = new Set(['.gif', '.jpg', '.jpeg', '.png', '.svg', '.webp']);
const MONTH_NAMES = new Map(
  Object.entries({
    april: 4,
    aprile: 4,
    abril: 4,
    august: 8,
    agosto: 8,
    aout: 8,
    avril: 4,
    december: 12,
    dezembro: 12,
    decembre: 12,
    diciembre: 12,
    februar: 2,
    fevereiro: 2,
    febrero: 2,
    fevrier: 2,
    january: 1,
    janeiro: 1,
    enero: 1,
    janvier: 1,
    juli: 7,
    julho: 7,
    julio: 7,
    juillet: 7,
    july: 7,
    juni: 6,
    junho: 6,
    junio: 6,
    juin: 6,
    june: 6,
    mai: 5,
    maio: 5,
    mayo: 5,
    may: 5,
    marz: 3,
    marco: 3,
    marzo: 3,
    mars: 3,
    march: 3,
    november: 11,
    novembro: 11,
    novembre: 11,
    noviembre: 11,
    october: 10,
    outubro: 10,
    octobre: 10,
    octubre: 10,
    oktober: 10,
    september: 9,
    setembro: 9,
    septembre: 9,
    septiembre: 9,
    апреля: 4,
    августа: 8,
    декабря: 12,
    июля: 7,
    июня: 6,
    марта: 3,
    мая: 5,
    ноября: 11,
    октября: 10,
    сентября: 9,
    февраля: 2,
    января: 1,
  }),
);

marked.use(gfmHeadingId());
marked.use({
  renderer: {
    code(token) {
      return renderCodeBlock(token);
    },
  },
});
marked.setOptions({
  gfm: true,
  breaks: false,
});

export function getLanguageCodes() {
  return LANGUAGES.map((language) => language.code);
}

export function isSupportedLanguage(lang) {
  return getLanguageCodes().includes(lang);
}

export function getDefaultDate(lang = 'ko') {
  const data = getJournalData(lang);
  return data.dates[0]?.date || '2026-06-28';
}

export function getJournalData(lang = 'ko', activeDate, options = {}) {
  const { includeOverview = false, renderEntries = false } = options;
  const activeLang = isSupportedLanguage(lang) ? lang : 'ko';
  const entries = visibleEntriesForLang(activeLang);
  const byDate = groupEntriesByDate(entries);
  const dates = Array.from(byDate.entries())
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([date, dateEntries]) => ({
      date,
      fullLabel: formatDate(activeLang, date, true),
      label: formatDate(activeLang, date, false),
      count: dateEntries.length,
    }));
  const monthGroups = groupDatesByMonth(dates, activeLang);

  const selected = activeDate && byDate.has(activeDate) ? activeDate : dates[0]?.date;
  const activeIndex = dates.findIndex((item) => item.date === selected);
  const activeEntries = (byDate.get(selected) || [])
    .sort(compareEntries)
    .map((entry) => (renderEntries ? renderEntry(entry) : stripEntryContent(entry)));

  return {
    activeDate: selected
      ? {
          date: selected,
          fullLabel: formatDate(activeLang, selected, true),
          label: formatDate(activeLang, selected, false),
        }
      : null,
    activeIndex,
    copy: copyFor(activeLang),
    dates,
    entries: activeEntries,
    githubUrl: GITHUB_URL,
    languages: LANGUAGES,
    lang: activeLang,
    monthGroups,
    nextDate: activeIndex > 0 ? dates[activeIndex - 1] : null,
    overviewHtml: includeOverview ? renderReadmeOverview(activeLang) : '',
    previousDate:
      activeIndex >= 0 && activeIndex < dates.length - 1 ? dates[activeIndex + 1] : null,
    tags: tagsForEntries(activeEntries),
    topicNav: topicNavForEntries(entries, activeLang),
  };
}

export function getOverviewData(lang = 'ko') {
  const data = getJournalData(lang, undefined, { includeOverview: true });
  return {
    ...data,
    activeDate: null,
    activeIndex: -1,
    entries: [],
    nextDate: null,
    previousDate: null,
    tags: [],
    view: 'overview',
  };
}

export function getHomeData(lang = 'ko', limit = 12) {
  const data = getJournalData(lang);
  const entriesByDate = groupEntriesByDate(visibleEntriesForLang(data.lang));
  const homeEntries = data.dates.slice(0, limit).map((date) => {
    const dateEntries = [...(entriesByDate.get(date.date) || [])].sort(compareEntries);
    const journalEntry =
      dateEntries.find((entry) => entry.category === 'readme-journal') || dateEntries[0];

    return {
      date: date.date,
      dateLabel: date.fullLabel,
      excerpt: journalEntry?.excerpt || '',
      href: `/${encodeURIComponent(data.lang)}/${date.date}`,
      id: `journal-${date.date}`,
      title: date.label,
    };
  });

  return {
    ...data,
    activeDate: null,
    activeIndex: -1,
    entries: [],
    homeEntries,
    nextDate: null,
    previousDate: null,
    tags: [],
    view: 'home',
  };
}

export function getOverviewDescription(lang = 'ko') {
  const activeLang = isSupportedLanguage(lang) ? lang : 'ko';
  if (overviewDescriptionCache.has(activeLang)) {
    return overviewDescriptionCache.get(activeLang);
  }

  const markdown = readRelativeFile(rootReadmeRelativePath(activeLang));
  if (!markdown) {
    const fallback = copyFor(activeLang).subtitle;
    overviewDescriptionCache.set(activeLang, fallback);
    return fallback;
  }

  const overview = extractReadmeOverview(markdown);
  const summary = /^>\s+(.+?)\s*$/m.exec(overview)?.[1] || overview;
  const description = excerptFromMarkdown(summary) || copyFor(activeLang).subtitle;
  overviewDescriptionCache.set(activeLang, description);
  return description;
}

export function getEntryData(lang = 'ko', date, slug) {
  const data = getJournalData(lang, date);
  if (!data.activeDate || data.activeDate.date !== date) {
    return null;
  }

  const rawEntry = visibleEntriesForLang(data.lang).find(
    (entry) => entry.date === date && entry.slug === slug && entry.href,
  );
  const currentEntry = rawEntry ? renderEntry(rawEntry) : null;
  if (!currentEntry) {
    return null;
  }

  return {
    ...data,
    currentEntry,
    entryAlternates: getEntryAlternates(currentEntry),
    entries: [currentEntry],
    structuredData: entryStructuredData(currentEntry, data),
    tags: currentEntry.tags,
    view: 'entry',
  };
}

export function getTopicData(lang = 'ko', category) {
  const activeLang = isSupportedLanguage(lang) ? lang : 'ko';
  const entries = visibleEntriesForLang(activeLang);
  const topicNav = topicNavForEntries(entries, activeLang);
  const activeTopic = topicNav.find((topic) => topic.category === category);
  if (!activeTopic) {
    return null;
  }

  const topicEntries = entries
    .filter((entry) => entry.category === category && entry.href)
    .sort((a, b) => b.date.localeCompare(a.date) || compareEntries(a, b))
    .map(stripEntryContent);
  const data = getJournalData(activeLang);

  return {
    ...data,
    activeDate: null,
    activeIndex: -1,
    activeTopic,
    entries: [],
    nextDate: null,
    previousDate: null,
    tags: [],
    topicEntries,
    topicNav,
    view: 'topic',
  };
}

export function getEntryPages(lang = 'ko') {
  const activeLang = isSupportedLanguage(lang) ? lang : 'ko';
  return visibleEntriesForLang(activeLang)
    .filter((entry) => entry.href)
    .map(
      ({
        category,
        categoryLabel: label,
        date,
        excerpt,
        href,
        slug,
        sourceCanonicalRelative,
        title,
      }) => ({
        category,
        date,
        excerpt,
        href,
        label,
        slug,
        sourceCanonicalRelative,
        title,
      }),
    );
}

export function getTopicPages(lang = 'ko') {
  const activeLang = isSupportedLanguage(lang) ? lang : 'ko';
  return topicNavForEntries(visibleEntriesForLang(activeLang), activeLang);
}

export function getEntryContentData(lang = 'ko', date, id) {
  const activeLang = isSupportedLanguage(lang) ? lang : 'ko';
  const rawEntry = visibleEntriesForLang(activeLang).find(
    (entry) => entry.date === date && entry.id === id,
  );
  if (!rawEntry) {
    return null;
  }

  const entry = renderEntry(rawEntry);
  return {
    html: entry.html,
    href: entry.href,
    tags: entry.tags,
  };
}

export function getLicenseData(lang = 'ko') {
  const data = getJournalData(lang);
  const content = readRelativeFile('LICENSE') || '';

  return {
    ...data,
    activeDate: null,
    activeIndex: -1,
    entries: [],
    licenseHtml: renderPlainText(content),
    nextDate: null,
    previousDate: null,
    tags: [],
    view: 'license',
  };
}

export function getDateDescription(data) {
  if (!data?.entries?.length) {
    return data?.copy?.subtitle || 'idea_world_lab';
  }
  return data.entries
    .slice(0, 4)
    .map((entry) => entry.title)
    .join(' · ');
}

export function getCollectionStructuredData({ description, entries, lang, title, url }) {
  const pageUrl = absoluteUrl(url);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@id': `${pageUrl}#collection`,
        '@type': 'CollectionPage',
        description,
        inLanguage: lang,
        isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
        mainEntity: { '@id': `${pageUrl}#items` },
        name: title,
        url: pageUrl,
      },
      {
        '@id': `${pageUrl}#items`,
        '@type': 'ItemList',
        itemListElement: entries.map((entry, index) => ({
          '@type': 'ListItem',
          name: entry.title,
          position: index + 1,
          url: absoluteUrl(entry.href),
        })),
        numberOfItems: entries.length,
      },
    ],
  };
}

export function getEntryAlternates(entry) {
  return Object.fromEntries(
    getLanguageCodes()
      .map((lang) => {
        const matched = visibleEntriesForLang(lang).find(
          (candidate) =>
            candidate.href &&
            candidate.date === entry.date &&
            candidate.category === entry.category &&
            candidate.sourceCanonicalRelative === entry.sourceCanonicalRelative,
        );
        return matched ? [lang, matched.href] : null;
      })
      .filter(Boolean),
  );
}

function collectEntries(lang) {
  const entries = [];
  entries.push(...collectRootReadmeEntries(lang));
  entries.push(...collectDocsEntries(lang));
  return entries;
}

function getSharedDateSet() {
  if (sharedDateSetCache) {
    return sharedDateSetCache;
  }

  const dateSets = getLanguageCodes().map(
    (lang) => new Set(rawEntriesForLang(lang).map((entry) => entry.date)),
  );
  const [firstSet, ...restSets] = dateSets;

  sharedDateSetCache = new Set(
    [...firstSet].filter((date) => restSets.every((dateSet) => dateSet.has(date))),
  );
  return sharedDateSetCache;
}

function rawEntriesForLang(lang) {
  if (!rawEntriesCache.has(lang)) {
    rawEntriesCache.set(lang, collectEntries(lang));
  }
  return rawEntriesCache.get(lang);
}

function collectRootReadmeEntries(lang) {
  const activeRelative = rootReadmeRelativePath(lang);
  const activeMarkdown = readRelativeFile(activeRelative);
  const canonicalMarkdown = readRelativeFile('README.md');
  if (!activeMarkdown || !canonicalMarkdown) {
    return [];
  }

  return sectionEntriesFromPair({
    activeMarkdown,
    activeRelative,
    canonicalMarkdown,
    canonicalRelative: 'README.md',
    category: 'readme-journal',
    lang,
    sourceLabel: copyFor(lang).journal,
  });
}

function collectDocsEntries(lang) {
  const languageDir = path.join(DOCS_DIR, lang);
  if (!fs.existsSync(languageDir)) {
    return [];
  }

  return walkFiles(languageDir)
    .filter((filePath) => filePath.endsWith('.md'))
    .flatMap((filePath) => docsFileEntries(filePath, lang));
}

function docsFileEntries(filePath, lang) {
  const relative = toRelative(filePath);
  const relativeToLang = relative.split('/').slice(2).join('/');
  const markdown = readRelativeFile(relative);
  if (!markdown) {
    return [];
  }

  const dateFromPath = extractIsoDate(relative);
  const category = categoryFromRelative(relativeToLang);

  if (dateFromPath) {
    const title = extractTitle(markdown) || titleFromPath(relativeToLang);
    return [
      buildEntry({
        category,
        content: markdown,
        date: dateFromPath,
        lang,
        sourceLabel: categoryLabel(category),
        sourceCanonicalRelative: `docs/ko/${relativeToLang}`,
        sourceRelative: relative,
        title,
      }),
    ];
  }

  const canonicalRelative = `docs/ko/${relativeToLang}`;
  const canonicalMarkdown = readRelativeFile(canonicalRelative);
  if (relativeToLang === 'README.md' || !hasDateSections(canonicalMarkdown)) {
    return [];
  }

  return sectionEntriesFromPair({
    activeMarkdown: markdown,
    activeRelative: relative,
    canonicalMarkdown,
    canonicalRelative,
    category,
    lang,
    sourceLabel: categoryLabel(category),
  });
}

function sectionEntriesFromPair({
  activeMarkdown,
  activeRelative,
  canonicalMarkdown,
  canonicalRelative,
  category,
  lang,
  sourceLabel,
}) {
  const canonicalSections = splitDateSections(canonicalMarkdown)
    .map((section) => ({ ...section, date: extractSectionDate(section.heading) }))
    .filter((section) => section.date);
  const activeSectionsByDate = new Map(
    splitDateSections(activeMarkdown)
      .map((section) => ({ ...section, date: extractSectionDate(section.heading) }))
      .filter((section) => section.date)
      .map((section) => [section.date, section]),
  );

  return canonicalSections.flatMap((canonicalSection) => {
    const activeSection = activeSectionsByDate.get(canonicalSection.date);
    if (!activeSection) {
      return [];
    }

    const content =
      `${'#'.repeat(activeSection.level)} ${activeSection.heading}\n\n${activeSection.body}`.trim();
    if (!content) {
      return [];
    }

    return [
      buildEntry({
        category,
        content,
        date: canonicalSection.date,
        lang,
        sourceLabel,
        sourceRelative: activeRelative,
        title: activeSection.heading,
        sourceCanonicalRelative: canonicalRelative,
      }),
    ];
  });
}

function buildEntry({
  category,
  content,
  date,
  lang,
  sourceLabel,
  sourceRelative,
  title,
  sourceCanonicalRelative,
}) {
  const routeKey = entryRouteKey({
    category,
    date,
    lang,
    sourceCanonicalRelative: sourceCanonicalRelative || sourceRelative,
  });
  const id = entryRouteRegistry[routeKey]?.id || stableEntryId(routeKey);
  return {
    category,
    categoryLabel: categoryLabel(category),
    content,
    date,
    excerpt: excerptFromMarkdown(stripLeadingMatchingHeading(content, title)),
    id,
    lang,
    sourceCanonicalRelative: sourceCanonicalRelative || sourceRelative,
    sourceLabel,
    sourceRelative,
    tags: tagsForCategory(category, sourceRelative),
    title: cleanHeading(title),
  };
}

function renderEntry(entry) {
  return stripEntryContent({
    ...entry,
    detailHtml: renderMarkdown(
      stripLeadingMatchingHeading(entry.content, entry.title),
      entry.sourceRelative,
      entry.lang,
    ),
    html: renderMarkdown(entry.content, entry.sourceRelative, entry.lang),
  });
}

function stripEntryContent(entry) {
  const publicEntry = { ...entry };
  delete publicEntry.content;
  publicEntry.contentUrl = `/${encodeURIComponent(entry.lang)}/api/journal-entry/${encodeURIComponent(entry.date)}/${encodeURIComponent(entry.id)}`;
  return publicEntry;
}

function visibleEntriesForLang(lang) {
  if (visibleEntriesCache.has(lang)) {
    return visibleEntriesCache.get(lang);
  }

  const sharedDates = getSharedDateSet();
  const entries = rawEntriesForLang(lang)
    .filter((entry) => sharedDates.has(entry.date))
    .sort((a, b) => b.date.localeCompare(a.date) || compareEntries(a, b));

  const visibleEntries = assignEntryUrls(entries, lang);
  visibleEntriesCache.set(lang, visibleEntries);
  return visibleEntries;
}

function assignEntryUrls(entries, lang) {
  const usedByDate = new Map();

  return entries.map((entry) => {
    const used = usedByDate.get(entry.date) || new Set();
    const routeKey = entryRouteKey({
      category: entry.category,
      date: entry.date,
      lang,
      sourceCanonicalRelative: entry.sourceCanonicalRelative,
    });
    const slug = entryRouteRegistry[routeKey]?.slug || stableEntrySlug(entry, routeKey);
    if (used.has(slug)) {
      throw new Error(`Duplicate journal route for ${lang}/${entry.date}/${slug}`);
    }
    used.add(slug);
    usedByDate.set(entry.date, used);

    return {
      ...entry,
      href: `/${encodeURIComponent(lang)}/${entry.date}/${encodeURIComponent(slug)}`,
      slug,
    };
  });
}

function renderMarkdown(markdown, sourceRelative, lang) {
  const cacheKey = `${lang}\0${sourceRelative}\0${markdown}`;
  if (markdownHtmlCache.has(cacheKey)) {
    return markdownHtmlCache.get(cacheKey);
  }

  const cleaned = stripTranslationMarker(markdown);
  const rewritten = rewriteMarkdownTargets(cleaned, sourceRelative, lang);
  const html = sanitizeHtml(marked.parse(rewritten));
  setMarkdownHtmlCache(cacheKey, html);
  return html;
}

function setMarkdownHtmlCache(cacheKey, html) {
  markdownHtmlCache.set(cacheKey, html);
  if (markdownHtmlCache.size <= MARKDOWN_HTML_CACHE_LIMIT) {
    return;
  }

  const oldestKey = markdownHtmlCache.keys().next().value;
  markdownHtmlCache.delete(oldestKey);
}

function renderCodeBlock(token) {
  const code = token?.text || '';
  const language = normalizeCodeLanguage(token?.lang || '');
  const languageLabel = cleanCodeLanguageLabel(token?.lang || language || 'text');

  if (!language || !supportedCodeLanguages.has(language)) {
    return `<figure class="code-block code-block-plain" data-language="${escapeHtml(languageLabel)}"><pre><code>${escapeHtml(code)}</code></pre></figure>`;
  }

  try {
    const highlighted = codeHighlighter.codeToHtml(code, {
      lang: language,
      theme: CODE_THEME,
    });
    return `<figure class="code-block" data-language="${escapeHtml(languageLabel)}">${highlighted}</figure>`;
  } catch {
    return `<figure class="code-block code-block-plain" data-language="${escapeHtml(languageLabel)}"><pre><code>${escapeHtml(code)}</code></pre></figure>`;
  }
}

function normalizeCodeLanguage(language) {
  const normalized = cleanCodeLanguageLabel(language).toLowerCase();
  return codeLanguageAliases.has(normalized) ? codeLanguageAliases.get(normalized) : normalized;
}

function cleanCodeLanguageLabel(language) {
  return String(language || 'text')
    .split(/\s+/)[0]
    .trim();
}

function renderReadmeOverview(lang) {
  if (overviewHtmlCache.has(lang)) {
    return overviewHtmlCache.get(lang);
  }

  const activeRelative = rootReadmeRelativePath(lang);
  const markdown = readRelativeFile(activeRelative);
  if (!markdown) {
    overviewHtmlCache.set(lang, '');
    return '';
  }

  const overview = extractReadmeOverview(markdown);
  const html = overview ? renderMarkdown(overview, activeRelative, lang) : '';
  overviewHtmlCache.set(lang, html);
  return html;
}

function renderPlainText(text) {
  return sanitizeHtml(`<pre>${escapeHtml(text.trim())}</pre>`);
}

function sanitizeHtml(html) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script\s*>/gi, '')
    .replace(/\s+on[a-z]+\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, '')
    .replace(/\s+(href|src)\s*=\s*(["'])\s*javascript:[\s\S]*?\2/gi, ' $1="#"');
}

function extractReadmeOverview(markdown) {
  const lines = stripTranslationMarker(markdown).split(/\r?\n/);
  const detailsIndex = lines.findIndex((line) => /^<details\b/i.test(line.trim()));
  const overviewLines = detailsIndex === -1 ? lines : lines.slice(0, detailsIndex);

  while (overviewLines.length && !overviewLines.at(-1).trim()) {
    overviewLines.pop();
  }
  if (overviewLines.at(-1)?.startsWith('## ')) {
    overviewLines.pop();
  }

  return stripReadmeLanguageSwitcher(overviewLines.join('\n').trim());
}

function stripReadmeLanguageSwitcher(markdown) {
  const lines = markdown.split(/\r?\n/);
  const firstLinkBar = lines.findIndex((line, index) => {
    if (index > 6) {
      return false;
    }
    const linkCount = (line.match(/\[[^\]]+\]\([^)]+\)/g) || []).length;
    return linkCount >= 4;
  });

  if (firstLinkBar === -1) {
    return markdown;
  }

  lines.splice(firstLinkBar, 1);
  return lines.join('\n').trim();
}

function rewriteMarkdownTargets(markdown, sourceRelative, lang) {
  return markdown.replace(/(!?)\[([^\]\n]*)\]\(([^)\n]+)\)/g, (match, bang, label, rawTarget) => {
    const target = rawTarget.trim();
    const rewritten = rewriteTarget(target, sourceRelative, lang);
    if (!rewritten) {
      return match;
    }
    return `${bang}[${label}](${rewritten})`;
  });
}

function rewriteTarget(target, sourceRelative, lang) {
  const unwrapped = target.replace(/^<(.+)>$/, '$1');
  if (
    unwrapped.startsWith('#') ||
    /^[a-z][a-z0-9+.-]*:/i.test(unwrapped) ||
    unwrapped.startsWith('mailto:')
  ) {
    return target;
  }

  const [targetPath, hash] = splitHash(unwrapped);
  const sourceDir = path.dirname(path.join(ROOT, sourceRelative));
  const resolved = path.resolve(sourceDir, targetPath);
  const relative = toRelative(resolved);

  if (relative.startsWith('..')) {
    return target;
  }

  const ext = path.extname(relative).toLowerCase();
  if (ext === '.md') {
    const date = extractIsoDate(relative);
    const suffix = hash ? `#${encodeURI(hash)}` : '';
    return date
      ? `/${encodeURIComponent(lang)}/${date}${suffix}`
      : `/${encodeURIComponent(lang)}${suffix}`;
  }

  if (IMAGE_EXTENSIONS.has(ext) && relative.startsWith('docs/')) {
    return `/content/${relative.split('/').map(encodeURIComponent).join('/')}`;
  }

  return target;
}

function splitHash(target) {
  const index = target.indexOf('#');
  if (index === -1) {
    return [target, ''];
  }
  return [target.slice(0, index), target.slice(index + 1)];
}

function groupEntriesByDate(entries) {
  return entries.reduce((map, entry) => {
    const list = map.get(entry.date) || [];
    list.push(entry);
    map.set(entry.date, list);
    return map;
  }, new Map());
}

function compareEntries(a, b) {
  const orderA = CATEGORY_ORDER[a.category] ?? 50;
  const orderB = CATEGORY_ORDER[b.category] ?? 50;
  if (orderA !== orderB) {
    return orderA - orderB;
  }
  return a.title.localeCompare(b.title);
}

function walkFiles(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const filePath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      return walkFiles(filePath);
    }
    return [filePath];
  });
}

function splitDateSections(markdown) {
  const lines = stripTranslationMarker(markdown).split(/\r?\n/);
  const sections = [];
  let current = null;

  for (const line of lines) {
    const match = /^(#{2,3})\s+(.+?)\s*$/.exec(line);
    if (match && extractSectionDate(match[2])) {
      if (current) {
        sections.push(current);
      }
      current = { heading: match[2], level: match[1].length, bodyLines: [] };
    } else if (current) {
      current.bodyLines.push(line);
    }
  }

  if (current) {
    sections.push(current);
  }

  return sections.map((section) => ({
    body: section.bodyLines.join('\n').trim(),
    heading: section.heading,
    level: section.level,
  }));
}

function hasDateSections(markdown) {
  return splitDateSections(markdown).length > 0;
}

function extractSectionDate(text) {
  const normalized = normalizeDateHeading(text);

  const cjkMatch = /(20\d{2})\s*[년年]\s*(\d{1,2})\s*[월月]\s*(\d{1,2})\s*[일日]?/.exec(normalized);
  if (cjkMatch) {
    return normalizeDate(cjkMatch[1], cjkMatch[2], cjkMatch[3]);
  }

  const isoMatch = /(20\d{2})-(\d{2})-(\d{2})/.exec(normalized);
  if (isoMatch) {
    return normalizeDate(isoMatch[1], isoMatch[2], isoMatch[3]);
  }

  const monthFirstMatch = /\b([a-z]+)\s+(\d{1,2}),?\s+(20\d{2})/.exec(normalized);
  if (monthFirstMatch && MONTH_NAMES.has(monthFirstMatch[1])) {
    return normalizeDate(
      monthFirstMatch[3],
      MONTH_NAMES.get(monthFirstMatch[1]),
      monthFirstMatch[2],
    );
  }

  const dayFirstMatch = /\b(\d{1,2})\.?\s+(?:de\s+)?([a-zа-яё]+)\s+(?:de\s+)?(20\d{2})/.exec(
    normalized,
  );
  if (dayFirstMatch && MONTH_NAMES.has(dayFirstMatch[2])) {
    return normalizeDate(dayFirstMatch[3], MONTH_NAMES.get(dayFirstMatch[2]), dayFirstMatch[1]);
  }

  return null;
}

function normalizeDateHeading(text) {
  return text
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .normalize('NFC')
    .replace(/[\u00a0\u202f]/g, ' ')
    .replace(/[，,]/g, ',')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

function extractIsoDate(text) {
  const match = /(20\d{2})-(\d{2})-(\d{2})/.exec(text);
  if (!match) {
    return null;
  }
  return normalizeDate(match[1], match[2], match[3]);
}

function normalizeDate(year, month, day) {
  const normalizedMonth = Number(month);
  const normalizedDay = Number(day);
  if (
    !Number.isInteger(normalizedMonth) ||
    !Number.isInteger(normalizedDay) ||
    normalizedMonth < 1 ||
    normalizedMonth > 12 ||
    normalizedDay < 1 ||
    normalizedDay > 31
  ) {
    return null;
  }
  return `${year}-${String(normalizedMonth).padStart(2, '0')}-${String(normalizedDay).padStart(2, '0')}`;
}

function formatDate(lang, date, full) {
  const language = LANGUAGES.find((item) => item.code === lang) || LANGUAGES[0];
  const [year, month, day] = date.split('-').map(Number);
  const value = new Date(Date.UTC(year, month - 1, day));
  return new Intl.DateTimeFormat(language.locale, {
    day: 'numeric',
    month: full ? 'long' : 'short',
    timeZone: 'UTC',
    weekday: full ? 'long' : undefined,
    year: full ? 'numeric' : undefined,
  }).format(value);
}

function groupDatesByMonth(dates, lang) {
  const language = LANGUAGES.find((item) => item.code === lang) || LANGUAGES[0];
  const groups = new Map();

  for (const date of dates) {
    const [year, month] = date.date.split('-').map(Number);
    const monthKey = `${year}-${String(month).padStart(2, '0')}`;
    const value = new Date(Date.UTC(year, month - 1, 1));
    const group = groups.get(monthKey) || {
      key: monthKey,
      label: new Intl.DateTimeFormat(language.locale, {
        month: 'long',
        timeZone: 'UTC',
        year: 'numeric',
      }).format(value),
      dates: [],
    };
    group.dates.push(date);
    groups.set(monthKey, group);
  }

  return [...groups.values()];
}

function tagsForEntries(entries) {
  const seen = new Set();
  return entries
    .flatMap((entry) => entry.tags)
    .filter((tag) => {
      if (seen.has(tag)) {
        return false;
      }
      seen.add(tag);
      return true;
    });
}

function topicNavForEntries(entries, lang) {
  const counts = entries
    .filter((entry) => entry.href)
    .reduce((map, entry) => {
      const item = map.get(entry.category) || {
        category: entry.category,
        count: 0,
        href: `/${encodeURIComponent(lang)}/topics/${encodeURIComponent(entry.category)}`,
        lastModified: entry.date,
        label: entry.categoryLabel,
      };
      item.count += 1;
      if (entry.date > item.lastModified) {
        item.lastModified = entry.date;
      }
      map.set(entry.category, item);
      return map;
    }, new Map());

  return [...counts.values()].sort((a, b) => {
    const orderA = CATEGORY_ORDER[a.category] ?? 50;
    const orderB = CATEGORY_ORDER[b.category] ?? 50;
    return orderA - orderB || a.label.localeCompare(b.label);
  });
}

function tagsForCategory(category, relative) {
  const tags = [categoryLabel(category)];
  const parts = relative.split('/');
  const fileTag = parts
    .at(-1)
    ?.replace(/\.md$/, '')
    .replace(/^20\d{2}-\d{2}-\d{2}-?/, '');
  if (fileTag && fileTag !== 'README') {
    tags.push(fileTag.split('-').slice(0, 2).join(' '));
  }
  return tags.slice(0, 3);
}

function categoryFromRelative(relative) {
  const first = relative.split('/')[0];
  return first || 'docs';
}

function categoryLabel(category) {
  return CATEGORY_LABELS[category] || titleCase(category);
}

function titleFromPath(relative) {
  return titleCase(
    path
      .basename(relative, '.md')
      .replace(/^20\d{2}-\d{2}-\d{2}-?/, '')
      .replaceAll('-', ' '),
  );
}

function titleCase(value) {
  return value
    .replaceAll('-', ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase())
    .trim();
}

function extractTitle(markdown) {
  const match = /^#\s+(.+?)\s*$/m.exec(stripTranslationMarker(markdown));
  return match ? cleanHeading(match[1]) : null;
}

function cleanHeading(value) {
  return value.replace(/^#+\s*/, '').trim();
}

function stripLeadingMatchingHeading(markdown, title) {
  const cleaned = stripTranslationMarker(markdown);
  const lines = cleaned.split(/\r?\n/);
  const firstContentIndex = lines.findIndex((line) => line.trim());
  if (firstContentIndex === -1) {
    return cleaned;
  }

  const headingMatch = /^(#{1,6})\s+(.+?)\s*$/.exec(lines[firstContentIndex]);
  if (!headingMatch || cleanHeading(headingMatch[2]) !== cleanHeading(title)) {
    return cleaned;
  }

  return lines
    .slice(0, firstContentIndex)
    .concat(lines.slice(firstContentIndex + 1))
    .join('\n')
    .trim();
}

function slugify(value, fallback) {
  const slug = value
    .normalize('NFC')
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^\p{Letter}\p{Number}]+/gu, '-')
    .replace(/^-+|-+$/g, '')
    .replace(/-{2,}/g, '-');

  return slug || fallback;
}

function excerptFromMarkdown(markdown) {
  const text = stripTranslationMarker(markdown)
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/!\[[^\]]*]\([^)]+\)/g, ' ')
    .replace(/\[([^\]]+)]\([^)]+\)/g, '$1')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/^>\s?/gm, '')
    .replace(/^\s*(?:[-+*]|\d+[.)])\s+/gm, '')
    .replace(/[*_~|]/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  return text.length > 155 ? `${text.slice(0, 152).trim()}...` : text;
}

function entryStructuredData(entry, data) {
  const pageUrl = absoluteUrl(entry.href);
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@id': `${pageUrl}#article`,
        '@type': 'BlogPosting',
        dateModified: entry.date,
        datePublished: entry.date,
        description: entry.excerpt,
        headline: entry.title,
        inLanguage: data.lang,
        isPartOf: { '@id': `${absoluteUrl(`/${data.lang}`)}#blog` },
        mainEntityOfPage: pageUrl,
        publisher: {
          '@type': 'Organization',
          name: SITE_NAME,
          url: SITE_ORIGIN,
        },
        url: pageUrl,
      },
      {
        '@id': `${pageUrl}#breadcrumb`,
        '@type': 'BreadcrumbList',
        itemListElement: [
          {
            '@type': 'ListItem',
            item: absoluteUrl(`/${data.lang}`),
            name: SITE_NAME,
            position: 1,
          },
          {
            '@type': 'ListItem',
            item: absoluteUrl(`/${data.lang}/${entry.date}`),
            name: entry.date,
            position: 2,
          },
          {
            '@type': 'ListItem',
            item: pageUrl,
            name: entry.title,
            position: 3,
          },
        ],
      },
    ],
  };
}

function stripTranslationMarker(markdown) {
  return markdown.replace(/^<!--\s*multilingual-docs:[\s\S]*?-->\s*/m, '').trim();
}

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function rootReadmeRelativePath(lang) {
  return lang === 'ko' ? 'README.md' : `README.${lang}.md`;
}

function readRelativeFile(relative) {
  if (fileContentCache.has(relative)) {
    return fileContentCache.get(relative);
  }

  try {
    const content = fs.readFileSync(path.join(ROOT, relative), 'utf8');
    fileContentCache.set(relative, content);
    return content;
  } catch {
    fileContentCache.set(relative, null);
    return null;
  }
}

function toRelative(filePath) {
  return path.relative(ROOT, filePath).split(path.sep).join('/');
}

function entryRouteKey({ category, date, lang, sourceCanonicalRelative }) {
  return [lang, category, date, sourceCanonicalRelative].join('\0');
}

function stableEntryId(routeKey) {
  return `entry-${routeHash(routeKey, 24)}`;
}

function stableEntrySlug(entry, routeKey) {
  const sourceName = path.basename(
    entry.sourceCanonicalRelative,
    path.extname(entry.sourceCanonicalRelative),
  );
  const baseSlug = slugify(`${sourceName} ${entry.category}`, 'entry');
  return `${baseSlug}-${routeHash(routeKey, 10)}`;
}

function routeHash(routeKey, length) {
  return createHash('sha256').update(routeKey).digest('hex').slice(0, length);
}

function copyFor(lang) {
  return COPY[lang] || COPY.en;
}
