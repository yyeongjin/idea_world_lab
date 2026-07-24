'use client';

import Link from 'next/link';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  BookOpen,
  CalendarDays,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  FileText,
  Github,
  Globe2,
  Info,
  Lightbulb,
  Map,
  Menu,
  Scale,
  Search,
  X,
} from 'lucide-react';

const CATEGORY_ICONS = {
  observations: Search,
  'readme-journal': BookOpen,
  retrospectives: Lightbulb,
  roadmaps: Map,
  story: FileText,
};

const OPEN_MONTHS_STORAGE_KEY = 'idea_world_lab_open_months';

export default function JournalApp({ data }) {
  const [entryContentById, setEntryContentById] = useState({});
  const [languageOpen, setLanguageOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [mobileNavTab, setMobileNavTab] = useState(data.view === 'topic' ? 'topics' : 'dates');
  const [openIds, setOpenIds] = useState([]);
  const [openMonths, setOpenMonths] = useState([]);
  const [openMonthsLoadedLang, setOpenMonthsLoadedLang] = useState(null);
  const menuRef = useRef(null);

  useEffect(() => {
    setOpenIds([]);
    setEntryContentById({});
  }, [data.activeDate?.date, data.entries]);

  useEffect(() => {
    if (data.view === 'topic') {
      setMobileNavTab('topics');
      return;
    }
    if (data.activeDate?.date || data.view === 'entry') {
      setMobileNavTab('dates');
    }
  }, [data.activeDate?.date, data.view]);

  useEffect(() => {
    setMobileNavOpen(false);
  }, [data.activeDate?.date, data.activeTopic?.category, data.lang, data.view]);

  useEffect(() => {
    document.body.classList.toggle('mobile-nav-lock', mobileNavOpen);
    return () => document.body.classList.remove('mobile-nav-lock');
  }, [mobileNavOpen]);

  useEffect(() => {
    if (!mobileNavOpen) {
      return undefined;
    }

    function onKeyDown(event) {
      if (event.key === 'Escape') {
        setMobileNavOpen(false);
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileNavOpen]);

  useLayoutEffect(() => {
    const stored = readStoredOpenMonths(data.lang);
    const activeMonthKey = data.activeDate?.date.slice(0, 7);
    const hasActiveMonth = data.monthGroups.some((group) => group.key === activeMonthKey);
    setOpenMonths(
      hasActiveMonth && !stored.includes(activeMonthKey) ? [...stored, activeMonthKey] : stored,
    );
    setOpenMonthsLoadedLang(data.lang);
  }, [data.lang]);

  useEffect(() => {
    if (openMonthsLoadedLang !== data.lang) {
      return;
    }
    writeStoredOpenMonths(data.lang, openMonths);
  }, [data.lang, openMonths, openMonthsLoadedLang]);

  useEffect(() => {
    function onDocumentClick(event) {
      if (!menuRef.current?.contains(event.target)) {
        setLanguageOpen(false);
      }
    }
    document.addEventListener('click', onDocumentClick);
    return () => document.removeEventListener('click', onDocumentClick);
  }, []);

  const openSet = useMemo(() => new Set(openIds), [openIds]);

  function toggleEntry(entry) {
    setOpenIds((current) => {
      if (current.includes(entry.id)) {
        return current.filter((item) => item !== entry.id);
      }
      loadEntryContent(entry);
      return [...current, entry.id];
    });
  }

  async function loadEntryContent(entry) {
    if (entry.html || !entry.contentUrl || entryContentById[entry.id]) {
      return;
    }

    setEntryContentById((current) => ({
      ...current,
      [entry.id]: { loading: true },
    }));

    try {
      const response = await fetch(entry.contentUrl);
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const content = await response.json();
      setEntryContentById((current) => ({
        ...current,
        [entry.id]: { html: content.html, href: content.href, tags: content.tags || entry.tags },
      }));
    } catch {
      setEntryContentById((current) => ({
        ...current,
        [entry.id]: { error: true },
      }));
    }
  }

  function toggleMonth(key) {
    setOpenMonths((current) =>
      current.includes(key) ? current.filter((item) => item !== key) : [...current, key],
    );
  }

  return (
    <div className="journal-shell">
      <header className="topbar">
        <button
          className="icon-button mobile-menu-button"
          type="button"
          aria-label="Open navigation"
          aria-expanded={mobileNavOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMobileNavOpen(true)}
        >
          <Menu size={22} />
        </button>

        <Link className="brand" href={`/${data.lang}`} aria-label="idea_world_lab">
          <span>
            <span className="brand-name">idea_world_lab</span>
            <span className="brand-subtitle">DEV JOURNAL</span>
          </span>
        </Link>

        <nav className="top-actions" aria-label="Global actions">
          <div className="language-menu" ref={menuRef}>
            <button
              className="icon-button language-button"
              type="button"
              aria-expanded={languageOpen}
              aria-label="Change language"
              onClick={() => setLanguageOpen((value) => !value)}
            >
              <Globe2 size={21} />
              <span>{data.languages.find((language) => language.code === data.lang)?.short}</span>
            </button>
            {languageOpen ? (
              <div className="language-popover">
                {data.languages.map((language) => (
                  <Link
                    className={language.code === data.lang ? 'active-language' : ''}
                    href={
                      data.view === 'home'
                        ? `/${language.code}`
                        : data.view === 'overview'
                        ? `/${language.code}/about`
                        : data.view === 'license'
                          ? `/${language.code}/license`
                          : data.view === 'topic'
                            ? `/${language.code}/topics/${data.activeTopic?.category || data.topicNav[0]?.category || ''}`
                            : data.view === 'entry' && data.entryAlternates?.[language.code]
                              ? data.entryAlternates[language.code]
                              : `/${language.code}/${data.activeDate?.date || data.dates[0]?.date || ''}`
                    }
                    key={language.code}
                    onClick={() => setLanguageOpen(false)}
                  >
                    <span>{language.short}</span>
                    <strong>{language.label}</strong>
                  </Link>
                ))}
              </div>
            ) : null}
          </div>

          <a className="icon-button" href={data.githubUrl} aria-label="Open GitHub repository">
            <Github size={21} />
          </a>
        </nav>
      </header>

      {mobileNavOpen ? (
        <>
          <button
            className="mobile-nav-backdrop"
            type="button"
            aria-label="Close navigation"
            onClick={() => setMobileNavOpen(false)}
          />
          <nav className="mobile-navigation" id="mobile-navigation" aria-label="Mobile navigation">
            <div className="mobile-drawer-head">
              <span>idea_world_lab</span>
              <button
                className="icon-button mobile-drawer-close"
                type="button"
                aria-label="Close navigation"
                onClick={() => setMobileNavOpen(false)}
              >
                <X size={20} />
              </button>
            </div>

            <div className="mobile-page-tabs">
              <Link
                className={data.view === 'home' ? 'page-nav-link active' : 'page-nav-link'}
                href={`/${data.lang}`}
                onClick={() => setMobileNavOpen(false)}
              >
                <BookOpen size={16} />
                <span>{data.copy.home}</span>
              </Link>
              <Link
                className={data.view === 'overview' ? 'page-nav-link active' : 'page-nav-link'}
                href={`/${data.lang}/about`}
                onClick={() => setMobileNavOpen(false)}
              >
                <Info size={16} />
                <span>{data.copy.overview}</span>
              </Link>
              <Link
                className={data.view === 'license' ? 'page-nav-link active' : 'page-nav-link'}
                href={`/${data.lang}/license`}
                onClick={() => setMobileNavOpen(false)}
              >
                <Scale size={16} />
                <span>{data.copy.license}</span>
              </Link>
            </div>

            <div className="mobile-section-tabs" role="tablist" aria-label="Journal navigation">
              <button
                className={
                  mobileNavTab === 'dates' ? 'mobile-section-tab active' : 'mobile-section-tab'
                }
                type="button"
                role="tab"
                aria-selected={mobileNavTab === 'dates'}
                onClick={() => setMobileNavTab('dates')}
              >
                <CalendarDays size={16} />
                <span>{data.copy.sidebarTitle}</span>
              </button>
              <button
                className={
                  mobileNavTab === 'topics' ? 'mobile-section-tab active' : 'mobile-section-tab'
                }
                type="button"
                role="tab"
                aria-selected={mobileNavTab === 'topics'}
                onClick={() => setMobileNavTab('topics')}
              >
                <Search size={16} />
                <span>{topicNavTitle(data.lang)}</span>
              </button>
            </div>

            {mobileNavTab === 'topics' ? (
              <div className="mobile-nav-panel" role="tabpanel">
                <div className="mobile-topic-strip">
                  {data.topicNav.map((topic) => (
                    <Link
                      className={
                        topic.category === data.activeTopic?.category
                          ? 'mobile-topic-chip active'
                          : 'mobile-topic-chip'
                      }
                      href={topic.href}
                      key={topic.category}
                      onClick={() => setMobileNavOpen(false)}
                    >
                      <span>{topic.label}</span>
                      <small>{topic.count}</small>
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mobile-nav-panel" role="tabpanel">
                <div className="mobile-month-list">
                  {data.monthGroups.map((group) => (
                    <section
                      className={
                        isMonthOpen(group.key, openMonths)
                          ? 'mobile-month-group open'
                          : 'mobile-month-group'
                      }
                      key={group.key}
                    >
                      <button
                        aria-controls={`mobile-month-panel-${group.key}`}
                        aria-expanded={isMonthOpen(group.key, openMonths)}
                        className="mobile-month-trigger"
                        type="button"
                        onClick={() => toggleMonth(group.key)}
                      >
                        <span>{group.label}</span>
                        <ChevronDown size={16} aria-hidden="true" />
                      </button>
                      {isMonthOpen(group.key, openMonths) ? (
                        <div
                          className="mobile-date-list"
                          id={`mobile-month-panel-${group.key}`}
                        >
                          {group.dates.map((date) => (
                            <Link
                              className={
                                date.date === data.activeDate?.date
                                  ? 'mobile-date-chip active'
                                  : 'mobile-date-chip'
                              }
                              href={`/${data.lang}/${date.date}`}
                              key={date.date}
                              onClick={() => setMobileNavOpen(false)}
                            >
                              <span>{date.label}</span>
                            </Link>
                          ))}
                        </div>
                      ) : null}
                    </section>
                  ))}
                </div>
              </div>
            )}
          </nav>
        </>
      ) : null}

      <div className="journal-layout">
        <aside className="sidebar">
          <nav className="page-nav" aria-label="Page navigation">
            <Link
              className={data.view === 'home' ? 'page-nav-link active' : 'page-nav-link'}
              href={`/${data.lang}`}
            >
              <BookOpen size={16} />
              <span>{data.copy.home}</span>
            </Link>
            <Link
              className={data.view === 'overview' ? 'page-nav-link active' : 'page-nav-link'}
              href={`/${data.lang}/about`}
            >
              <Info size={16} />
              <span>{data.copy.overview}</span>
            </Link>
            <Link
              className={data.view === 'license' ? 'page-nav-link active' : 'page-nav-link'}
              href={`/${data.lang}/license`}
            >
              <Scale size={16} />
              <span>{data.copy.license}</span>
            </Link>
          </nav>

          <div className="sidebar-heading">
            <CalendarDays size={16} />
            <span>{data.copy.sidebarTitle}</span>
          </div>
          <div className="date-list">
            {data.monthGroups.map((group) => (
              <section
                className={isMonthOpen(group.key, openMonths) ? 'month-group open' : 'month-group'}
                key={group.key}
              >
                <button
                  aria-expanded={isMonthOpen(group.key, openMonths)}
                  aria-controls={`month-panel-${group.key}`}
                  className="month-trigger"
                  type="button"
                  onClick={() => toggleMonth(group.key)}
                >
                  <span>{group.label}</span>
                  <ChevronDown size={16} aria-hidden="true" />
                </button>
                {isMonthOpen(group.key, openMonths) ? (
                  <div className="month-date-list" id={`month-panel-${group.key}`}>
                    {group.dates.map((date) => (
                      <Link
                        className={
                          date.date === data.activeDate?.date ? 'date-item active' : 'date-item'
                        }
                        href={`/${data.lang}/${date.date}`}
                        key={date.date}
                      >
                        <span>{date.label}</span>
                        <ChevronRight size={16} />
                      </Link>
                    ))}
                  </div>
                ) : null}
              </section>
            ))}
          </div>
          {data.topicNav?.length ? (
            <nav className="topic-nav" aria-label="Topic navigation">
              <div className="topic-nav-title">{topicNavTitle(data.lang)}</div>
              <div className="topic-nav-list">
                {data.topicNav.map((topic) => (
                  <Link
                    className={
                      topic.category === data.activeTopic?.category
                        ? 'topic-chip active'
                        : 'topic-chip'
                    }
                    href={topic.href}
                    key={topic.category}
                  >
                    <span>{topic.label}</span>
                    <small>{topic.count}</small>
                  </Link>
                ))}
              </div>
            </nav>
          ) : null}
        </aside>

        <main className={data.view === 'home' ? 'journal-main home-main' : 'journal-main'}>
          {data.view === 'home' ? (
            <section className="home-page">
              <div className="home-entry-grid">
                {data.homeEntries.map((entry) => (
                  <Link className="home-entry-card" href={entry.href} key={entry.id}>
                    <span className="home-entry-visual" aria-hidden="true">
                      <span className="home-date-icon">
                        <CalendarDays size={24} />
                      </span>
                      <span>{entry.dateLabel}</span>
                    </span>
                    <span className="home-entry-copy">
                      <strong>{entry.title}</strong>
                      <span>{entry.excerpt}</span>
                    </span>
                    <span className="home-entry-footer">
                      <span>{data.copy.journal}</span>
                      <ChevronRight size={18} />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          ) : data.view === 'overview' ? (
            <section
              className="overview-page markdown-body"
              dangerouslySetInnerHTML={{ __html: data.overviewHtml }}
            />
          ) : data.view === 'license' ? (
            <section
              className="license-page markdown-body"
              dangerouslySetInnerHTML={{ __html: data.licenseHtml }}
            />
          ) : data.view === 'entry' ? (
            <article className="entry-detail">
              <Link className="back-link" href={`/${data.lang}/${data.currentEntry.date}`}>
                <ChevronLeft size={18} />
                <span>{data.activeDate.fullLabel}</span>
              </Link>
              <h1>{data.currentEntry.title}</h1>
              <div
                className="markdown-body"
                dangerouslySetInnerHTML={{ __html: data.currentEntry.detailHtml }}
              />
            </article>
          ) : data.view === 'topic' ? (
            <section className="topic-page">
              <p className="entry-detail-kicker">{topicNavTitle(data.lang)}</p>
              <h1>{data.activeTopic.label}</h1>
              <p className="entry-detail-excerpt">
                {topicCountLabel(data.lang, data.activeTopic.count)}
              </p>
              <div className="topic-entry-list">
                {data.topicEntries.map((entry) => {
                  const Icon = CATEGORY_ICONS[entry.category] || FileText;
                  return (
                    <Link className="topic-entry-card" href={entry.href} key={entry.id}>
                      <span className={`entry-icon ${entry.category}`}>
                        <Icon size={20} />
                      </span>
                      <span className="topic-entry-copy">
                        <strong>{entry.title}</strong>
                        <small>
                          {entry.date} · {entry.excerpt}
                        </small>
                      </span>
                      <ChevronRight size={18} />
                    </Link>
                  );
                })}
              </div>
            </section>
          ) : (
            <>
              {data.tags.length ? (
                <section className="journal-meta" aria-label="Tags">
                  <div className="tag-row">
                    {data.tags.slice(0, 5).map((tag) => (
                      <span className="tag" key={tag}>
                        #{tag}
                      </span>
                    ))}
                  </div>
                </section>
              ) : null}

              <section className="accordion-stack" aria-label="Journal entries">
                {data.entries.length === 0 ? (
                  <p className="empty-state">{data.copy.empty}</p>
                ) : null}
                {data.entries.map((entry) => {
                  const Icon = CATEGORY_ICONS[entry.category] || FileText;
                  const isOpen = openSet.has(entry.id);
                  const loadedContent = entry.html
                    ? { html: entry.html, href: entry.href, tags: entry.tags }
                    : entryContentById[entry.id];
                  return (
                    <article
                      className={isOpen ? 'entry-card open' : 'entry-card'}
                      id={entry.id}
                      key={entry.id}
                    >
                      <button
                        aria-expanded={isOpen}
                        aria-controls={`${entry.id}-content`}
                        className="entry-trigger"
                        type="button"
                        onClick={() => toggleEntry(entry)}
                      >
                        <span className={`entry-icon ${entry.category}`}>
                          <Icon size={20} />
                        </span>
                        <span className="entry-heading">
                          <span>{entry.title}</span>
                          <small>{entry.sourceLabel}</small>
                        </span>
                        <span className="entry-chevron">
                          <ChevronDown size={19} />
                        </span>
                      </button>
                      {isOpen ? (
                        <div className="entry-content" id={`${entry.id}-content`}>
                          <div className="entry-tags">
                            {(loadedContent?.tags || entry.tags).map((tag) => (
                              <span key={tag}>{tag}</span>
                            ))}
                          </div>
                          {entry.href ? (
                            <Link className="entry-page-link" href={entry.href}>
                              {entryPageLabel(data.lang)}
                              <ChevronRight size={16} />
                            </Link>
                          ) : null}
                          {loadedContent?.loading ? (
                            <p className="entry-loading">{loadingLabel(data.lang)}</p>
                          ) : loadedContent?.error ? (
                            <p className="entry-loading">{loadErrorLabel(data.lang)}</p>
                          ) : loadedContent?.html ? (
                            <div
                              className="markdown-body"
                              dangerouslySetInnerHTML={{ __html: loadedContent.html }}
                            />
                          ) : null}
                        </div>
                      ) : null}
                    </article>
                  );
                })}
              </section>

              <nav className="date-pager" aria-label="Date pagination">
                {data.previousDate ? (
                  <Link href={`/${data.lang}/${data.previousDate.date}`}>
                    <ChevronLeft size={18} />
                    <span>{data.copy.previous}</span>
                    <strong>{data.previousDate.label}</strong>
                  </Link>
                ) : (
                  <span />
                )}
                {data.nextDate ? (
                  <Link href={`/${data.lang}/${data.nextDate.date}`}>
                    <span>{data.copy.next}</span>
                    <strong>{data.nextDate.label}</strong>
                    <ChevronRight size={18} />
                  </Link>
                ) : null}
              </nav>
            </>
          )}
        </main>
      </div>
    </div>
  );
}

function topicNavTitle(lang) {
  return lang === 'ko' ? '분류 탐색' : 'Topics';
}

function isMonthOpen(key, openMonths) {
  return openMonths.includes(key);
}

function openMonthsStorageKey(lang) {
  return `${OPEN_MONTHS_STORAGE_KEY}:${lang}`;
}

function readStoredOpenMonths(lang) {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    const value = window.sessionStorage.getItem(openMonthsStorageKey(lang));
    const parsed = value ? JSON.parse(value) : [];
    return Array.isArray(parsed) ? parsed.filter((item) => typeof item === 'string') : [];
  } catch {
    return [];
  }
}

function writeStoredOpenMonths(lang, openMonths) {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    window.sessionStorage.setItem(openMonthsStorageKey(lang), JSON.stringify(openMonths));
  } catch {
    // Ignore storage failures; the sidebar still works for the current render.
  }
}

function topicCountLabel(lang, count) {
  return lang === 'ko' ? `${count}개 항목` : `${count} entries`;
}

function entryPageLabel(lang) {
  return lang === 'ko' ? '이 항목 페이지 열기' : 'Open this entry page';
}

function loadingLabel(lang) {
  return lang === 'ko' ? '내용을 불러오는 중입니다.' : 'Loading content.';
}

function loadErrorLabel(lang) {
  return lang === 'ko' ? '내용을 불러오지 못했습니다.' : 'Could not load content.';
}
