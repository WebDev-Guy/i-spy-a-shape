// Run with `npm test` (Node's built-in test runner, no dependencies).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { placeInSpan } from '../js/modules/utils.js';

test('keeps the margin from both ends when there is room', () => {
    for (let i = 0; i < 500; i++) {
        const x = placeInSpan(100, 500, 80, 40);
        assert.ok(x >= 140 && x <= 380, `${x} is outside 140..380`);
    }
});

// A phone board can be too small for the margin; this used to throw and leave
// the round with no shapes.
test('centres the item when the margin does not fit', () => {
    assert.equal(placeInSpan(0, 160, 85, 42.5), 37.5);
    assert.equal(placeInSpan(130, 260, 70, 35), 160);
});

test('never places an item before the start of the span', () => {
    assert.equal(placeInSpan(100, 160, 85, 42.5), 100);
});
