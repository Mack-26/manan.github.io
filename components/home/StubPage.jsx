import Link from 'next/link';
import q from './quiet.module.css';

// Placeholder for routes the nav links to before their pages exist, in the quiet style.
export default function StubPage({ title, blurb, archive }) {
  return (
    <main>
      <section className={`${q.col} ${q.intro}`}>
        <h1 className={q.name}>{title}</h1>
        <p>{blurb}</p>
        <div className={q.linkRow}>
          {archive && (
            <>
              <Link href={archive.href}>{archive.label}</Link>
              {' · '}
            </>
          )}
          <Link href="/">Back home</Link>
        </div>
      </section>
    </main>
  );
}
