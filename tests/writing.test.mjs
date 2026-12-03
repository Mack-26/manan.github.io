import { test } from 'node:test';
import assert from 'node:assert/strict';
import { getPosts, getPost } from '../lib/posts.mjs';
import config from '../next.config.mjs';

test('posts load from content/writing, newest first, with the fields pages need', () => {
  const posts = getPosts();
  assert.ok(posts.length >= 2);
  assert.ok(!posts.some((p) => p.slug === 'battery-ml-analysis'), 'battery post was removed');
  for (const p of posts) {
    assert.match(p.slug, /^[a-z0-9-]+$/);
    assert.match(p.date, /^\d{4}-\d{2}-\d{2}$/);
    assert.ok(p.title && p.excerpt && p.content, p.slug);
  }
  const dates = posts.map((p) => p.date);
  assert.deepEqual(dates, [...dates].sort().reverse());
  assert.equal(new Set(posts.map((p) => p.slug)).size, posts.length);
});

test('a post can be found by slug, and unknown slugs return null', () => {
  const first = getPosts()[0];
  assert.equal(getPost(first.slug).title, first.title);
  assert.equal(getPost('does-not-exist'), null);
});

test('old /blog links move to /writing', async () => {
  const r = await config.redirects();
  assert.ok(r.some((x) => x.source === '/blog' && x.destination === '/writing' && x.permanent));
  assert.ok(r.some((x) => x.source === '/blog/:slug' && x.destination === '/writing/:slug' && x.permanent));
});
