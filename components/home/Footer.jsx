import q from './quiet.module.css';
import { LINKS } from '@/data/profile';

export default function Footer() {
  return (
    <footer id="contact" className={q.footer}>
      <div style={{ maxWidth: 640, margin: '0 auto' }}>
        <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a> · © 2026 Manan Arora
      </div>
    </footer>
  );
}
