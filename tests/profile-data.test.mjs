import { test } from 'node:test';
import assert from 'node:assert/strict';
import { experience, honours, education, intro, LINKS, PRONUNCIATION } from '../data/profile.js';
import fs from 'node:fs';

const ZELL = 'https://zli.umich.edu/meet-the-2026-2027-zell-entrepreneurs/';

test('experience rows, in order', () => {
  assert.deepEqual(experience.map((e) => e.org), ['Corso Lab, University of Michigan', 'University of Michigan', 'Honeywell', 'AuxoAI (valued at $200M+)']);
  const gsi = experience[1];
  assert.equal(gsi.role, 'Graduate Student Instructor, ENGR 100: Computational Machine Learning');
  assert.equal(gsi.dates, 'Winter 2027');
});

test('Zell honour links out and does not describe Horizon', () => {
  assert.equal(honours[0].href, ZELL);
  assert.match(honours[0].detail, /\$10,000/);
  assert.match(honours[0].detail, /Horizon/);
  assert.doesNotMatch(JSON.stringify(honours), /lending|credit|classroom|education/i);
});

test('intro names the facts the owner gave', () => {
  const text = intro.join(' ');
  for (const s of ['ENGR 100', 'Corso', 'CVPR 2027', 'Zell']) assert.ok(text.includes(s), s);
  assert.doesNotMatch(text, /lending|credit|classroom/i);
  // Manan's own voice from the old site stays; no phrases that age.
  assert.ok(text.includes('I learn best by building'));
  assert.ok(text.includes('messing around'));
  assert.doesNotMatch(text, /this summer/i);
  // AuxoAI stays high level: founding engineer, no product specifics.
  assert.ok(text.includes('founding engineers at AuxoAI (valued at $200M+)'));
  assert.doesNotMatch(text, /text-to-SQL|retrieval/i);
});

test('education and links', () => {
  assert.equal(education.length, 2);
  assert.equal(LINKS.email, 'aromanan@umich.edu');
  assert.equal(LINKS.resume, '/assets/Manan_Arora_Resume.pdf');
});

test('name pronunciation is set and shown in the header', () => {
  assert.equal(PRONUNCIATION, 'MUH-nun uh-ROH-rah');
  assert.match(fs.readFileSync('components/home/SiteHeader.jsx', 'utf8'), /PRONUNCIATION/);
});
