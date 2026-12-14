import { test } from 'node:test';
import * as assert from 'node:assert/strict';
import { canCreate, notebookId } from '../src/newNote';

test('canCreate: only for a typed title with no exact match', () => {
	const notes = [{ title: 'PyTorch' }];
	assert.equal(canCreate('', notes), false);
	assert.equal(canCreate('  ', notes), false);
	assert.equal(canCreate('pytorch ', notes), false);
	assert.equal(canCreate('PyTorch Lightning', notes), true);
});

test('notebookId: by name, fallback when empty, "" when unknown', () => {
	const titles = { a: 'Inbox', b: 'Terms' };
	assert.equal(notebookId(titles, ' terms ', 'a'), 'b');
	assert.equal(notebookId(titles, '', 'a'), 'a');
	assert.equal(notebookId(titles, 'Nope', 'a'), '');
});
