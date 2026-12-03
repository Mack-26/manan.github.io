import Link from 'next/link';
import s from './writing.module.css';
import { getPosts } from '@/lib/posts.mjs';
import { formatDate } from '@/lib/date.mjs';

export const metadata = {
  title: 'Writing · Manan Arora',
  description: 'Notes on what I’m learning and building.',
};

export default function Writing() {
  const posts = getPosts();
  return (
    <main className={s.page}>
      <div className={s.wrap}>
        <h1 className={s.h1}>Writing</h1>
        <p className={s.lede}>Notes on what I’m learning and building. A new one most weeks.</p>
        <ul className={s.list}>
          {posts.map((p) => (
            <li key={p.slug}>
              <Link href={`/writing/${p.slug}`} className={s.item}>
                <span className={s.date}>{formatDate(p.date)}</span>
                <span>
                  <span className={s.title}>{p.title}</span>
                  <span className={s.excerpt}>{p.excerpt}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
