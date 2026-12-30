const CELLS = 17;
const START_DELAY = 150; // ms between steps
const MIN_DELAY = 70;
const FASTER_PER_FOOD = 3;
const SWIPE_DISTANCE = 24;
const BEST_KEY = "snake-best";

const DIRECTIONS = {
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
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

const $ = (id) => document.getElementById(id);
const canvas = $("canvas");
const ctx = canvas.getContext("2d");

let state = "ready"; // ready | playing | paused | over
let snake, food, direction, turns, score, timer;
let best = loadBest();

// Storage can be blocked, for example in private browsing.
function loadBest() {
  try {
    return Number(localStorage.getItem(BEST_KEY)) || 0;
  } catch {
    return 0;
  }
}

function saveBest() {
  try {
    localStorage.setItem(BEST_KEY, String(best));
  } catch {
    // The best score then lasts until the page closes.
  }
}

const isSame = (a, b) => a.x === b.x && a.y === b.y;

function placeFood() {
  const free = [];
  for (let y = 0; y < CELLS; y++)
    for (let x = 0; x < CELLS; x++)
      if (!snake.some((part) => isSame(part, { x, y }))) free.push({ x, y });
  return free[Math.floor(Math.random() * free.length)];
}

function reset() {
  const middle = Math.floor(CELLS / 2);
  snake = [0, 1, 2].map((i) => ({ x: middle - i, y: middle }));
  direction = DIRECTIONS.right;
  turns = [];
  score = 0;
  food = placeFood();
}

function step() {
  direction = turns.shift() ?? direction;
  const head = { x: snake[0].x + direction.x, y: snake[0].y + direction.y };
  const ate = isSame(head, food);
  // The tail moves away this step, unless the snake is growing.
  const body = ate ? snake : snake.slice(0, -1);
  const hitWall =
    head.x < 0 || head.y < 0 || head.x >= CELLS || head.y >= CELLS;
  if (hitWall || body.some((part) => isSame(part, head))) return endGame(false);

  snake = [head, ...body];
  if (ate) {
    score++;
    food = placeFood();
    if (!food) return endGame(true);
  }
  render();
  schedule();
}

function schedule() {
  clearTimeout(timer);
  timer = setTimeout(
    step,
    Math.max(MIN_DELAY, START_DELAY - score * FASTER_PER_FOOD)
  );
}

function play() {
  if (state !== "paused") reset();
  state = "playing";
  document.activeElement?.blur();
  render();
  schedule();
}

function pause() {
  if (state !== "playing") return;
  clearTimeout(timer);
  state = "paused";
  showOverlay("Paused", `Score ${score}`, "Resume");
  render();
}

function endGame(won) {
  clearTimeout(timer);
  state = "over";
  const isBest = score > best;
  if (isBest) {
    best = score;
    saveBest();
  }
  showOverlay(
    won ? "You win!" : "Game over",
    isBest ? `New best score: ${score}` : `Score ${score} • Best ${best}`,
    "Play again"
  );
  render();
}

function showOverlay(title, message, button) {
  $("title").textContent = title;
  $("message").textContent = message;
  $("play").textContent = button;
  $("status").textContent = `${title}. ${message}`;
}

function turn(name) {
  const next = DIRECTIONS[name];
  if (state === "ready") {
    play();
  } else if (state !== "playing") {
    return;
  }
  // Two quick turns are remembered, so a fast U-turn works.
  const last = turns.at(-1) ?? direction;
  const isSameAxis = (last.x === 0) === (next.x === 0);
  if (!isSameAxis && turns.length < 2) turns.push(next);
}

function resize() {
  const { clientWidth, clientHeight } = $("stage");
  const cell = Math.max(
    8,
    Math.floor(Math.min(clientWidth, clientHeight) / CELLS)
  );
  const size = cell * CELLS;
  const ratio = window.devicePixelRatio || 1;
  canvas.style.width = canvas.style.height = `${size}px`;
  canvas.width = canvas.height = Math.round(size * ratio);
  render();
}

function drawPart({ x, y }, color, gap, radius) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x + gap, y + gap, 1 - gap * 2, 1 - gap * 2, radius);
  ctx.fill();
}

function render() {
  const scale = canvas.width / CELLS;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  for (let y = 0; y < CELLS; y++)
    for (let x = 0; x < CELLS; x++) {
      ctx.fillStyle = (x + y) % 2 ? "#17301f" : "#1a3624";
      ctx.fillRect(x, y, 1, 1);
    }

  if (food) drawPart(food, "#f87171", 0.14, 0.4);
  snake.forEach((part, i) =>
    drawPart(part, i === 0 ? "#bbf7d0" : "#4ade80", 0.05, i === 0 ? 0.35 : 0.25)
  );

  // Eyes sit towards the front of the head, on either side.
  ctx.fillStyle = "#052e16";
  const facing = turns[0] ?? direction;
  for (const side of [-0.2, 0.2]) {
    ctx.beginPath();
    ctx.arc(
      snake[0].x + 0.5 + facing.x * 0.15 + facing.y * side,
      snake[0].y + 0.5 + facing.y * 0.15 + facing.x * side,
      0.08,
      0,
      Math.PI * 2
    );
    ctx.fill();
  }

  $("score").textContent = score;
  $("best").textContent = best;
  $("overlay").hidden = state === "playing";
  $("pause").disabled = state !== "playing";
}

document.addEventListener("keydown", (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;
  if (KEYS[e.code]) {
    e.preventDefault();
    if (!e.repeat) turn(KEYS[e.code]);
  } else if ((e.code === "Space" || e.code === "Enter") && !e.repeat) {
    e.preventDefault();
    if (state !== "playing") play();
    else if (e.code === "Space") pause();
  }
});

// Turn as soon as the finger has moved far enough, without waiting for it to
// lift. One swipe can make several turns.
let touch = null;
document.addEventListener("touchstart", (e) => {
  touch = e.target.closest("button") ? null : e.touches[0];
});
document.addEventListener("touchmove", (e) => {
  if (!touch) return;
  const now = e.touches[0];
  const dx = now.clientX - touch.clientX;
  const dy = now.clientY - touch.clientY;
  if (Math.max(Math.abs(dx), Math.abs(dy)) < SWIPE_DISTANCE) return;
  touch = now;
  if (Math.abs(dx) > Math.abs(dy)) turn(dx > 0 ? "right" : "left");
  else turn(dy > 0 ? "down" : "up");
});

$("play").addEventListener("click", play);
$("pause").addEventListener("click", pause);
window.addEventListener("blur", pause);
document.addEventListener("visibilitychange", () => {
  if (document.hidden) pause();
});
new ResizeObserver(resize).observe($("stage"));

const isTouch = matchMedia("(pointer: coarse)").matches;
showOverlay(
  "Snake",
  isTouch
    ? "Swipe to steer. Eat the red food and don't hit the walls or yourself."
    : "Steer with the arrow keys or WASD. Press Space to pause.",
  "Play"
);
reset();
resize();
