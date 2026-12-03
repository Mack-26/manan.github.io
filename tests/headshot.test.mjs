import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const FILE = 'public/assets/headshot.jpg';

// Width and height from the first SOF0/SOF2 marker of a JPEG.
function jpegSize(buf) {
  let i = 2;
  while (i < buf.length) {
    const marker = buf[i + 1];
    const len = buf.readUInt16BE(i + 2);
    if (marker === 0xc0 || marker === 0xc2) return { h: buf.readUInt16BE(i + 5), w: buf.readUInt16BE(i + 7) };
    i += 2 + len;
  }
  return null;
}

test('headshot is a small square jpeg', () => {
  const buf = fs.readFileSync(FILE);
  assert.ok(buf.length < 100 * 1024, `${buf.length} bytes`);
  const { w, h } = jpegSize(buf);
  assert.equal(w, h);
  assert.ok(w >= 400, `${w}px`);
});

test('the vCard and /hi use the headshot, and nothing uses the old avatar', () => {
  assert.match(fs.readFileSync('app/hi/contact.vcf/route.js', 'utf8'), /headshot\.jpg/);
  const walk = (d) =>
    fs.readdirSync(d, { withFileTypes: true }).flatMap((e) =>
      e.isDirectory() ? walk(path.join(d, e.name)) : /\.(js|jsx|mjs)$/.test(e.name) ? [path.join(d, e.name)] : []
    );
  const hits = ['app', 'components'].flatMap(walk).filter((f) => fs.readFileSync(f, 'utf8').includes('avatar.jpg'));
  assert.deepEqual(hits, []);
});
