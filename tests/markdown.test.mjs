import { test } from 'node:test';
import assert from 'node:assert/strict';
import { markdownToHtml } from '../lib/markdown.mjs';

test('headings, paragraphs and lists', () => {
  const html = markdownToHtml('## Title\n\nOne line\nsame paragraph.\n\n- a\n- b\n\n1. x\n2. y');
  assert.equal(html, '<h2>Title</h2>\n<p>One line same paragraph.</p>\n<ul><li>a</li><li>b</li></ul>\n<ol><li>x</li><li>y</li></ol>');
});

test('inline bold, italic, code and links', () => {
  assert.equal(
    markdownToHtml('A **bold** and *soft* `x<y` [site](https://a.b/c?d=1&e=2).'),
    '<p>A <strong>bold</strong> and <em>soft</em> <code>x&lt;y</code> <a href="https://a.b/c?d=1&amp;e=2">site</a>.</p>'
  );
});

test('html in posts is escaped, and only http(s) or relative links are allowed', () => {
  assert.equal(markdownToHtml('<script>x</script>'), '<p>&lt;script&gt;x&lt;/script&gt;</p>');
  assert.equal(markdownToHtml('[bad](javascript:alert(1))'), '<p>bad</p>');
});

test('fenced code blocks keep their text', () => {
  assert.equal(markdownToHtml('```\na <b>\n  b\n```'), '<pre><code>a &lt;b&gt;\n  b</code></pre>');
});
