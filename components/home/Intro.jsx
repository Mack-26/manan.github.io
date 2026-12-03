import q from './quiet.module.css';
import { intro, LINKS } from '@/data/profile';

export default function Intro() {
  return (
    <section id="about" className={`${q.wrap} ${q.intro}`}>
      <div>
        {/* The header already shows the name; keep it for screen readers only. */}
        <h1 className={q.srOnly}>Manan Arora</h1>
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
      </div>
      <img className={q.headshot} src="/assets/headshot.jpg" alt="" width={340} height={340} />
    </section>
  );
}
