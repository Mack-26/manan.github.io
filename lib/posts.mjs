// Writing posts: one Markdown file per post in content/writing, named YYYY-MM-DD-slug.md,
// with a small front-matter block (title, date, excerpt). Read at build time.
import fs from 'node:fs';
import path from 'node:path';

const DIR = path.join(process.cwd(), 'content', 'writing');
const FILE = /^(\d{4}-\d{2}-\d{2})-([a-z0-9-]+)\.md$/;

function parse(file) {
  const m = file.match(FILE);
  if (!m) return null;
  const raw = fs.readFileSync(path.join(DIR, file), 'utf8');
  const fm = raw.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!fm) throw new Error(`${file}: missing front matter`);
  const meta = {};
  for (const line of fm[1].split('\n')) {
    const i = line.indexOf(':');
    if (i < 0) continue;
    let v = line.slice(i + 1).trim();
    if (v.startsWith('"')) v = JSON.parse(v);
    meta[line.slice(0, i).trim()] = v;
  }
  return {
    slug: m[2],
    date: meta.date || m[1],
    title: meta.title,
    excerpt: meta.excerpt || '',
    content: fm[2].trim(),
  };
}

export function getPosts() {
  return fs
    .readdirSync(DIR)
    .filter((f) => !f.startsWith('_'))
    .map(parse)
    .filter(Boolean)
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPost(slug) {
  return getPosts().find((p) => p.slug === slug) ?? null;
}
