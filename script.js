const PIECES = 8;
let totalSeconds = 300;
let remaining = 300;
let running = false;
let interval = null;

const grid = document.getElementById('chocoGrid');
const display = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const doneMsg = document.getElementById('doneMsg');

// cria os 8 pedaços de chocolate
for (let i = 0; i < PIECES; i++) {
  const p = document.createElement('div');
  p.className = 'piece';
  p.id = 'p' + i;
  if (i === PIECES - 1) {
    const cur = document.createElement('div');
    cur.className = 'cursor-piece';
    p.appendChild(cur);
  }
  grid.appendChild(p);
}

// formata segundos em MM:SS
function fmt(s) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return String(m).padStart(2, '0') + ':' + String(sec).padStart(2, '0');
}

// atualiza quais pedaços estão "comidos"
function updateBar() {
  const eaten = Math.round((1 - remaining / totalSeconds) * PIECES);
  for (let i = 0; i < PIECES; i++) {
    const p = document.getElementById('p' + i);
    if (i < eaten) p.classList.add('eaten');
    else p.classList.remove('eaten');
  }
}

function toggleTimer() {
  if (remaining === 0) return;
  if (!running) {
    running = true;
    startBtn.textContent = 'running';
    interval = setInterval(() => {
      remaining--;
      display.textContent = fmt(remaining);
      updateBar();
      if (remaining === 0) {
        clearInterval(interval);
        running = false;
        startBtn.textContent = 'start';
        doneMsg.textContent = 'done! eat chocolate!';
      }
    }, 1000);
  }
}

function pauseTimer() {
  if (!running) return;
  clearInterval(interval);
  running = false;
  startBtn.textContent = 'start';
}

function resetTimer() {
  clearInterval(interval);
  running = false;
  remaining = totalSeconds;
  display.textContent = fmt(remaining);
  startBtn.textContent = 'start';
  doneMsg.textContent = '';
  updateBar();
}

function setTime(secs) {
  clearInterval(interval);
  running = false;
  totalSeconds = secs;
  remaining = secs;
  display.textContent = fmt(remaining);
  startBtn.textContent = 'start';
  doneMsg.textContent = '';
  updateBar();
  document.getElementById('selMenu').classList.remove('open');
}

function toggleMenu() {
  document.getElementById('selMenu').classList.toggle('open');
}

display.textContent = fmt(remaining);
updateBar();