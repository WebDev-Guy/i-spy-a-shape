// Places real rounds on very low boards, with just enough of a DOM to load the game.
import { test } from 'node:test';
import assert from 'node:assert/strict';

const fakeElement = () => ({
    style: {},
    classList: { add() {}, remove() {} },
    setAttribute() {},
    appendChild() {},
    addEventListener() {}
});

globalThis.window = { innerWidth: 568, addEventListener() {} };
globalThis.document = {
    getElementById: fakeElement,
    querySelector: fakeElement,
    querySelectorAll: () => [],
    createElement: fakeElement,
    createElementNS: fakeElement,
    addEventListener() {}
};

const { elements } = await import('../js/modules/elements.js');
const { default: gameState } = await import('../js/modules/gameState.js');
const { generateGameShapes } = await import('../js/modules/gameLogic.js');

// 104px is the board of a 320x568 phone turned on its side with the browser's
// toolbars showing; 100px is the floor the stylesheet sets
for (const height of [100, 104, 160]) {
    for (const difficulty of ['easy', 'medium', 'hard']) {
        test(`fills a ${height}px high board on ${difficulty}`, () => {
            elements.gameBoard = { ...fakeElement(), clientWidth: 568, clientHeight: height };
            gameState.currentDifficulty = difficulty;
            gameState.targetColor = '#FF6B6B';

            for (let round = 0; round < 200; round++) {
                generateGameShapes(8, 'circle');

                assert.ok(gameState.shapes.length >= 5, `${gameState.shapes.length} shapes`);
                assert.ok(gameState.shapes.some(shape => shape.isMatch), 'no matching shape');
                for (const { y, size } of gameState.shapes) {
                    assert.ok(y >= 0 && y + size <= height, `a ${size}px shape at ${y}`);
                }
            }
        });
    }
}
