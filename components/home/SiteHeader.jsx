import Link from 'next/link';
import styles from './SiteHeader.module.css';
import { PRONUNCIATION } from '@/data/profile';

export const RESUME_URL = '/assets/Manan_Arora_Resume.pdf';

const NAV = [
  { href: '/research', label: 'Research' },
  { href: '/work', label: 'Work' },
  { href: '/writing', label: 'Writing' },
  { href: RESUME_URL, label: 'Résumé', external: true },
];

export default function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={styles.id}>
        <Link href="/" className={styles.brand}>
          Manan Arora
        </Link>
        <span className={styles.say}>
          <span className={styles.srOnly}>pronounced </span>
          {PRONUNCIATION}
        </span>
      </div>
      <nav aria-label="Main" className={styles.nav}>
        {NAV.map(({ href, label, external }) =>
          external ? (
            <a key={label} href={href} target="_blank" rel="noopener noreferrer">
              {label}
            </a>
          ) : (
            <Link key={label} href={href}>
              {label}
            </Link>
          )
        )}
      </nav>
    </header>
  );
}
