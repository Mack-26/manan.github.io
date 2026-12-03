import Link from 'next/link';
import q from './quiet.module.css';
import { experience, honours, education } from '@/data/profile';
import { researchProjects } from '@/data/research';

// rows: { key, title, sub?, date?, href? }. Internal hrefs use next/link; others open in a new tab.
export function ListSection({ title, rows }) {
  return (
    <section className={q.section} aria-label={title}>
      <h2 className={q.h2}>{title}</h2>
      <ul className={q.rows}>
        {rows.map((r) => {
          const body = (
            <>
              <span className={q.title}>{r.title}</span>
              {r.date && <span className={q.date}>{r.date}</span>}
              {r.sub && <span className={q.sub}>{r.sub}</span>}
            </>
          );
          return (
            <li key={r.key}>
              {!r.href ? (
                <div className={q.row}>{body}</div>
              ) : r.href.startsWith('/') ? (
                <Link className={q.row} href={r.href}>{body}</Link>
              ) : (
                <a className={q.row} href={r.href} target="_blank" rel="noopener noreferrer">{body}</a>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}

export function HomeLists() {
  return (
    <div className={`${q.wrap} ${q.lists}`}>
      <div>
        <ListSection
          title="Research"
          rows={researchProjects.map((p) => ({ key: p.id, title: p.title, sub: p.status, href: `/research#${p.id}` }))}
        />
      </div>
      <div>
        <ListSection
          title="Experience"
          rows={experience.map((e) => ({ key: e.org + e.role, title: e.org, sub: e.role, date: e.dates }))}
        />
        <ListSection
          title="Honours"
          rows={honours.map((h) => ({ key: h.title, title: h.title, sub: h.detail, date: h.dates, href: h.href }))}
        />
        <ListSection
          title="Education"
          rows={education.map((e) => ({ key: e.org, title: e.org, sub: e.degree, date: e.dates }))}
        />
      </div>
    </div>
  );
}
