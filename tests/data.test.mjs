import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadData } from '../scripts/load-data.mjs';
import { validate } from '../scripts/validate-data.mjs';
const D = loadData();
test('data.js passes validation', () => { assert.deepEqual(validate(D), []); });
test('counts did not shrink by accident', () => {
  assert.ok(D.resources.length >= 110, 'resources'); assert.ok(D.perks.length >= 90, 'perks'); assert.ok(D.funding.length >= 40, 'funding'); assert.ok(D.clubs.length >= 190, 'clubs');
  assert.equal(D.bucket.length, 30); assert.ok(D.help.length >= 10);
});
test('crisis numbers are present', () => {
  const s = JSON.stringify(D.help);
  assert.match(s, /\+18314592628/); assert.match(s, /tel:988/);
});

test('community content is never invented', () => {
  for (const s of D.stories) assert.equal(s.consent, true);
  assert.ok(Array.isArray(D.advice) && Array.isArray(D.stories));
});

test('every perk and funding entry is sourced and dated', () => {
  for (const p of D.perks) { assert.match(p.url, /^https:/); assert.match(p.checked, /^\d{4}-\d{2}-\d{2}$/); assert.ok(p.steps.length > 0, p.id); }
  for (const f of D.funding) { assert.match(f.url, /^https:/); assert.ok(f.needs.length > 0, f.id); }
  for (const p of D.policies) assert.match(p.src, /^https:/);
});
test('estimated values only come from listed prices', () => {
  for (const p of D.perks) if (p.val != null) assert.ok(p.normal || /credit/i.test(p.student), p.id + ' has a value without a listed price');
});

test('class communities are moderated, dated and never invented', () => {
  for (const l of D.classLinks) { assert.equal(typeof l.official, 'boolean'); assert.match(l.ends, /^\d{4}-\d{2}-\d{2}$/); assert.match(l.approved, /^\d{4}-\d{2}-\d{2}$/); }
  for (const d of D.directories) assert.doesNotMatch(d.url, /discord\.(gg|com\/invite)|groupme\.com\/join|chat\.whatsapp/, 'directories never hold invites');
});

test('testing beta stays out of search engines', async () => {
  const { readFileSync } = await import('node:fs');
  for (const f of ['index.html', 'status.html']) assert.match(readFileSync(new URL('../' + f, import.meta.url), 'utf8'), /<meta name="robots" content="noindex, nofollow/, f);
});
