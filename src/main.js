import {
  GRID_SIZE,
  changeDirection,
  createInitialState,
  isGameOver,
  stepGame,
} from "./game.js";

const TICK_MS = 140;

const boardElement = document.querySelector("#board");
const scoreElement = document.querySelector("#score");
const statusElement = document.querySelector("#status");
const restartButton = document.querySelector("#restart-button");
const controlButtons = document.querySelectorAll("[data-direction]");

let state = createInitialState();
let tickHandle = null;

buildBoard();
render();
startLoop();

window.addEventListener("keydown", handleKeydown);
restartButton.addEventListener("click", restartGame);
controlButtons.forEach((button) => {
  button.addEventListener("click", () => {
    state = changeDirection(state, button.dataset.direction);
    render();
  });
});

function buildBoard() {
  const cells = [];

  for (let index = 0; index < GRID_SIZE * GRID_SIZE; index += 1) {
    const cell = document.createElement("div");
    cell.className = "cell";
    cell.setAttribute("role", "gridcell");
    cells.push(cell);
  }

  boardElement.replaceChildren(...cells);
}

function startLoop() {
  stopLoop();
  tickHandle = window.setInterval(() => {
    state = stepGame(state);
    render();

    if (isGameOver(state)) {
      stopLoop();
    }
  }, TICK_MS);
}

function stopLoop() {
  if (tickHandle !== null) {
    window.clearInterval(tickHandle);
    tickHandle = null;
  }
}

function restartGame() {
  state = createInitialState();
  render();
  startLoop();
}

function handleKeydown(event) {
  const keyToDirection = {
    ArrowUp: "up",
    ArrowDown: "down",
    ArrowLeft: "left",
    ArrowRight: "right",
    w: "up",
    W: "up",
    s: "down",
    S: "down",
    a: "left",
    A: "left",
    d: "right",
    D: "right",
  };

  const nextDirection = keyToDirection[event.key];

  if (!nextDirection) {
    return;
  }

  event.preventDefault();
  state = changeDirection(state, nextDirection);
  render();
}

function render() {
  const cells = boardElement.children;

  for (let index = 0; index < cells.length; index += 1) {
    cells[index].className = "cell";
  }

  state.snake.forEach((segment, index) => {
    const cellIndex = segment.y * GRID_SIZE + segment.x;
    cells[cellIndex].classList.add("snake");

    if (index === 0) {
      cells[cellIndex].classList.add("head");
    }
  });

  const foodIndex = state.food.y * GRID_SIZE + state.food.x;
  cells[foodIndex].classList.add("food");

  scoreElement.textContent = String(state.score);
  statusElement.textContent = isGameOver(state)
    ? "Game over. Press restart to play again."
    : "Use arrow keys or WASD to move.";
}
