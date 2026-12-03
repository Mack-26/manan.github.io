import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import config from '../next.config.mjs';

test('old links still land somewhere', async () => {
  const r = await config.redirects();
  const has = (source, destination) =>
    r.some((x) => x.source === source && x.destination === destination && x.permanent === true);
  assert.ok(has('/about', '/'), '/about');
  assert.ok(has('/projects/vlm-research', '/research'), 'vlm-research');
  assert.ok(has('/projects/learnpool', '/projects/horizon'), 'learnpool');
});

test('home keeps #about and #contact anchors', () => {
  assert.match(fs.readFileSync('components/home/Intro.jsx', 'utf8'), /id="about"/);
  assert.match(fs.readFileSync('components/home/Footer.jsx', 'utf8'), /id="contact"/);
});
