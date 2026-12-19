import assert from 'node:assert/strict';
import test from 'node:test';
import { ProjectsStore } from '../src/projects-api.ts';

test('creates a valid project with HTTP 201', () => {
  const store = new ProjectsStore();
  const res = store.createProject({ title: 'Symphony Stand', slug: 'symphony-stand' });
  assert.equal(res.status, 201);
  assert.deepEqual(store.list(), [res.body]);
});

test('rejects a whitespace-only title with HTTP 400 and stores no project', () => {
  const store = new ProjectsStore();
  const res = store.createProject({ title: '   ', slug: 'x' });

  assert.equal(res.status, 400);
  assert.equal(typeof (res.body as { error: string }).error, 'string');
  assert.deepEqual(store.list(), []);
});

test('rejects a duplicate slug with HTTP 409 without changing stored projects', () => {
  const store = new ProjectsStore();
  const first = store.createProject({ title: 'Original', slug: 'dup' });
  const before = structuredClone(store.list());

  const duplicate = store.createProject({ title: 'Replacement', slug: 'dup' });

  assert.equal(first.status, 201);
  assert.equal(duplicate.status, 409);
  assert.equal(typeof (duplicate.body as { error: string }).error, 'string');
  assert.deepEqual(store.list(), before);
  assert.equal(store.list().length, 1);
});
