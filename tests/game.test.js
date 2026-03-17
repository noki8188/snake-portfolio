import test from "node:test";
import assert from "node:assert/strict";

import {
  changeDirection,
  createInitialState,
  placeFood,
  stepGame,
} from "../src/game.js";

test("snake moves one cell in the current direction", () => {
  const state = createInitialState(() => 0);
  const nextState = stepGame(state, () => 0);

  assert.deepEqual(nextState.snake[0], { x: 3, y: 8 });
  assert.equal(nextState.score, 0);
});

test("reverse direction input is ignored", () => {
  const state = createInitialState(() => 0);
  const updated = changeDirection(state, "left");

  assert.equal(updated.queuedDirection, "right");
});

test("eating food grows the snake and increases score", () => {
  const state = {
    ...createInitialState(() => 0),
    food: { x: 3, y: 8 },
  };

  const nextState = stepGame(state, () => 0);

  assert.equal(nextState.score, 1);
  assert.equal(nextState.snake.length, state.snake.length + 1);
  assert.deepEqual(nextState.snake[0], { x: 3, y: 8 });
});

test("food is never placed on the snake body", () => {
  const state = {
    ...createInitialState(() => 0),
    snake: [
      { x: 0, y: 0 },
      { x: 1, y: 0 },
      { x: 2, y: 0 },
    ],
  };

  const withFood = placeFood(state, () => 0);

  assert.notDeepEqual(withFood.food, { x: 0, y: 0 });
  assert.notDeepEqual(withFood.food, { x: 1, y: 0 });
  assert.notDeepEqual(withFood.food, { x: 2, y: 0 });
});

test("wall collision ends the game", () => {
  const state = {
    ...createInitialState(() => 0),
    snake: [{ x: 15, y: 8 }],
    direction: "right",
    queuedDirection: "right",
    food: { x: 0, y: 0 },
  };

  const nextState = stepGame(state, () => 0);

  assert.equal(nextState.gameOver, true);
});

test("self collision ends the game", () => {
  const state = {
    ...createInitialState(() => 0),
    snake: [
      { x: 3, y: 3 },
      { x: 3, y: 4 },
      { x: 2, y: 4 },
      { x: 2, y: 3 },
    ],
    direction: "down",
    queuedDirection: "left",
    food: { x: 10, y: 10 },
  };

  const nextState = stepGame(state, () => 0);

  assert.equal(nextState.gameOver, true);
});

test("moving into the previous tail cell is allowed when not eating", () => {
  const state = {
    ...createInitialState(() => 0),
    snake: [
      { x: 3, y: 3 },
      { x: 3, y: 4 },
      { x: 2, y: 4 },
      { x: 2, y: 3 },
    ],
    direction: "up",
    queuedDirection: "left",
    food: { x: 10, y: 10 },
  };

  const nextState = stepGame(state, () => 0);

  assert.equal(nextState.gameOver, false);
  assert.deepEqual(nextState.snake[0], { x: 2, y: 3 });
});

test("restart creates a fresh initial state", () => {
  const initial = createInitialState(() => 0);
  const moved = stepGame(initial, () => 0);
  const restarted = createInitialState(() => 0);

  assert.equal(moved.snake[0].x, 3);
  assert.equal(restarted.score, 0);
  assert.equal(restarted.gameOver, false);
  assert.deepEqual(restarted.snake[0], { x: 2, y: 8 });
});
