import Link from 'next/link';
import home from '@/components/home/home.module.css';
import s from './research.module.css';
import { researchProjects, reading, TOPICS } from '@/data/research';

export const metadata = {
  title: 'Research · Manan Arora',
  description:
    'Research on video and vision-language models at the University of Michigan, and what I have been reading on physical AI.',
};

export default function Research() {
  return (
    <main className={s.page}>
      <section className={`${home.wrap} ${s.top}`}>
        <div className={home.kicker}>
          <span>Research</span>
        </div>
        <h1 className={s.h1}>Teaching models to watch, and to notice when they stop.</h1>
        <p className={s.lede}>
          I work on video and vision-language models in Jason Corso’s lab at the University of Michigan.
        </p>
        <div className={home.links}>
          <a className={home.link} href="#reading">
            What I’m reading ↓
          </a>
        </div>
      </section>

      <section className={home.wrap} aria-labelledby="projects-h">
        <div className={home.sectionHead}>
          <div className={home.sectionTitle}>
            <h2 id="projects-h" className={s.h2}>Projects</h2>
          </div>
          <span className={s.count}>{researchProjects.length} projects</span>
        </div>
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
                <ul className={s.results} aria-label="Results">
                  {p.results.map((r) => (
                    <li key={r}>{r}</li>
                  ))}
                </ul>
                <div className={s.foot}>
                  <span className={s.status}>{p.status}</span>
                  {p.href && (
                    <Link className={home.link} href={p.href}>
                      Read the write-up →
                    </Link>
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="reading" className={`${home.wrap} ${s.reading}`} aria-labelledby="reading-h">
        <div className={home.sectionHead}>
          <div className={home.sectionTitle}>
            <h2 id="reading-h" className={s.h2}>Reading</h2>
          </div>
          <span className={s.count}>{reading.papers.length} papers</span>
        </div>
        <div className={s.readingGrid}>
          <div className={s.readingIntro}>
            <p>{reading.intro}</p>
          </div>
          <div className={s.topics}>
            {TOPICS.map((t) => {
              const papers = reading.papers.filter((p) => p.topic === t);
              if (!papers.length) return null;
              return (
                <div key={t} className={s.topicGroup}>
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
    </main>
  );
}
