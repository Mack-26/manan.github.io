import Link from 'next/link';
import home from '@/components/home/home.module.css';
import s from './research.module.css';
import { researchProjects, reading } from '@/data/research';

export const metadata = {
  title: 'Research · Manan Arora',
  description:
    'Research on video and vision-language models at the University of Michigan, and what I have been reading on physical AI.',
};

export default function Research() {
  return (
    <main className={home.page}>
      <section className={`${home.wrap} ${s.top}`}>
        <div className={home.kicker}>
          <span>Research</span>
        </div>
        <h1 className={s.h1}>Teaching models to watch, and to notice when they stop.</h1>
        <p className={s.lede}>
          I work on video and vision-language models in Jason Corso’s lab at the University of Michigan: long and
          medical videos, and whether a model is really grounded in what it sees. Write-ups here stay high level
          while papers are in review.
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
            <span className={home.sub}>
              {reading.course} · {reading.term}
            </span>
          </div>
        </div>
        <div className={s.readingGrid}>
          <div className={s.readingIntro}>
            <p>{reading.intro}</p>
            <p className={s.small}>Taught by {reading.instructors}.</p>
            <div className={home.links}>
              <a className={home.link} href={reading.hubHref} target="_blank" rel="noopener noreferrer">
                Paper hub ↗
              </a>
              <a className={home.link} href={reading.courseHref} target="_blank" rel="noopener noreferrer">
                Course notes ↗
              </a>
            </div>
          </div>
          <ol className={s.debates} aria-label="Weekly debates">
            {reading.debates.map((d, i) => (
              <li key={d.topic}>
                <a href={d.href} target="_blank" rel="noopener noreferrer" className={s.debate}>
                  <span className={s.num}>{String(i + 1).padStart(2, '0')}</span>
                  <span className={s.topic}>{d.topic}</span>
                  <span className={s.papers}>{d.papers.join(' · ')}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </main>
  );
}
