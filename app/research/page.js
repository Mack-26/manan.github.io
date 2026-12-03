import Link from 'next/link';
import s from './research.module.css';
import { researchProjects, reading, TOPICS } from '@/data/research';

export const metadata = {
  title: 'Research · Manan Arora',
  description:
    'Research on video and vision-language models at the University of Michigan, and the papers I have been reading.',
};

export default function Research() {
  return (
    <main className={s.page}>
      <div className={s.col}>
        <h1 className={s.h1}>Research</h1>
        <p className={s.lede}>
          I work on video and vision-language models in Jason Corso’s lab at the University of Michigan.
        </p>

        <section className={s.section} aria-labelledby="projects-h">
          <h2 id="projects-h" className={s.h2}>Projects</h2>
          <ol className={s.list}>
            {researchProjects.map((p) => (
              <li key={p.id} id={p.id} className={s.item}>
                <div className={s.meta}>
                  <span>{p.when}</span>
                  <span>{p.where}</span>
                </div>
                <div className={s.body}>
                <h3 className={s.h3}>{p.title}</h3>
                <p className={s.summary}>{p.summary}</p>
                <p className={s.results}>{p.results.join(' · ')}</p>
                <p className={s.status}>
                  {p.status}
                  {p.href && (
                    <>
                      {' · '}
                      <Link href={p.href}>Read the write-up</Link>
                    </>
                  )}
                </p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="reading" className={s.section} aria-labelledby="reading-h">
          <h2 id="reading-h" className={s.h2}>Reading</h2>
          <div className={s.readingGrid}>
          <p className={s.readingIntro}>{reading.intro}</p>
          <div>
          {TOPICS.map((t) => {
            const papers = reading.papers.filter((p) => p.topic === t);
            if (!papers.length) return null;
            return (
              <div key={t} className={s.topic}>
                <h3 className={s.topicH}>{t}</h3>
                <ul className={s.papers}>
                  {papers.map((p) => (
                    <li key={p.href}>
                      <a href={p.href} target="_blank" rel="noopener noreferrer" className={s.paper}>
                        <span className={s.paperTitle}>
                          {p.short ? `${p.short}: ` : ''}
                          {p.title}
                        </span>
                        <span className={s.paperMeta}>
                          {p.authors} · {p.venue}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
          </div>
          </div>
        </section>
      </div>
    </main>
  );
}
