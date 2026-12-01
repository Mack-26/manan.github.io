import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

test('Horizon evaluation lists planned metrics with a method and no unmeasured values', () => {
  const { metrics } = JSON.parse(fs.readFileSync('components/projects/horizon/data/eval.json', 'utf8'));
  assert.equal(metrics.length, 5);
  for (const m of metrics) {
    assert.ok(m.label && m.how, m.label);
    assert.equal(m.value, undefined, m.label);
    assert.equal(m.placeholder, undefined, m.label);
  }
});

test('demo video is small enough to ship', () => {
  assert.ok(fs.statSync('public/projects/horizon/demo.mp4').size < 3_000_000);
});

test('old learnpool URL redirects to horizon', async () => {
  const { default: config } = await import('../next.config.mjs');
  const redirects = await config.redirects();
  assert.ok(redirects.some((r) => r.source === '/projects/learnpool' && r.destination === '/projects/horizon' && r.permanent));
});
