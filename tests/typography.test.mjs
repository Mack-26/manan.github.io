import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

// The demo panels keep their own look; everything else uses the one serif.
const EXEMPT = path.join('components', 'home', 'panels');

function walk(dir, out = []) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (p.startsWith(EXEMPT)) continue;
    if (e.isDirectory()) walk(p, out);
    else if (/\.(js|jsx|mjs|css)$/.test(e.name)) out.push(p);
  }
  return out;
}
const files = () => ['app', 'components'].flatMap((d) => walk(d));
const offenders = (re, only = () => true) =>
  files().filter((f) => only(f) && re.test(fs.readFileSync(f, 'utf8')));

test('only one typeface is loaded', () => {
  assert.match(fs.readFileSync('app/layout.js', 'utf8'), /SourceSerif4-Variable/);
  assert.deepEqual(offenders(/Geist|Playfair|Inter_Tight|font-playfair|font-inter-tight|font-geist/), []);
});

test('no uppercase labels and no scroll-snap', () => {
  const css = (f) => f.endsWith('.css');
  assert.deepEqual(offenders(/text-transform:\s*uppercase/, css), []);
  assert.deepEqual(offenders(/scroll-snap-type:\s*y/, css), []);
});

test('no page-wide fade', () => {
  assert.equal(fs.existsSync('app/template.js'), false);
});

test('charts and pages use the shared palette, not the old olive/sage/rose hex values', () => {
  assert.deepEqual(offenders(/#4E5A2E|#B7C396|#BA9A91|#E0E7D7/i), []);
});

test('fallback while the font loads is a serif, not Arial', () => {
  assert.match(fs.readFileSync('app/layout.js', 'utf8'), /adjustFontFallback:\s*'Times New Roman'/);
});

test('no inline uppercase labels in JSX either', () => {
  assert.deepEqual(offenders(/textTransform:\s*['"]uppercase['"]/, (f) => /\.(js|jsx)$/.test(f)), []);
});

test('the /writing stub uses the quiet style, not the old kicker and heavy rule', () => {
  const src = fs.readFileSync('components/home/StubPage.jsx', 'utf8');
  assert.doesNotMatch(src, /s\.kicker|s\.sectionHead|s\.h2/);
});

test('captions name colours the charts actually use', () => {
  assert.doesNotMatch(fs.readFileSync('components/projects/lilseeground/Page.jsx', 'utf8'), /green are mine/i);
  assert.doesNotMatch(fs.readFileSync('components/projects/battery-lifetime/Page.jsx', 'utf8'), /Rose =/);
});
