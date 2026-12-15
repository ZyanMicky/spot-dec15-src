// paint.js — every diorama is drawn with canvas paths; no image assets.
// The same seeded planting is painted into both panels, then each of the
// seven differences is drawn with its Glasshouse A or B variant on top.

export const PANEL_W = 560;
export const PANEL_H = 420;

export function seededRandom(seed) {
  let s = (seed * 2654435761) >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

function circle(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill; ctx.fill();
}

function ellipse(ctx, x, y, rx, ry, rot, fill) {
  ctx.beginPath(); ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  ctx.fillStyle = fill; ctx.fill();
}

function leafShape(ctx, x, y, len, angle, fill) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(angle);
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(len * 0.5, -len * 0.34, len, 0);
  ctx.quadraticCurveTo(len * 0.5, len * 0.34, 0, 0);
  ctx.fillStyle = fill; ctx.fill();
  ctx.strokeStyle = 'rgba(20,60,35,.45)'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(2, 0); ctx.lineTo(len - 3, 0); ctx.stroke();
  ctx.restore();
}

export function drawFlowerHead(ctx, x, y, r, petal, centre) {
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    ellipse(ctx, x + Math.cos(a) * r * 0.72, y + Math.sin(a) * r * 0.72, r * 0.62, r * 0.4, a, petal);
  }
  circle(ctx, x, y, r * 0.42, centre);
  circle(ctx, x - r * 0.13, y - r * 0.13, r * 0.13, 'rgba(255,255,255,.75)');
}

function drawPot(ctx, x, y, w, h, colour) {
  ctx.beginPath();
  ctx.moveTo(x - w / 2, y); ctx.lineTo(x + w / 2, y);
  ctx.lineTo(x + w * 0.36, y + h); ctx.lineTo(x - w * 0.36, y + h);
  ctx.closePath(); ctx.fillStyle = colour; ctx.fill();
  ctx.fillStyle = 'rgba(0,0,0,.18)';
  ctx.fillRect(x - w / 2, y, w, h * 0.2);
  ctx.fillStyle = 'rgba(255,255,255,.28)';
  ctx.fillRect(x - w * 0.34, y + h * 0.24, w * 0.13, h * 0.62);
}

function drawPlantInPot(ctx, x, y, scale, potColour, bloom, rnd) {
  drawPot(ctx, x, y, 34 * scale, 30 * scale, potColour);
  for (let i = 0; i < 6; i++) {
    const a = -Math.PI / 2 + (i - 2.5) * 0.38;
    leafShape(ctx, x, y - 2, (30 + rnd() * 14) * scale, a, i % 2 ? '#3d8b57' : '#2e6b4f');
  }
  drawFlowerHead(ctx, x, y - 34 * scale, 11 * scale, bloom, '#f6c453');
  drawFlowerHead(ctx, x - 17 * scale, y - 22 * scale, 8 * scale, bloom, '#fff3d6');
  drawFlowerHead(ctx, x + 17 * scale, y - 24 * scale, 8 * scale, bloom, '#f6c453');
}

function drawButterfly(ctx, x, y, colour) {
  ellipse(ctx, x - 11, y - 7, 13, 8, -0.6, colour);
  ellipse(ctx, x + 11, y - 7, 13, 8, 0.6, colour);
  ellipse(ctx, x - 9, y + 7, 10, 7, 0.5, colour);
  ellipse(ctx, x + 9, y + 7, 10, 7, -0.5, colour);
  circle(ctx, x - 12, y - 8, 3, 'rgba(255,255,255,.8)');
  circle(ctx, x + 12, y - 8, 3, 'rgba(255,255,255,.8)');
  ellipse(ctx, x, y, 3.4, 13, 0, '#33241d');
  ctx.strokeStyle = '#33241d'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.moveTo(x, y - 11); ctx.quadraticCurveTo(x - 9, y - 22, x - 14, y - 20); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x, y - 11); ctx.quadraticCurveTo(x + 9, y - 22, x + 14, y - 20); ctx.stroke();
}

function drawBird(ctx, x, y, colour, flip) {
  ctx.save(); ctx.translate(x, y); ctx.scale(flip ? -1 : 1, 1);
  ellipse(ctx, 0, 0, 17, 12, -0.25, colour);
  circle(ctx, 14, -10, 9, colour);
  ellipse(ctx, -3, -2, 11, 6.5, -0.5, 'rgba(0,0,0,.22)');
  ctx.beginPath(); ctx.moveTo(-14, -2); ctx.lineTo(-30, -12); ctx.lineTo(-27, 3); ctx.lineTo(-13, 5);
  ctx.closePath(); ctx.fillStyle = colour; ctx.fill();
  ctx.beginPath(); ctx.moveTo(22, -11); ctx.lineTo(33, -7); ctx.lineTo(22, -4);
  ctx.closePath(); ctx.fillStyle = '#e8a33d'; ctx.fill();
  circle(ctx, 17, -12, 2.2, '#1c1c1c');
  circle(ctx, 18, -13, 0.8, '#fff');
  ctx.strokeStyle = '#6b4a2a'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-2, 11); ctx.lineTo(-2, 19); ctx.moveTo(6, 11); ctx.lineTo(6, 19); ctx.stroke();
  ctx.restore();
}

function drawLamp(ctx, x, y, lit) {
  ctx.strokeStyle = '#4a3826'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(x, y - 46); ctx.lineTo(x, y - 18); ctx.stroke();
  if (lit) {
    const glow = ctx.createRadialGradient(x, y, 4, x, y, 52);
    glow.addColorStop(0, 'rgba(255,214,110,.85)');
    glow.addColorStop(1, 'rgba(255,214,110,0)');
    circle(ctx, x, y, 52, glow);
  }
  ctx.beginPath();
  ctx.moveTo(x - 15, y - 18); ctx.lineTo(x + 15, y - 18); ctx.lineTo(x + 10, y + 18); ctx.lineTo(x - 10, y + 18);
  ctx.closePath();
  ctx.fillStyle = lit ? '#ffd66e' : '#9db8b4'; ctx.fill();
  ctx.strokeStyle = '#4a3826'; ctx.lineWidth = 2.6; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - 18, y - 18); ctx.lineTo(x, y - 30); ctx.lineTo(x + 18, y - 18);
  ctx.closePath(); ctx.fillStyle = '#6e5136'; ctx.fill();
  if (lit) circle(ctx, x, y, 6, '#fff6cf');
}

function drawSign(ctx, x, y, text, board) {
  ctx.fillStyle = '#6e5136'; ctx.fillRect(x - 3, y + 10, 6, 30);
  ctx.beginPath(); ctx.roundRect(x - 38, y - 17, 76, 30, 6);
  ctx.fillStyle = board; ctx.fill();
  ctx.strokeStyle = '#4a3826'; ctx.lineWidth = 2.4; ctx.stroke();
  ctx.fillStyle = '#fdf6e0'; ctx.font = 'bold 15px Georgia, serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(text, x, y - 1);
}

function drawFruitBranch(ctx, x, y, count, colour) {
  ctx.strokeStyle = '#5b4326'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x - 42, y + 16); ctx.quadraticCurveTo(x, y - 14, x + 44, y - 4); ctx.stroke();
  const spots = [[-30, 2], [-8, -12], [14, -14], [34, -4], [2, 4]];
  for (let i = 0; i < spots.length; i++) {
    leafShape(ctx, x + spots[i][0], y + spots[i][1] - 4, 24, -0.7 + i * 0.3, '#3d8b57');
  }
  for (let i = 0; i < count; i++) {
    const [dx, dy] = spots[i % spots.length];
    circle(ctx, x + dx, y + dy + 12, 10, colour);
    circle(ctx, x + dx - 3.5, y + dy + 8, 3, 'rgba(255,255,255,.65)');
  }
}

function drawMushroom(ctx, x, y, cap, spots) {
  ctx.beginPath(); ctx.roundRect(x - 7, y - 4, 14, 26, 6);
  ctx.fillStyle = '#f3e5c8'; ctx.fill();
  ctx.beginPath(); ctx.arc(x, y - 2, 26, Math.PI, 0); ctx.closePath();
  ctx.fillStyle = cap; ctx.fill();
  const dots = [[-14, -14], [2, -22], [15, -11], [-4, -9], [10, -19]];
  for (let i = 0; i < spots; i++) circle(ctx, x + dots[i][0], y + dots[i][1], 3.6, '#fffaf0');
  ellipse(ctx, x, y + 24, 26, 5, 0, 'rgba(0,0,0,.16)');
}

function drawWreath(ctx, x, y, ribbon) {
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    leafShape(ctx, x + Math.cos(a) * 24, y + Math.sin(a) * 24, 20, a + 0.9, i % 2 ? '#2e6b4f' : '#57a773');
  }
  drawFlowerHead(ctx, x - 24, y - 16, 8, '#e88ca0', '#f6c453');
  drawFlowerHead(ctx, x + 25, y + 12, 8, '#f2b8c6', '#f6c453');
  // bow
  ellipse(ctx, x - 13, y + 27, 14, 8, -0.5, ribbon);
  ellipse(ctx, x + 13, y + 27, 14, 8, 0.5, ribbon);
  circle(ctx, x, y + 27, 6, ribbon);
  ctx.beginPath(); ctx.moveTo(x - 4, y + 31); ctx.lineTo(x - 10, y + 48); ctx.lineTo(x - 1, y + 44);
  ctx.closePath(); ctx.fillStyle = ribbon; ctx.fill();
  ctx.beginPath(); ctx.moveTo(x + 4, y + 31); ctx.lineTo(x + 10, y + 48); ctx.lineTo(x + 1, y + 44);
  ctx.closePath(); ctx.fill();
}

function drawWateringCan(ctx, x, y, colour) {
  ctx.beginPath(); ctx.roundRect(x - 22, y - 16, 44, 34, 7);
  ctx.fillStyle = colour; ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x - 20, y - 6); ctx.lineTo(x - 42, y - 22); ctx.lineTo(x - 36, y - 28); ctx.lineTo(x - 16, y - 14);
  ctx.closePath(); ctx.fillStyle = colour; ctx.fill();
  circle(ctx, x - 41, y - 26, 7, 'rgba(0,0,0,.3)');
  ctx.beginPath(); ctx.arc(x + 24, y - 2, 13, -1.2, 1.2);
  ctx.strokeStyle = colour; ctx.lineWidth = 6; ctx.stroke();
  ctx.beginPath(); ctx.arc(x, y - 18, 13, Math.PI, 0);
  ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 4; ctx.stroke();
  drawFlowerHead(ctx, x, y + 1, 8, '#ffffff', '#f6c453');
}

function drawNest(ctx, x, y, eggs, eggColour) {
  ctx.beginPath(); ctx.arc(x, y, 30, 0.15 * Math.PI, 0.85 * Math.PI);
  ctx.quadraticCurveTo(x, y + 26, x - 29, y + 8); ctx.closePath();
  ctx.fillStyle = '#8a6a42'; ctx.fill();
  ctx.strokeStyle = '#6e5136'; ctx.lineWidth = 2.4;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath(); ctx.arc(x, y + 2 + i * 4, 29 - i * 2, 0.2 * Math.PI, 0.8 * Math.PI); ctx.stroke();
  }
  const spots = [[-16, -8], [0, -14], [16, -8], [-8, -3], [8, -3]];
  for (let i = 0; i < eggs; i++) {
    ellipse(ctx, x + spots[i][0], y + spots[i][1], 10.5, 14, (i - 1) * 0.25, eggColour);
    ctx.strokeStyle = 'rgba(90,70,40,.55)'; ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(x + spots[i][0], y + spots[i][1], 10.5, 14, (i - 1) * 0.25, 0, Math.PI * 2);
    ctx.stroke();
    circle(ctx, x + spots[i][0] - 3, y + spots[i][1] - 4, 2.2, 'rgba(90,70,40,.65)');
    circle(ctx, x + spots[i][0] + 3, y + spots[i][1] + 2, 1.8, 'rgba(90,70,40,.55)');
    circle(ctx, x + spots[i][0] - 4, y + spots[i][1] - 8, 2.6, 'rgba(255,255,255,.8)');
  }
}

function drawBee(ctx, x, y) {
  ellipse(ctx, x - 3, y - 13, 11, 6, -0.5, 'rgba(220,240,255,.85)');
  ellipse(ctx, x + 9, y - 13, 11, 6, 0.5, 'rgba(220,240,255,.85)');
  ellipse(ctx, x, y, 17, 12, 0, '#f6c453');
  ctx.save();
  ctx.beginPath(); ctx.ellipse(x, y, 17, 12, 0, 0, Math.PI * 2); ctx.clip();
  ctx.fillStyle = '#33241d';
  ctx.fillRect(x - 9, y - 13, 6, 26); ctx.fillRect(x + 2, y - 13, 6, 26);
  ctx.restore();
  circle(ctx, x + 15, y - 3, 2.4, '#1c1c1c');
  ctx.strokeStyle = 'rgba(90,70,40,.55)'; ctx.lineWidth = 1.8; ctx.setLineDash([3, 5]);
  ctx.beginPath(); ctx.moveTo(x - 34, y + 18); ctx.quadraticCurveTo(x - 12, y + 30, x + 6, y + 14); ctx.stroke();
  ctx.setLineDash([]);
}

function drawFrog(ctx, x, y, colour) {
  ellipse(ctx, x, y + 8, 24, 15, 0, colour);
  ellipse(ctx, x, y + 13, 14, 9, 0, 'rgba(255,255,240,.75)');
  circle(ctx, x - 12, y - 7, 8, colour); circle(ctx, x + 12, y - 7, 8, colour);
  circle(ctx, x - 12, y - 8, 4.4, '#fff'); circle(ctx, x + 12, y - 8, 4.4, '#fff');
  circle(ctx, x - 12, y - 8, 2.2, '#1c1c1c'); circle(ctx, x + 12, y - 8, 2.2, '#1c1c1c');
  ctx.strokeStyle = 'rgba(20,50,30,.7)'; ctx.lineWidth = 2.2;
  ctx.beginPath(); ctx.arc(x, y + 2, 11, 0.25 * Math.PI, 0.75 * Math.PI); ctx.stroke();
  ellipse(ctx, x - 24, y + 18, 11, 5, 0.3, colour);
  ellipse(ctx, x + 24, y + 18, 11, 5, -0.3, colour);
}

function drawSnail(ctx, x, y, shell) {
  ellipse(ctx, x + 4, y + 14, 30, 9, 0, '#d9c49a');
  circle(ctx, x - 8, y - 2, 21, shell);
  ctx.strokeStyle = 'rgba(0,0,0,.3)'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.arc(x - 8, y - 2, 14, 0, Math.PI * 1.7); ctx.stroke();
  ctx.beginPath(); ctx.arc(x - 8, y - 2, 7, 0, Math.PI * 1.8); ctx.stroke();
  circle(ctx, x + 28, y + 2, 9, '#e8d7ae');
  ctx.strokeStyle = '#c9ae7c'; ctx.lineWidth = 2.6;
  ctx.beginPath(); ctx.moveTo(x + 26, y - 5); ctx.lineTo(x + 20, y - 20); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 31, y - 5); ctx.lineTo(x + 33, y - 21); ctx.stroke();
  circle(ctx, x + 20, y - 21, 3.4, '#33241d'); circle(ctx, x + 33, y - 22, 3.4, '#33241d');
}

function drawTallFlower(ctx, x, y, petal) {
  ctx.strokeStyle = '#2e6b4f'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(x, y + 42); ctx.quadraticCurveTo(x + 5, y + 16, x, y - 6); ctx.stroke();
  leafShape(ctx, x + 2, y + 26, 26, -0.25, '#3d8b57');
  leafShape(ctx, x, y + 34, 24, Math.PI + 0.3, '#2e6b4f');
  drawFlowerHead(ctx, x, y - 18, 19, petal, '#7a4a21');
}

function drawClockFlower(ctx, x, y, hour) {
  // a round flower-clock bed: petals around a dial, hands tell the hour
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    drawFlowerHead(ctx, x + Math.cos(a) * 30, y + Math.sin(a) * 30, 7, i % 2 ? '#e88ca0' : '#f6c453', '#fff3d6');
  }
  circle(ctx, x, y, 25, '#fffaf0');
  ctx.strokeStyle = '#6e5136'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x, y, 25, 0, Math.PI * 2); ctx.stroke();
  const ha = ((hour % 12) / 12) * Math.PI * 2 - Math.PI / 2;
  ctx.strokeStyle = '#17352a'; ctx.lineCap = 'round';
  ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + Math.cos(ha) * 14, y + Math.sin(ha) * 14); ctx.stroke();
  ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y - 20); ctx.stroke();
  circle(ctx, x, y, 3.4, '#c94f6d');
}

const DIFF_PAINTERS = {
  flower: (ctx, d, v) => drawTallFlower(ctx, d.x, d.y, v),
  butterfly: (ctx, d, v) => { if (v) drawButterfly(ctx, d.x, d.y, v); },
  bird: (ctx, d, v) => { if (v) drawBird(ctx, d.x, d.y, v, d.flip); },
  lamp: (ctx, d, v) => drawLamp(ctx, d.x, d.y, v),
  pot: (ctx, d, v) => drawPlantInPot(ctx, d.x, d.y, 1.05, v, d.bloom || '#e88ca0', seededRandom(d.x)),
  sign: (ctx, d, v) => drawSign(ctx, d.x, d.y, v, d.board || '#2e6b4f'),
  fruit: (ctx, d, v) => drawFruitBranch(ctx, d.x, d.y, v, d.colour || '#e4572e'),
  mushroom: (ctx, d, v) => drawMushroom(ctx, d.x, d.y, d.cap || '#c94f6d', v),
  wreath: (ctx, d, v) => drawWreath(ctx, d.x, d.y, v),
  can: (ctx, d, v) => drawWateringCan(ctx, d.x, d.y, v),
  nest: (ctx, d, v) => drawNest(ctx, d.x, d.y, v, d.egg || '#bfe3dd'),
  bee: (ctx, d, v) => { if (v) drawBee(ctx, d.x, d.y); },
  frog: (ctx, d, v) => { if (v) drawFrog(ctx, d.x, d.y, v); },
  snail: (ctx, d, v) => { if (v) drawSnail(ctx, d.x, d.y, v); },
  clock: (ctx, d, v) => drawClockFlower(ctx, d.x, d.y, v),
};

function paintBackdrop(ctx, scene, rnd) {
  const [skyTop, skyLow, ground, groundDark] = scene.palette;
  const sky = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  sky.addColorStop(0, skyTop); sky.addColorStop(0.62, skyLow); sky.addColorStop(1, ground);
  ctx.fillStyle = sky; ctx.fillRect(0, 0, PANEL_W, PANEL_H);

  // sun / moon disc with rays
  const sx = scene.sunX, sy = 62;
  const halo = ctx.createRadialGradient(sx, sy, 6, sx, sy, 90);
  halo.addColorStop(0, 'rgba(255,240,190,.9)'); halo.addColorStop(1, 'rgba(255,240,190,0)');
  circle(ctx, sx, sy, 90, halo);
  circle(ctx, sx, sy, 27, scene.sunColour);
  circle(ctx, sx - 8, sy - 8, 8, 'rgba(255,255,255,.55)');

  // glasshouse arches and mullions
  ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.arc(PANEL_W / 2, 430, 300 - i * 62, Math.PI * 1.08, Math.PI * 1.92);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(255,255,255,.34)'; ctx.lineWidth = 2.4;
  for (let i = 0; i <= 6; i++) {
    const x = 30 + i * 84;
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.quadraticCurveTo(x + (PANEL_W / 2 - x) * 0.12, 150, x, 300); ctx.stroke();
  }
  // drifting pollen sparkles
  ctx.fillStyle = 'rgba(255,248,214,.8)';
  for (let i = 0; i < 34; i++) circle(ctx, rnd() * PANEL_W, rnd() * 240, 1.4 + rnd() * 1.8, 'rgba(255,248,214,.75)');

  // distant hedge humps
  for (let i = 0; i < 9; i++) {
    const x = i * 72 - 20, r = 46 + rnd() * 30;
    circle(ctx, x, 292, r, i % 2 ? scene.hedge : scene.hedgeDark);
  }
  ctx.fillStyle = 'rgba(255,255,255,.14)';
  for (let i = 0; i < 70; i++) circle(ctx, rnd() * PANEL_W, 238 + rnd() * 62, 2.4, 'rgba(255,255,255,.16)');

  // ground, path and beds
  ctx.fillStyle = ground; ctx.fillRect(0, 296, PANEL_W, PANEL_H - 296);
  ctx.fillStyle = groundDark;
  for (let i = 0; i < 46; i++) ellipse(ctx, rnd() * PANEL_W, 306 + rnd() * 106, 14 + rnd() * 22, 4.5, 0, 'rgba(0,0,0,.10)');
  ctx.beginPath();
  ctx.moveTo(238, 420); ctx.quadraticCurveTo(262, 348, 274, 298);
  ctx.lineTo(300, 298); ctx.quadraticCurveTo(306, 352, 332, 420); ctx.closePath();
  ctx.fillStyle = scene.path; ctx.fill();
  ctx.fillStyle = 'rgba(90,70,40,.35)';
  for (let i = 0; i < 7; i++) ellipse(ctx, 272 + rnd() * 30, 312 + i * 15, 13, 4.6, 0, 'rgba(90,70,40,.32)');

  // flower beds left and right of the path
  const bedBlooms = ['#e88ca0', '#f6c453', '#ffffff', '#b388eb', '#ff8c66'];
  for (let i = 0; i < 30; i++) {
    const left = i < 15;
    const x = left ? 18 + rnd() * 205 : 345 + rnd() * 200;
    const y = 318 + rnd() * 86;
    leafShape(ctx, x, y + 8, 17, -Math.PI / 2 + (rnd() - 0.5), '#2e6b4f');
    drawFlowerHead(ctx, x, y, 5.5 + rnd() * 3.5, bedBlooms[i % bedBlooms.length], '#f6c453');
  }

  // shelving with seedling pots across the middle distance
  ctx.fillStyle = '#6e5136'; ctx.fillRect(26, 252, 508, 7);
  ctx.fillStyle = 'rgba(0,0,0,.2)'; ctx.fillRect(26, 259, 508, 3);
  for (let i = 0; i < 8; i++) {
    const x = 58 + i * 64;
    drawPlantInPot(ctx, x, 224, 0.72, ['#b5654a', '#7a8b5a', '#4a7a8b', '#a34a6b'][i % 4],
      bedBlooms[(i + 2) % bedBlooms.length], seededRandom(40 + i));
  }

  // hanging baskets from the roof
  for (let i = 0; i < 4; i++) {
    const x = 84 + i * 132, y = 96 + (i % 2) * 26;
    ctx.strokeStyle = 'rgba(74,56,38,.75)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, y - 12); ctx.stroke();
    for (let j = 0; j < 7; j++) {
      const a = Math.PI * (0.15 + j * 0.12);
      leafShape(ctx, x, y, 30, a, j % 2 ? '#3d8b57' : '#2e6b4f');
    }
    drawPot(ctx, x, y - 12, 40, 24, '#8a6a42');
    drawFlowerHead(ctx, x - 14, y - 16, 7, bedBlooms[i % 5], '#f6c453');
    drawFlowerHead(ctx, x + 13, y - 18, 7, bedBlooms[(i + 1) % 5], '#fff3d6');
  }

  // foreground framing leaves in the corners
  for (let i = 0; i < 6; i++) {
    leafShape(ctx, -6, 418 - i * 13, 74 - i * 6, -0.5 - i * 0.16, i % 2 ? '#1d4c36' : '#2e6b4f');
    leafShape(ctx, PANEL_W + 6, 418 - i * 13, 74 - i * 6, Math.PI + 0.5 + i * 0.16, i % 2 ? '#2e6b4f' : '#1d4c36');
    leafShape(ctx, -4, 8 + i * 11, 58 - i * 5, 0.45 + i * 0.15, i % 2 ? '#2e6b4f' : '#1d4c36');
    leafShape(ctx, PANEL_W + 4, 8 + i * 11, 58 - i * 5, Math.PI - 0.45 - i * 0.15, i % 2 ? '#1d4c36' : '#2e6b4f');
  }
}

export function paintScene(ctx, scene, side) {
  ctx.clearRect(0, 0, PANEL_W, PANEL_H);
  paintBackdrop(ctx, scene, seededRandom(scene.seed));
  // scene-specific set dressing (identical in both panels)
  if (scene.dress) scene.dress(ctx, { circle, ellipse, leafShape, drawFlowerHead, drawPot });
  for (const diff of scene.diffs) {
    const variant = side === 'A' ? diff.a : diff.b;
    DIFF_PAINTERS[diff.kind](ctx, diff, variant);
  }
}

export function drawFoundRing(ctx, x, y, r, pulse) {
  ctx.save();
  ctx.strokeStyle = '#c94f6d'; ctx.lineWidth = 4;
  ctx.setLineDash([9, 6]); ctx.lineDashOffset = -pulse * 18;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.setLineDash([]);
  ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(x, y, r + 3.4, 0, Math.PI * 2); ctx.stroke();
  circle(ctx, x + r * 0.72, y - r * 0.72, 11, '#c94f6d');
  ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.6; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x + r * 0.72 - 5, y - r * 0.72);
  ctx.lineTo(x + r * 0.72 - 1.4, y - r * 0.72 + 4);
  ctx.lineTo(x + r * 0.72 + 5.4, y - r * 0.72 - 4.4);
  ctx.stroke();
  ctx.restore();
}

export function drawHintRing(ctx, x, y, t) {
  const r = 34 + Math.sin(t * 6) * 7;
  ctx.save();
  ctx.strokeStyle = '#e8a33d'; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,255,255,.95)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(x, y, r + 5, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < 4; i++) {
    const a = t * 2.4 + i * Math.PI / 2;
    circle(ctx, x + Math.cos(a) * (r + 13), y + Math.sin(a) * (r + 13), 4.4, '#e8a33d');
  }
  ctx.restore();
}

export function drawReticle(ctx, x, y) {
  ctx.save();
  ctx.strokeStyle = '#c99a3c'; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(x, y, 19, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x - 27, y); ctx.lineTo(x - 10, y);
  ctx.moveTo(x + 10, y); ctx.lineTo(x + 27, y);
  ctx.moveTo(x, y - 27); ctx.lineTo(x, y - 10);
  ctx.moveTo(x, y + 10); ctx.lineTo(x, y + 27);
  ctx.stroke();
  circle(ctx, x, y, 2.6, '#c94f6d');
  ctx.restore();
}

export function drawMissMark(ctx, x, y, age) {
  const s = 13 + age * 10;
  ctx.save();
  ctx.globalAlpha = Math.max(0, 1 - age * 1.6);
  ctx.strokeStyle = '#8e2f49'; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(x - s, y - s); ctx.lineTo(x + s, y + s);
  ctx.moveTo(x + s, y - s); ctx.lineTo(x - s, y + s);
  ctx.stroke();
  ctx.restore();
}
