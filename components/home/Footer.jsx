import q from './quiet.module.css';
import { LINKS } from '@/data/profile';

export default function Footer() {
  return (
    <footer id="contact" className={`${q.wrap} ${q.footer}`}>
      <span className={q.talk}>Let’s talk.</span>
      <span className={q.talkSub}>
        Ideas, research, or just a coffee. My inbox is open: <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
      </span>
      <div className={q.linkRow}>
        <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        {' · '}
        <a href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub</a>
        {' · '}
        <a href={LINKS.resume} target="_blank" rel="noopener noreferrer">Résumé</a>
      </div>
      <span className={q.copy}>© {new Date().getFullYear()} Manan Arora</span>
    </footer>
  );
}
