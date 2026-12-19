import assert from 'node:assert/strict';
import test from 'node:test';
import { formatProjectCount } from '../src/projects-summary.ts';

const one = {
  id: 'prj_1',
  slug: 'alpha',
  title: 'Alpha',
  createdAt: '2026-12-18T00:00:00.000Z',
};

const two = {
  id: 'prj_2',
  slug: 'beta',
  title: 'Beta',
  createdAt: '2026-12-18T00:00:00.000Z',
};

test('formats an empty project list', () => {
  assert.equal(formatProjectCount([]), 'No projects');
});

test('formats a single project', () => {
  assert.equal(formatProjectCount([one]), '1 project');
});

test('formats multiple projects', () => {
  assert.equal(formatProjectCount([one, two]), '2 projects');
});
