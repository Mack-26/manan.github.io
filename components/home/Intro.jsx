import q from './quiet.module.css';
import { intro, LINKS } from '@/data/profile';

export default function Intro() {
  return (
    <section id="about" className={`${q.col} ${q.intro}`}>
      <img className={q.headshot} src="/assets/headshot.jpg" alt="Manan Arora" width={96} height={96} />
      <h1 className={q.name}>Manan Arora</h1>
      {intro.map((p) => (
        <p key={p.slice(0, 24)}>{p}</p>
      ))}
      <div className={q.linkRow}>
        <a href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        {' · '}
        <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        {' · '}
        <a href={LINKS.resume} target="_blank" rel="noopener noreferrer">Résumé</a>
        {' · '}
        <a href={`mailto:${LINKS.email}`}>Email</a>
      </div>
    </section>
  );
}
