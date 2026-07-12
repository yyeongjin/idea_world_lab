'use client';

import Link from 'next/link';
import { useEffect, useMemo, useRef, useState } from 'react';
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

export default function JournalApp({ data }) {
  const [languageOpen, setLanguageOpen] = useState(false);
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [openIds, setOpenIds] = useState([]);
  const [openMonths, setOpenMonths] = useState([]);
  const menuRef = useRef(null);

  useEffect(() => {
    setOpenIds(data.entries[0]?.id ? [data.entries[0].id] : []);
  }, [data.activeDate?.date, data.entries]);

  useEffect(() => {
    const activeMonth = data.activeDate?.date?.slice(0, 7);
    setOpenMonths(activeMonth ? [activeMonth] : data.monthGroups[0]?.key ? [data.monthGroups[0].key] : []);
  }, [data.activeDate?.date, data.monthGroups]);

  useEffect(() => {
    function onDocumentClick(event) {
      if (!menuRef.current?.contains(event.target)) {
        setLanguageOpen(false);
      }
    }
    document.addEventListener('click', onDocumentClick);
    return () => document.removeEventListener('click', onDocumentClick);
  }, []);

  useEffect(() => {
    function onKeyDown(event) {
      if (event.key === 'Escape') {
        setOverviewOpen(false);
      }
    }
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  const openSet = useMemo(() => new Set(openIds), [openIds]);

  function toggleEntry(id) {
    setOpenIds((current) =>
      current.includes(id) ? current.filter((item) => item !== id) : [...current, id],
    );
  }

  function toggleMonth(key) {
    setOpenMonths((current) =>
      current.includes(key) ? current.filter((item) => item !== key) : [...current, key],
    );
  }

  return (
    <div className="journal-shell">
      <header className="topbar">
        <div className="brand">
          <button
            aria-label={data.copy.overview}
            className="brand-mark brand-info-button"
            onClick={() => setOverviewOpen(true)}
            type="button"
          >
            <Lightbulb size={28} strokeWidth={2.4} />
          </button>
          <Link href={`/${data.lang}/${data.dates[0]?.date || ''}`}>
            <span className="brand-name">idea_world_lab</span>
            <span className="brand-subtitle">DEV JOURNAL</span>
          </Link>
        </div>

        <nav className="top-actions" aria-label="Global actions">
          <div className="language-menu" ref={menuRef}>
            <button
              className="icon-button language-button"
              type="button"
              aria-expanded={languageOpen}
              aria-label="Change language"
              onClick={() => setLanguageOpen((value) => !value)}
            >
              <Globe2 size={23} />
              <span>{data.languages.find((language) => language.code === data.lang)?.short}</span>
            </button>
            {languageOpen ? (
              <div className="language-popover">
                {data.languages.map((language) => (
                  <Link
                    className={language.code === data.lang ? 'active-language' : ''}
                    href={`/${language.code}/${data.activeDate?.date || data.dates[0]?.date || ''}`}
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
            <Github size={24} />
          </a>
        </nav>
      </header>

      <div className="journal-layout">
        <aside className="sidebar">
          <div className="sidebar-heading">
            <CalendarDays size={18} />
            <span>{data.copy.sidebarTitle}</span>
          </div>
          <div className="date-list">
            {data.monthGroups.map((group) => (
              <section
                className={openMonths.includes(group.key) ? 'month-group open' : 'month-group'}
                key={group.key}
              >
                <button className="month-trigger" type="button" onClick={() => toggleMonth(group.key)}>
                  <span>{group.label}</span>
                  <ChevronDown size={17} />
                </button>
                {openMonths.includes(group.key) ? (
                  <div className="month-date-list">
                    {group.dates.map((date) => (
                      <Link
                        className={
                          date.date === data.activeDate?.date ? 'date-item active' : 'date-item'
                        }
                        href={`/${data.lang}/${date.date}`}
                        key={date.date}
                      >
                        <span>{date.label}</span>
                        <ChevronRight size={18} />
                      </Link>
                    ))}
                  </div>
                ) : null}
              </section>
            ))}
          </div>
        </aside>

        <main className="journal-main">
          <section className="hero-panel">
            <p className="date-pill">{data.activeDate.fullLabel}</p>
            <h1>{headlineFor(data)}</h1>
            <p className="hero-subtitle">{data.copy.subtitle}</p>
            <div className="tag-row">
              {data.tags.slice(0, 5).map((tag) => (
                <span className="tag" key={tag}>
                  #{tag}
                </span>
              ))}
            </div>
          </section>

          <section className="accordion-stack" aria-label="Journal entries">
            {data.entries.length === 0 ? <p className="empty-state">{data.copy.empty}</p> : null}
            {data.entries.map((entry) => {
              const Icon = CATEGORY_ICONS[entry.category] || FileText;
              const isOpen = openSet.has(entry.id);
              return (
                <article className={isOpen ? 'entry-card open' : 'entry-card'} id={entry.id} key={entry.id}>
                  <button className="entry-trigger" type="button" onClick={() => toggleEntry(entry.id)}>
                    <span className={`entry-icon ${entry.category}`}>
                      <Icon size={24} />
                    </span>
                    <span className="entry-heading">
                      <span>{entry.title}</span>
                      <small>{entry.sourceLabel}</small>
                    </span>
                    <span className="entry-chevron">
                      <ChevronDown size={22} />
                    </span>
                  </button>
                  {isOpen ? (
                    <div className="entry-content">
                      <div className="entry-tags">
                        {entry.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                      <div
                        className="markdown-body"
                        dangerouslySetInnerHTML={{ __html: entry.html }}
                      />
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
        </main>
      </div>

      {overviewOpen ? (
        <div className="overview-backdrop" role="presentation" onMouseDown={() => setOverviewOpen(false)}>
          <section
            aria-label={data.copy.overview}
            aria-modal="true"
            className="overview-dialog"
            onMouseDown={(event) => event.stopPropagation()}
            role="dialog"
          >
            <header className="overview-header">
              <span className="overview-icon">
                <Info size={22} />
              </span>
              <h2>{data.copy.overview}</h2>
              <button
                aria-label={data.copy.close}
                className="overview-close"
                onClick={() => setOverviewOpen(false)}
                type="button"
              >
                <X size={21} />
              </button>
            </header>
            <div
              className="markdown-body overview-body"
              dangerouslySetInnerHTML={{ __html: data.overviewHtml }}
            />
          </section>
        </div>
      ) : null}
    </div>
  );
}

function headlineFor(data) {
  const first = data.entries.find((entry) => entry.category !== 'readme-journal')?.title || data.entries[0]?.title;
  if (!first) {
    return data.copy.journal;
  }
  return first.replace(/^20\d{2}[-년\s.]+/, '').trim() || data.copy.journal;
}
