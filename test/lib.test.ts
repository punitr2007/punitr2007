import assert from 'node:assert/strict';
import { test } from 'node:test';
import notices from '../src/data/notices.json' with { type: 'json' };
import { createIndex } from '../src/lib/notices.ts';
import { FIELDS, PAYLOAD, PER_SECOND, SECTOR_SIZE, recover } from '../src/lib/sectors.ts';
import { check, validVerhoeff } from '../src/lib/verhoeff.ts';

const TEST_ID = '9999 4105 7058'; // published by UIDAI for testing

test('checksum accepts the test number and rejects every one-digit change', () => {
  assert.ok(validVerhoeff(TEST_ID));
  const digits = TEST_ID.replaceAll(' ', '');
  for (let i = 0; i < 12; i++)
    for (let d = 0; d < 10; d++)
      if (Number(digits[i]) !== d) assert.ok(!validVerhoeff(digits.slice(0, i) + d + digits.slice(i + 1)));
  assert.ok(!validVerhoeff('9999 4105 705'));
});

test('pages are masked, sent for review or left alone, as in the app', () => {
  assert.equal(check(`ID no. ${TEST_ID}`), 'masked');
  assert.equal(check('ID no. 9999 4105 7059'), 'review');
  assert.equal(check('Aadhaar 9999 4105 7059'), 'masked');
  assert.equal(check('Phone 98100'), 'none');
});

test('sector fields add up, and damage costs only its own sectors', () => {
  assert.equal(FIELDS.reduce((sum, f) => sum + f.bytes, 0), SECTOR_SIZE);
  assert.deepEqual(recover(0), { saved: 75, bytes: 75 * PAYLOAD, lostMs: 0 });
  assert.deepEqual(recover(PER_SECOND), { saved: 0, bytes: 0, lostMs: 1000 });
});

test('notice search finds exams and tolerates a typo', () => {
  const index = createIndex(notices);
  assert.match(index.search('exam')[0].item.title, /exam/i);
  assert.match(index.search('scolarship')[0].item.title, /scholarship/i);
  assert.equal(index.search('zzzzqqq').length, 0);
});
