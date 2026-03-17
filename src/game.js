export const GRID_SIZE = 16;
export const INITIAL_DIRECTION = "right";

export const DIRECTION_VECTORS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
};

export function createInitialState(randomIndex = defaultRandomIndex) {
  const snake = [
    { x: 2, y: 8 },
    { x: 1, y: 8 },
    { x: 0, y: 8 },
  ];

  const state = {
    gridSize: GRID_SIZE,
    snake,
    direction: INITIAL_DIRECTION,
    queuedDirection: INITIAL_DIRECTION,
    food: { x: 0, y: 0 },
    score: 0,
    gameOver: false,
  };

  return placeFood(state, randomIndex);
}

export function isGameOver(state) {
  return state.gameOver;
}

export function changeDirection(state, nextDirection) {
  if (!DIRECTION_VECTORS[nextDirection]) {
    return state;
  }

  if (isOppositeDirection(state.direction, nextDirection)) {
    return state;
  }

  if (isOppositeDirection(state.queuedDirection, nextDirection)) {
    return state;
  }

  return {
    ...state,
    queuedDirection: nextDirection,
  };
}

export function stepGame(state, randomIndex = defaultRandomIndex) {
  if (state.gameOver) {
    return state;
  }

  const direction = state.queuedDirection;
  const vector = DIRECTION_VECTORS[direction];
  const currentHead = state.snake[0];
  const nextHead = {
    x: currentHead.x + vector.x,
    y: currentHead.y + vector.y,
  };
  const willEatFood = positionsEqual(nextHead, state.food);
  const snakeToCheck = willEatFood ? state.snake : state.snake.slice(0, -1);

  if (hitsWall(nextHead, state.gridSize) || hitsSnake(nextHead, snakeToCheck)) {
    return {
      ...state,
      direction,
      queuedDirection: direction,
      gameOver: true,
    };
  }

  const nextSnake = [nextHead, ...state.snake];

  if (!willEatFood) {
    nextSnake.pop();
  }

  const nextState = {
    ...state,
    snake: nextSnake,
    direction,
    queuedDirection: direction,
    score: willEatFood ? state.score + 1 : state.score,
  };

  if (!willEatFood) {
    return nextState;
  }

  return placeFood(nextState, randomIndex);
}

export function placeFood(state, randomIndex = defaultRandomIndex) {
  const openCells = [];

  for (let y = 0; y < state.gridSize; y += 1) {
    for (let x = 0; x < state.gridSize; x += 1) {
      if (!state.snake.some((segment) => segment.x === x && segment.y === y)) {
        openCells.push({ x, y });
      }
    }
  }

  if (openCells.length === 0) {
    return {
      ...state,
      gameOver: true,
    };
  }

  const chosenIndex = randomIndex(openCells.length);
  const safeIndex = Math.max(0, Math.min(openCells.length - 1, chosenIndex));

  return {
    ...state,
    food: openCells[safeIndex],
  };
}

export function isOppositeDirection(currentDirection, nextDirection) {
  return (
    (currentDirection === "up" && nextDirection === "down") ||
    (currentDirection === "down" && nextDirection === "up") ||
    (currentDirection === "left" && nextDirection === "right") ||
    (currentDirection === "right" && nextDirection === "left")
  );
}

function hitsWall(position, gridSize) {
  return (
    position.x < 0 ||
    position.y < 0 ||
    position.x >= gridSize ||
    position.y >= gridSize
  );
}

function hitsSnake(position, snake) {
  return snake.some((segment) => positionsEqual(segment, position));
}

function positionsEqual(first, second) {
  return first.x === second.x && first.y === second.y;
}

function defaultRandomIndex(length) {
  return Math.floor(Math.random() * length);
}
