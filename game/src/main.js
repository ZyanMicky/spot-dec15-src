// main.js — Glasshouse Pairs game flow: hunt, score, hints, zoom, timer.

import { SCENES, DIFFICULTIES } from './scenes.js';
import { paintScene, drawFoundRing, drawHintRing, drawReticle, drawMissMark, PANEL_W, PANEL_H } from './paint.js';
import { playFound, playMiss, playHint, playWin, playTick, setMuted, isMuted } from './audio.js';

const $ = (id) => document.getElementById(id);
const panels = [
  { canvas: $('panelLeft'), lens: $('lensLeft'), wrap: $('wrapLeft'), side: 'A' },
  { canvas: $('panelRight'), lens: $('lensRight'), wrap: $('wrapRight'), side: 'B' },
];
for (const p of panels) {
  p.ctx = p.canvas.getContext('2d');
  p.base = document.createElement('canvas');
  p.base.width = PANEL_W; p.base.height = PANEL_H;
}

const state = {
  sceneIndex: 0,
  difficulty: 'classic',
  found: new Set(),
  score: 0,
  streak: 0,
  bestStreak: 0,
  misses: 0,
  hintsLeft: 3,
  hintsUsed: 0,
  secondsLeft: 300,
  running: true,
  paused: false,
  finished: false,
  zoom: false,
  hintIndex: -1,
  hintUntil: 0,
  missMarks: [],
  reticle: { panel: 0, x: PANEL_W / 2, y: PANEL_H / 2, visible: false },
  stars: new Array(SCENES.length).fill(0),
  bestScore: 0,
  lastTickSecond: -1,
};

function scene() { return SCENES[state.sceneIndex]; }

function formatTime(total) {
  const s = Math.max(0, Math.ceil(total));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function setMessage(text) { $('message').textContent = text; }

function refreshHud() {
  $('hudScene').textContent = `${state.sceneIndex + 1} / ${SCENES.length}`;
  $('hudFound').textContent = `${state.found.size} / 7`;
  $('hudLeft').textContent = String(7 - state.found.size);
  $('hudTime').textContent = formatTime(state.secondsLeft);
  $('hudTime').parentElement.classList.toggle('danger', state.secondsLeft <= 30 && !state.finished);
  $('hudScore').textContent = String(state.score);
  $('hudStreak').textContent = `×${state.streak}`;
  $('hudHints').textContent = String(state.hintsLeft);
  $('sceneName').textContent = scene().name;
  $('sceneHint').textContent = `${scene().blurb} Click a difference in either glasshouse.`;
  $('progressFill').style.width = `${(state.found.size / 7) * 100}%`;
  const pips = $('foundPips');
  pips.innerHTML = '';
  for (let i = 0; i < 7; i++) {
    const pip = document.createElement('span');
    pip.className = 'pip' + (i < state.found.size ? ' on' : '');
    pip.textContent = '✓';
    pips.appendChild(pip);
  }
  $('btnHint').disabled = state.hintsLeft <= 0 || state.finished || state.paused;
  $('bestLine').textContent = `Best score this visit: ${state.bestScore}`;
}

function paintBases() {
  for (const p of panels) paintScene(p.base.getContext('2d'), scene(), p.side);
}

function loadScene(index, keepScore = false) {
  state.sceneIndex = ((index % SCENES.length) + SCENES.length) % SCENES.length;
  const diff = DIFFICULTIES[state.difficulty];
  state.found = new Set();
  state.streak = 0;
  state.misses = 0;
  state.hintsLeft = diff.hints;
  state.hintsUsed = 0;
  state.secondsLeft = diff.seconds;
  state.paused = false;
  state.finished = false;
  state.hintIndex = -1;
  state.missMarks = [];
  if (!keepScore) state.score = 0;
  $('overlay').hidden = true;
  $('mapOverlay').hidden = true;
  $('btnPause').textContent = '❚❚ Pause (P)';
  paintBases();
  refreshHud();
  setMessage(`Find all 7 differences in the ${scene().name} before the glasshouse bell.`);
}

function starsForRun() {
  let stars = 3;
  if (state.misses >= 3 || state.hintsUsed >= 2) stars = 2;
  if (state.misses >= 7 || state.hintsUsed >= 3) stars = 1;
  return stars;
}

function finishScene(won) {
  state.finished = true;
  state.running = false;
  const timeBonus = won ? Math.round(state.secondsLeft) * 2 : 0;
  if (won) state.score += timeBonus;
  state.bestScore = Math.max(state.bestScore, state.score);
  const stars = won ? starsForRun() : 0;
  if (won) state.stars[state.sceneIndex] = Math.max(state.stars[state.sceneIndex], stars);
  $('overlayKicker').textContent = won ? 'Diorama complete' : 'The glasshouse bell rang';
  $('overlayTitle').textContent = won
    ? `All 7 differences found in the ${scene().name}`
    : `${7 - state.found.size} difference${7 - state.found.size === 1 ? '' : 's'} still hiding`;
  $('overlayStars').innerHTML = [1, 2, 3]
    .map((i) => `<span class="${i <= stars ? '' : 'dim'}">★</span>`).join('');
  $('overlayText').textContent = won
    ? `Score ${state.score} (time bonus +${timeBonus}) · best streak ×${state.bestStreak} · ` +
      `${state.misses} wrong click${state.misses === 1 ? '' : 's'} · ${state.hintsUsed} hint${state.hintsUsed === 1 ? '' : 's'} used. ` +
      (state.sceneIndex === SCENES.length - 1
        ? 'That was the last glasshouse — replay any diorama from the map to chase three stars everywhere.'
        : 'The next glasshouse is already planted and waiting.')
    : `You found ${state.found.size} of 7. The unfound differences are ringed in gold — study them, then replay.`;
  $('btnNext').textContent = state.sceneIndex === SCENES.length - 1 ? 'Back to Orchid House →' : 'Next diorama →';
  $('overlay').hidden = false;
  refreshHud();
  if (won) playWin();
}

function markAt(panelIndex, x, y) {
  if (state.paused || state.finished) return 'ignored';
  const diffs = scene().diffs;
  let hit = -1;
  let bestDist = Infinity;
  diffs.forEach((d, i) => {
    const dist = Math.hypot(d.x - x, d.y - y);
    if (dist <= d.r && dist < bestDist) { hit = i; bestDist = dist; }
  });
  if (hit >= 0 && !state.found.has(hit)) {
    state.found.add(hit);
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const gained = 100 + (state.streak - 1) * 25;
    state.score += gained;
    if (state.hintIndex === hit) state.hintIndex = -1;
    playFound(state.streak);
    setMessage(`Found: ${diffs[hit].label}. +${gained} points · ${7 - state.found.size} to go.`);
    refreshHud();
    if (state.found.size === 7) finishScene(true);
    return 'found';
  }
  if (hit >= 0) {
    setMessage('That difference is already ringed — hunt for the others.');
    return 'already';
  }
  state.misses += 1;
  state.streak = 0;
  const penalty = DIFFICULTIES[state.difficulty].missPenalty;
  state.secondsLeft = Math.max(0, state.secondsLeft - penalty);
  state.score = Math.max(0, state.score - 50);
  state.missMarks.push({ panel: panelIndex, x, y, born: performance.now() });
  const wrap = panels[panelIndex].wrap;
  wrap.classList.remove('shake');
  void wrap.offsetWidth;
  wrap.classList.add('shake');
  playMiss();
  setMessage(penalty
    ? `No difference there — the bell tolls: −${penalty}s and −50 points.`
    : 'No difference there — relaxed mode forgives the click.');
  refreshHud();
  if (state.secondsLeft <= 0) finishScene(false);
  return 'miss';
}

function useHint() {
  if (state.paused || state.finished || state.hintsLeft <= 0) return false;
  const remaining = scene().diffs.map((d, i) => i).filter((i) => !state.found.has(i));
  if (!remaining.length) return false;
  state.hintIndex = remaining[Math.floor(Math.random() * remaining.length)];
  state.hintUntil = performance.now() + 2600;
  state.hintsLeft -= 1;
  state.hintsUsed += 1;
  state.score = Math.max(0, state.score - 75);
  playHint();
  setMessage('A gold ring pulses around one hiding difference (−75 points).');
  refreshHud();
  return true;
}

function togglePause(force) {
  if (state.finished) return;
  state.paused = force !== undefined ? force : !state.paused;
  $('btnPause').textContent = state.paused ? '▶ Resume (P)' : '❚❚ Pause (P)';
  if (state.paused) {
    $('overlayKicker').textContent = 'Paused';
    $('overlayTitle').textContent = 'The glasshouses hold their breath';
    $('overlayStars').innerHTML = '<span class="dim">❀ ❀ ❀</span>';
    $('overlayText').textContent = `${state.found.size} of 7 found in the ${scene().name}, ${formatTime(state.secondsLeft)} left on the bell.`;
    $('btnNext').textContent = '▶ Resume the hunt';
    $('overlay').hidden = false;
  } else {
    $('overlay').hidden = true;
  }
  refreshHud();
}

function buildMap() {
  const grid = $('mapGrid');
  grid.innerHTML = '';
  const tileColours = ['#c94f6d', '#2e6b4f', '#c97b2e', '#2e7a8b', '#7a8b3d', '#e08a2e', '#4a5a7a', '#d96b4a'];
  SCENES.forEach((s, i) => {
    const tile = document.createElement('button');
    tile.type = 'button';
    tile.className = 'mapTile' + (i === state.sceneIndex ? ' current' : '');
    tile.style.background = `linear-gradient(160deg, ${tileColours[i]}, ${tileColours[i]}bb 55%, #17352a)`;
    const stars = '★★★'.slice(0, state.stars[i]) + '☆☆☆'.slice(0, 3 - state.stars[i]);
    tile.innerHTML = `<b>${i + 1}. ${s.name}</b><span>7 differences</span><span class="tileStars">${stars}</span>`;
    tile.addEventListener('click', () => loadScene(i, true));
    grid.appendChild(tile);
  });
}

function panelPoint(panel, event) {
  const rect = panel.canvas.getBoundingClientRect();
  return {
    x: (event.clientX - rect.left) * (PANEL_W / rect.width),
    y: (event.clientY - rect.top) * (PANEL_H / rect.height),
    cssX: event.clientX - rect.left,
    cssY: event.clientY - rect.top,
    rect,
  };
}

panels.forEach((panel, index) => {
  panel.canvas.addEventListener('click', (event) => {
    const pt = panelPoint(panel, event);
    state.reticle = { panel: index, x: pt.x, y: pt.y, visible: false };
    markAt(index, pt.x, pt.y);
  });
  panel.canvas.addEventListener('mousemove', (event) => {
    if (!state.zoom || state.paused) { panel.lens.hidden = true; return; }
    const pt = panelPoint(panel, event);
    const lens = panel.lens;
    lens.hidden = false;
    lens.style.left = `${pt.cssX - 85}px`;
    lens.style.top = `${pt.cssY - 85}px`;
    const lctx = lens.getContext('2d');
    const zoom = 2.3;
    const view = 170 / zoom;
    lctx.clearRect(0, 0, 170, 170);
    lctx.drawImage(panel.base, pt.x - view / 2, pt.y - view / 2, view, view, 0, 0, 170, 170);
    // ring found differences inside the lens too
    lctx.strokeStyle = '#c94f6d'; lctx.lineWidth = 3; lctx.setLineDash([7, 5]);
    for (const i of state.found) {
      const d = scene().diffs[i];
      const lx = 85 + (d.x - pt.x) * zoom;
      const ly = 85 + (d.y - pt.y) * zoom;
      lctx.beginPath(); lctx.arc(lx, ly, d.r * zoom * 0.8, 0, Math.PI * 2); lctx.stroke();
    }
    lctx.setLineDash([]);
    lctx.strokeStyle = 'rgba(201,154,60,.9)'; lctx.lineWidth = 2;
    lctx.beginPath();
    lctx.moveTo(85 - 12, 85); lctx.lineTo(85 + 12, 85);
    lctx.moveTo(85, 85 - 12); lctx.lineTo(85, 85 + 12);
    lctx.stroke();
  });
  panel.canvas.addEventListener('mouseleave', () => { panel.lens.hidden = true; });
  panel.canvas.addEventListener('focus', () => {
    state.reticle.panel = index;
    state.reticle.visible = true;
  });
});

function toggleZoom(force) {
  state.zoom = force !== undefined ? force : !state.zoom;
  $('btnZoom').setAttribute('aria-pressed', String(state.zoom));
  if (!state.zoom) panels.forEach((p) => { p.lens.hidden = true; });
  setMessage(state.zoom
    ? 'Zoom lens on — glide over either glasshouse to inspect the planting at 2.3×.'
    : 'Zoom lens put away.');
}

$('btnHint').addEventListener('click', useHint);
$('btnZoom').addEventListener('click', () => toggleZoom());
$('btnPause').addEventListener('click', () => togglePause());
$('btnRestart').addEventListener('click', () => loadScene(state.sceneIndex, true));
$('btnMap').addEventListener('click', () => { buildMap(); $('mapOverlay').hidden = false; });
$('btnCloseMap').addEventListener('click', () => { $('mapOverlay').hidden = true; });
$('btnOverlayMap').addEventListener('click', () => {
  $('overlay').hidden = true; buildMap(); $('mapOverlay').hidden = false;
});
$('btnReplay').addEventListener('click', () => loadScene(state.sceneIndex, true));
$('btnNext').addEventListener('click', () => {
  if (state.paused) togglePause(false);
  else loadScene(state.sceneIndex + 1, true);
});
$('btnSound').addEventListener('click', () => {
  setMuted(!isMuted());
  $('btnSound').setAttribute('aria-pressed', String(!isMuted()));
  $('btnSound').textContent = isMuted() ? '♪ Muted (M)' : '♪ Sound (M)';
});
$('difficulty').addEventListener('change', (event) => {
  state.difficulty = event.target.value;
  loadScene(state.sceneIndex, true);
  setMessage(`${DIFFICULTIES[state.difficulty].label} mode: ${formatTime(DIFFICULTIES[state.difficulty].seconds)} on the bell, ${DIFFICULTIES[state.difficulty].hints} hints.`);
});

document.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  if (key === 'h') useHint();
  else if (key === 'z') toggleZoom();
  else if (key === 'p' || key === 'escape') togglePause();
  else if (key === 'm') $('btnSound').click();
  else if (key === 'n' && state.finished) loadScene(state.sceneIndex + 1, true);
  else if (['arrowleft', 'arrowright', 'arrowup', 'arrowdown'].includes(key)) {
    event.preventDefault();
    const step = event.shiftKey ? 26 : 12;
    state.reticle.visible = true;
    if (key === 'arrowleft') state.reticle.x -= step;
    if (key === 'arrowright') state.reticle.x += step;
    if (key === 'arrowup') state.reticle.y -= step;
    if (key === 'arrowdown') state.reticle.y += step;
    if (state.reticle.x < 0 && state.reticle.panel === 1) { state.reticle.panel = 0; state.reticle.x = PANEL_W - 8; }
    if (state.reticle.x > PANEL_W && state.reticle.panel === 0) { state.reticle.panel = 1; state.reticle.x = 8; }
    state.reticle.x = Math.max(4, Math.min(PANEL_W - 4, state.reticle.x));
    state.reticle.y = Math.max(4, Math.min(PANEL_H - 4, state.reticle.y));
  } else if (key === 'enter' && state.reticle.visible) {
    markAt(state.reticle.panel, state.reticle.x, state.reticle.y);
  } else if (key === 'tab') {
    state.reticle.panel = state.reticle.panel === 0 ? 1 : 0;
  }
});

// --- screenshot staging: ?shot=cover|play|hint|win poses a real game state
function stageShot(name) {
  if (name === 'cover') {
    loadScene(0, true);
    state.score = 375; state.streak = 3; state.bestStreak = 3; state.secondsLeft = 247;
    [0, 2, 5].forEach((i) => state.found.add(i));
    setMessage('Found: the robin turned blue. +150 points · 4 to go.');
  } else if (name === 'play') {
    loadScene(3, true);
    state.score = 225; state.streak = 2; state.bestStreak = 2; state.secondsLeft = 198;
    [0, 1].forEach((i) => state.found.add(i));
    toggleZoom(true);
    // park the lens over the pond frog so the shot shows it working
    const panel = panels[1];
    const d = scene().diffs[0];
    const rect = panel.canvas.getBoundingClientRect();
    const cssX = d.x * (rect.width / PANEL_W);
    const cssY = d.y * (rect.height / PANEL_H);
    panel.lens.hidden = false;
    panel.lens.style.left = `${cssX - 85}px`;
    panel.lens.style.top = `${cssY - 85}px`;
    const lctx = panel.lens.getContext('2d');
    const view = 170 / 2.3;
    lctx.drawImage(panel.base, d.x - view / 2, d.y - view / 2, view, view, 0, 0, 170, 170);
    setMessage('Zoom lens on — glide over either glasshouse to inspect the planting at 2.3×.');
  } else if (name === 'hint') {
    loadScene(5, true);
    state.score = 300; state.streak = 2; state.bestStreak = 3; state.secondsLeft = 164;
    state.hintsLeft = 2; state.hintsUsed = 1;
    [0, 2, 4].forEach((i) => state.found.add(i));
    state.hintIndex = 1;
    state.hintUntil = performance.now() + 60000;
    setMessage('A gold ring pulses around one hiding difference (−75 points).');
  } else if (name === 'win') {
    loadScene(7, true);
    state.score = 1150; state.streak = 7; state.bestStreak = 7; state.secondsLeft = 121;
    scene().diffs.forEach((d, i) => state.found.add(i));
    finishScene(true);
  }
  refreshHud();
}

const params = new URLSearchParams(location.search);
const startScene = Number(params.get('scene') || 0);
loadScene(Number.isInteger(startScene) ? startScene : 0, true);
if (params.get('shot')) stageShot(params.get('shot'));

let lastFrame = performance.now();
function frame(now) {
  const dt = Math.min(0.1, (now - lastFrame) / 1000);
  lastFrame = now;
  if (!state.paused && !state.finished && !params.get('shot')) {
    state.secondsLeft -= dt;
    const whole = Math.ceil(state.secondsLeft);
    if (whole !== state.lastTickSecond) {
      state.lastTickSecond = whole;
      if (whole <= 10 && whole > 0) playTick();
      refreshHud();
    }
    if (state.secondsLeft <= 0) {
      state.secondsLeft = 0;
      finishScene(false);
    }
  }
  const t = now / 1000;
  panels.forEach((panel, index) => {
    const ctx = panel.ctx;
    ctx.drawImage(panel.base, 0, 0);
    if (state.paused) {
      ctx.fillStyle = 'rgba(23,53,42,.55)';
      ctx.fillRect(0, 0, PANEL_W, PANEL_H);
      ctx.fillStyle = '#fdf6e0';
      ctx.font = 'bold 30px Georgia, serif';
      ctx.textAlign = 'center';
      ctx.fillText('❚❚ Paused', PANEL_W / 2, PANEL_H / 2);
    } else {
      for (const i of state.found) {
        const d = scene().diffs[i];
        drawFoundRing(ctx, d.x, d.y, d.r * 0.82, t);
      }
      if (state.finished && state.found.size < 7) {
        scene().diffs.forEach((d, i) => {
          if (!state.found.has(i)) drawHintRing(ctx, d.x, d.y, t);
        });
      } else if (state.hintIndex >= 0 && now < state.hintUntil) {
        const d = scene().diffs[state.hintIndex];
        drawHintRing(ctx, d.x, d.y, t);
      }
      state.missMarks = state.missMarks.filter((m) => now - m.born < 650);
      for (const m of state.missMarks) {
        if (m.panel === index) drawMissMark(ctx, m.x, m.y, (now - m.born) / 650);
      }
      if (state.reticle.visible && state.reticle.panel === index) {
        drawReticle(ctx, state.reticle.x, state.reticle.y);
      }
    }
  });
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// hooks for local playtesting
window.__glasshouse = { state, markAt, loadScene, useHint, togglePause, toggleZoom, scene, SCENES };
