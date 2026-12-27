import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseResults, termName } from '../scripts/fetch-classes.mjs';
test('term codes map to quarters', () => { assert.equal(termName('2270'), 'Winter 2027'); assert.equal(termName('2272'), 'Spring 2027'); assert.equal(termName('2268'), 'Fall 2026'); });
test('class search results parse to course, section, instructor only', () => {
  const html = '<div class="panel panel-default row"><h2><a id="class_id_1" href="#">CSE 20 - 01&nbsp;&nbsp;&nbsp;Beginning Programming in Python</a></h2><div class="col-xs-6"><i class="sr-only">Instructor:</i> Smith,J.</div></div>';
  assert.deepEqual(parseResults(html), [{ code: 'CSE 20', section: '01', title: 'Beginning Programming in Python', instructor: 'Smith,J.' }]);
});
