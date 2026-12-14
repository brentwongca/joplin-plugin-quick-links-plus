import { test } from 'node:test';
import * as assert from 'node:assert/strict';
import { canCreate } from '../src/newNote';

test('canCreate: only for a typed title with no exact match', () => {
	const notes = [{ title: 'PyTorch' }];
	assert.equal(canCreate('', notes), false);
	assert.equal(canCreate('  ', notes), false);
	assert.equal(canCreate('pytorch ', notes), false);
	assert.equal(canCreate('PyTorch Lightning', notes), true);
});
