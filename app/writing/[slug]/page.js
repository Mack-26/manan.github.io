import Link from 'next/link';
import { notFound } from 'next/navigation';
import s from '../writing.module.css';
import { getPosts, getPost } from '@/lib/posts.mjs';
import { markdownToHtml } from '@/lib/markdown.mjs';
import { formatDate } from '@/lib/date.mjs';

export const dynamicParams = false;

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  return post ? { title: `${post.title} · Manan Arora`, description: post.excerpt } : {};
}

export default async function Post({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();
  return (
    <main className={s.page}>
      <article className={s.wrap}>
        <Link href="/writing" className={s.back}>← All writing</Link>
        <header className={s.postHead}>
          <time className={s.postDate} dateTime={post.date}>{formatDate(post.date)}</time>
          <h1 className={s.postTitle}>{post.title}</h1>
        </header>
        {/* Post bodies are our own Markdown files, rendered with everything HTML-escaped. */}
        <div className={s.prose} dangerouslySetInnerHTML={{ __html: markdownToHtml(post.content) }} />
      </article>
    </main>
  );
}
