const SIZE = 4;
const WIN_VALUE = 2048;
const MAX_BOARD = 460;
const SLIDE_TIME = 110; // Keep in step with the .tile transition in style.css
const SWIPE_DISTANCE = 30;
const BEST_KEY = "2048-best";
const GAME_KEY = "2048-game";

const DIRECTIONS = {
  up: { row: -1, col: 0 },
  down: { row: 1, col: 0 },
  left: { row: 0, col: -1 },
  right: { row: 0, col: 1 },
};

const KEYS = {
  ArrowUp: "up",
  ArrowDown: "down",
  ArrowLeft: "left",
  ArrowRight: "right",
  KeyW: "up",
  KeyS: "down",
  KeyA: "left",
  KeyD: "right",
};

// [background, text] for 2, 4, 8 and so on. Later tiles use the last pair.
const COLORS = [
  ["#fbcfe8", "#500724"],
  ["#f9a8d4", "#500724"],
  ["#f472b6", "#500724"],
  ["#db2777", "#ffffff"],
  ["#a21caf", "#ffffff"],
  ["#7e22ce", "#ffffff"],
  ["#4f46e5", "#ffffff"],
  ["#0369a1", "#ffffff"],
  ["#0f766e", "#ffffff"],
  ["#15803d", "#ffffff"],
  ["#fbbf24", "#451a03"],
  ["#f8fafc", "#0f172a"],
];

const $ = (id) => document.getElementById(id);
const board = $("board");

let grid; // grid[row][col] is a tile { value, el } or null
let score = 0;
let hasWon = false;
let best = Number(load(BEST_KEY)) || 0;
let finishSlide = null; // Work left to do when the current slide ends
let slideTimer;

// Storage can be blocked, for example in private browsing.
function load(key) {
  try {
    return JSON.parse(localStorage.getItem(key));
  } catch {
    return null;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Nothing is remembered after the page closes.
  }
}

const emptyGrid = () =>
  Array.from({ length: SIZE }, () => Array(SIZE).fill(null));

const values = () => grid.map((row) => row.map((tile) => tile?.value ?? 0));

function placeAt(el, row, col) {
  el.style.setProperty("--row", row);
  el.style.setProperty("--col", col);
}

function addTile(value, row, col, animation) {
  const el = document.createElement("div");
  const [background, color] =
    COLORS[Math.min(Math.log2(value), COLORS.length) - 1];
  el.className = `tile ${animation}`;
  el.textContent = value;
  el.dataset.length = String(value).length;
  el.style.background = background;
  el.style.color = color;
  placeAt(el, row, col);
  board.append(el);
  grid[row][col] = { value, el };
}

function addRandomTile() {
  const free = [];
  grid.forEach((line, row) =>
    line.forEach((tile, col) => tile || free.push([row, col]))
  );
  const [row, col] = free[Math.floor(Math.random() * free.length)];
  addTile(Math.random() < 0.9 ? 2 : 4, row, col, "new");
}

function clearBoard() {
  clearTimeout(slideTimer);
  finishSlide = null;
  board.querySelectorAll(".tile").forEach((el) => el.remove());
  grid = emptyGrid();
  $("overlay").hidden = true;
}

function newGame() {
  clearBoard();
  score = 0;
  hasWon = false;
  addRandomTile();
  addRandomTile();
  update();
}

// Carries on with the last game, so closing the window doesn't lose it.
function restoreGame() {
  const saved = load(GAME_KEY);
  const isValue = (v) => v === 0 || (v >= 2 && Number.isInteger(Math.log2(v)));
  const isValid =
    saved?.values?.length === SIZE &&
    saved.values.every((row) => row?.length === SIZE && row.every(isValue)) &&
    saved.values.flat().some(Boolean);
  if (!isValid) return newGame();

  clearBoard();
  score = Number(saved.score) || 0;
  hasWon = Boolean(saved.hasWon);
  saved.values.forEach((line, row) =>
    line.forEach((value, col) => value && addTile(value, row, col, "new"))
  );
  update();
}

// The cells of each line, starting from the side the tiles slide towards.
function linesFor({ row, col }) {
  return Array.from({ length: SIZE }, (_, line) =>
    Array.from({ length: SIZE }, (_, i) => {
      const along = row + col > 0 ? SIZE - 1 - i : i;
      return row ? [along, line] : [line, along];
    })
  );
}

function move(name) {
  // A quick second move ends the first slide early.
  finishSlide?.();
  if (!$("overlay").hidden) return;

  const next = emptyGrid();
  const merges = [];
  let hasMoved = false;

  for (const line of linesFor(DIRECTIONS[name])) {
    let target = 0;
    let last = null; // The last tile placed, while it can still merge
    for (const [row, col] of line) {
      const tile = grid[row][col];
      if (!tile) continue;
      const canMerge = last?.value === tile.value;
      const [toRow, toCol] = canMerge ? line[target - 1] : line[target];
      if (toRow !== row || toCol !== col) hasMoved = true;
      placeAt(tile.el, toRow, toCol);
      if (canMerge) {
        merges.push({ row: toRow, col: toCol, tiles: [last, tile] });
        last = null;
      } else {
        next[toRow][toCol] = tile;
        last = tile;
        target++;
      }
    }
  }
  if (!hasMoved) return;

  grid = next;
  finishSlide = () => {
    clearTimeout(slideTimer);
    finishSlide = null;
    for (const { row, col, tiles } of merges) {
      const value = tiles[0].value * 2;
      tiles.forEach((tile) => tile.el.remove());
      addTile(value, row, col, "merged");
      score += value;
    }
    addRandomTile();
    update();
    checkEnd();
  };
  slideTimer = setTimeout(finishSlide, SLIDE_TIME);
}

function canMove() {
  const v = values();
  return v.some((line, row) =>
    line.some(
      (value, col) =>
        !value || value === v[row][col + 1] || value === v[row + 1]?.[col]
    )
  );
}

function checkEnd() {
  if (!hasWon && values().flat().includes(WIN_VALUE)) {
    hasWon = true;
    save(GAME_KEY, { values: values(), score, hasWon });
    showOverlay("You made 2048!", `Score ${score}`, "Keep playing");
  } else if (!canMove()) {
    showGameOver();
  }
}

function showGameOver() {
  showOverlay("Game over", `Score ${score} • Best ${best}`, "New game");
}

function showOverlay(title, message, action) {
  $("title").textContent = title;
  $("message").textContent = message;
  $("action").textContent = action;
  $("status").textContent = `${title} ${message}`;
  $("overlay").hidden = false;
  $("action").focus({ preventScroll: true });
}

function update() {
  if (score > best) {
    best = score;
    save(BEST_KEY, best);
  }
  save(GAME_KEY, { values: values(), score, hasWon });
  $("score").textContent = score;
  $("best").textContent = best;
  board.setAttribute(
    "aria-label",
    values()
      .map((row, i) => `Row ${i + 1}: ${row.map((v) => v || "empty").join(", ")}`)
      .join(". ")
  );
}

function resize() {
  const { clientWidth, clientHeight } = $("stage");
  const size = Math.min(clientWidth, clientHeight, MAX_BOARD);
  const gap = Math.max(4, Math.round(size * 0.024));
  const cell = Math.floor((size - gap * (SIZE + 1)) / SIZE);
  board.style.setProperty("--gap", `${gap}px`);
  board.style.setProperty("--cell", `${cell}px`);
}

document.addEventListener("keydown", (e) => {
  if (!KEYS[e.code] || e.ctrlKey || e.metaKey || e.altKey) return;
  e.preventDefault();
  if (!e.repeat) move(KEYS[e.code]);
});

// One swipe makes one move, as soon as the finger has gone far enough.
let touch = null;
document.addEventListener("touchstart", (e) => {
  touch = e.target.closest("button") ? null : e.touches[0];
});
document.addEventListener("touchmove", (e) => {
  if (!touch) return;
  const dx = e.touches[0].clientX - touch.clientX;
  const dy = e.touches[0].clientY - touch.clientY;
  if (Math.max(Math.abs(dx), Math.abs(dy)) < SWIPE_DISTANCE) return;
  touch = null;
  if (Math.abs(dx) > Math.abs(dy)) move(dx > 0 ? "right" : "left");
  else move(dy > 0 ? "down" : "up");
});

$("restart").addEventListener("click", newGame);
$("action").addEventListener("click", () => {
  if (canMove()) $("overlay").hidden = true;
  else newGame();
});
new ResizeObserver(resize).observe($("stage"));

for (let row = 0; row < SIZE; row++)
  for (let col = 0; col < SIZE; col++) {
    const cell = document.createElement("div");
    cell.className = "cell";
    placeAt(cell, row, col);
    board.append(cell);
  }

$("hint").textContent = matchMedia("(pointer: coarse)").matches
  ? "Swipe to slide the tiles. Equal tiles join."
  : "Slide the tiles with the arrow keys or WASD. Equal tiles join.";
resize();
restoreGame();
if (!canMove()) showGameOver();
