const GAP = 8; // Keep in step with the gap in style.css
const MAX_CARD = 120;
const FLIP_BACK_DELAY = 900;
const WIN_DELAY = 700;

const $ = (id) => document.getElementById(id);
const board = $("board");

let cards = []; // { logo, el, matched }
let open = []; // The one or two unmatched cards facing up
let moves = 0;
let columns = 4;
let timer;

const pairs = () => Number($("level").value);
const bestKey = () => `memory-best-${pairs()}`;

// Storage can be blocked, for example in private browsing.
function loadBest() {
  try {
    return Number(localStorage.getItem(bestKey())) || null;
  } catch {
    return null;
  }
}

function saveBest() {
  try {
    localStorage.setItem(bestKey(), String(moves));
  } catch {
    // The best score is then not remembered.
  }
}

function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function createCard(logo, index) {
  const el = document.createElement("button");
  el.type = "button";
  el.className = "card";
  el.innerHTML = `
    <span class="side back" aria-hidden="true">?</span>
    <span class="side front" aria-hidden="true">
      <svg viewBox="${logo.viewBox}" fill="${logo.color}"><path d="${logo.path}" /></svg>
      <span>${logo.name}</span>
    </span>`;
  const card = { logo, el, matched: false };
  el.addEventListener("click", () => flip(card));
  setFace(card, index, false);
  return card;
}

function setFace(card, index, isOpen) {
  card.el.classList.toggle("open", isOpen);
  card.el.setAttribute(
    "aria-label",
    `Card ${index + 1}, ${isOpen ? card.logo.name : "face down"}`
  );
}

function start() {
  clearTimeout(timer);
  open = [];
  moves = 0;
  const logos = shuffle(LOGOS).slice(0, pairs());
  cards = shuffle([...logos, ...logos]).map(createCard);
  board.replaceChildren(...cards.map((card) => card.el));
  $("overlay").hidden = true;
  $("status").textContent = "";
  showScore();
  resize();
}

function showScore() {
  $("moves").textContent = moves;
  $("best").textContent = loadBest() ?? "–";
}

function closeOpenCards() {
  clearTimeout(timer);
  open.forEach((card) => setFace(card, cards.indexOf(card), false));
  open = [];
}

function flip(card) {
  if (card.matched) return;
  // Two different cards are showing: a third tap turns them back at once.
  if (open.length === 2) closeOpenCards();
  if (open.includes(card)) return;

  setFace(card, cards.indexOf(card), true);
  open.push(card);
  $("status").textContent = card.logo.name;
  if (open.length < 2) return;

  moves++;
  showScore();
  if (open[0].logo !== open[1].logo) {
    timer = setTimeout(closeOpenCards, FLIP_BACK_DELAY);
    return;
  }

  open.forEach((c) => {
    c.matched = true;
    c.el.classList.add("matched");
  });
  open = [];
  $("status").textContent = `${card.logo.name} matched`;
  if (cards.every((c) => c.matched)) timer = setTimeout(win, WIN_DELAY);
}

function win() {
  const best = loadBest();
  const isBest = best === null || moves < best;
  if (isBest) saveBest();
  showScore();
  $("result").textContent = isBest
    ? `New best: ${moves} moves`
    : `${moves} moves • Best ${best}`;
  $("status").textContent = `You matched them all. ${$("result").textContent}`;
  $("overlay").hidden = false;
  $("again").focus();
}

// Pick the number of columns that gives the biggest cards.
function resize() {
  const { clientWidth, clientHeight } = $("stage");
  let size = 0;
  for (let cols = 2; cols <= cards.length / 2; cols++) {
    if (cards.length % cols) continue;
    const rows = cards.length / cols;
    const fit = Math.min(
      (clientWidth - GAP * (cols - 1)) / cols,
      (clientHeight - GAP * (rows - 1)) / rows
    );
    if (fit > size) {
      size = fit;
      columns = cols;
    }
  }
  size = Math.floor(Math.min(size, MAX_CARD));
  board.style.gridTemplateColumns = `repeat(${columns}, ${size}px)`;
  board.style.gridAutoRows = `${size}px`;
}

// Arrow keys move between cards; Enter or Space turns one over.
document.addEventListener("keydown", (e) => {
  const moveBy = {
    ArrowLeft: -1,
    ArrowRight: 1,
    ArrowUp: -columns,
    ArrowDown: columns,
  }[e.code];
  if (!moveBy || e.target === $("level") || !$("overlay").hidden) return;
  e.preventDefault();
  const current = cards.findIndex((c) => c.el === document.activeElement);
  const next = current === -1 ? 0 : current + moveBy;
  cards[next]?.el.focus();
});

$("level").addEventListener("change", start);
$("restart").addEventListener("click", start);
$("again").addEventListener("click", start);
new ResizeObserver(resize).observe($("stage"));
start();
