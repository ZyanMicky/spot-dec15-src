// scenes.js — the eight botanical dioramas and their seven differences each.
// a = what Glasshouse A shows, b = the replanted Glasshouse B variant.
// Positions are in panel coordinates (560 × 420); r is the click radius.

function diff(kind, x, y, a, b, label, extra = {}) {
  return { kind, x, y, r: 36, a, b, label, ...extra };
}

export const SCENES = [
  {
    name: 'Orchid House', seed: 11, sunX: 452, sunColour: '#ffd66e',
    palette: ['#a8d8c8', '#e6f2d8', '#7fb069', '#5d8a4e'],
    hedge: '#4e7d4a', hedgeDark: '#3c663c', path: '#e3d3a8',
    blurb: 'Moth orchids, a brass lamp and one very smug robin.',
    diffs: [
      diff('flower', 92, 318, '#e88ca0', '#b388eb', 'the tall orchid changed from pink to violet'),
      diff('butterfly', 268, 142, '#f2994a', null, 'an orange butterfly vanished'),
      diff('lamp', 468, 128, true, false, 'the hanging lamp went out'),
      diff('pot', 452, 330, '#b5654a', '#4a7a8b', 'the big pot was repainted blue'),
      diff('sign', 282, 356, 'ORCHIDS', 'FERNS', 'the bed sign was rewritten', { board: '#2e6b4f' }),
      diff('bird', 128, 196, '#c94f6d', '#4a7ab5', 'the robin turned blue'),
      diff('nest', 352, 176, 3, 2, 'one speckled egg is missing'),
    ],
  },
  {
    name: 'Fern Grotto', seed: 23, sunX: 96, sunColour: '#cfe8d8',
    palette: ['#7fb5a3', '#cfe8d8', '#5d8a5e', '#476b4a'],
    hedge: '#35634a', hedgeDark: '#274e3a', path: '#cbbd97',
    blurb: 'Dripping ferns, toadstools and a snail with somewhere to be.',
    diffs: [
      diff('mushroom', 104, 356, 5, 2, 'the toadstool lost three spots', { cap: '#c94f6d' }),
      diff('snail', 448, 368, '#e4572e', '#7a5aa6', 'the snail shell turned violet'),
      diff('frog', 196, 372, '#57a773', null, 'the frog hopped away'),
      diff('wreath', 470, 150, '#c94f6d', '#e8a33d', 'the wreath bow turned gold'),
      diff('bee', 250, 104, true, null, 'the bee stopped visiting'),
      diff('can', 120, 268, '#4a7a8b', '#c94f6d', 'the watering can turned rose'),
      diff('flower', 356, 322, '#ffffff', '#f6c453', 'the white bloom turned yellow'),
    ],
  },
  {
    name: 'Desert Dome', seed: 37, sunX: 280, sunColour: '#ffb347',
    palette: ['#f2c99a', '#f7e3c0', '#d9b878', '#bd9c5c'],
    hedge: '#8a9a5b', hedgeDark: '#71804c', path: '#ecd9ae',
    blurb: 'Sun-baked succulents under a merciless noon.',
    diffs: [
      diff('fruit', 118, 150, 5, 3, 'two prickly pears were picked', { colour: '#c94f6d' }),
      diff('sign', 452, 352, 'AGAVE', 'ALOE', 'the desert sign names a different plant', { board: '#a35a2e' }),
      diff('butterfly', 420, 108, '#4a7ab5', '#f2d13d', 'the butterfly turned yellow'),
      diff('pot', 96, 336, '#a35a2e', '#2e6b4f', 'the clay pot turned green', { bloom: '#ff8c66' }),
      diff('clock', 282, 340, 12, 4, 'the flower clock jumped to four'),
      diff('bird', 196, 196, '#e8a33d', null, 'the little finch flew off'),
      diff('lamp', 498, 196, false, true, 'a lamp was lit at noon'),
    ],
  },
  {
    name: 'Pond House', seed: 41, sunX: 120, sunColour: '#ffe9a8',
    palette: ['#9fd3e0', '#dff2e4', '#6fae7e', '#54875f'],
    hedge: '#3f7d5a', hedgeDark: '#306349', path: '#d8c9a3',
    blurb: 'Lily pads, dragonflies and one theatrical frog.',
    diffs: [
      diff('frog', 438, 366, '#3d8b57', '#8a6a42', 'the frog turned mud-brown'),
      diff('flower', 84, 322, '#f2b8c6', '#ffffff', 'the pink lotus faded white'),
      diff('bee', 330, 92, true, null, 'the bee left the pond'),
      diff('nest', 150, 170, 2, 4, 'two extra eggs appeared', { egg: '#f2e3c6' }),
      diff('wreath', 84, 128, '#4a7ab5', '#c94f6d', 'the wreath bow turned rose'),
      diff('sign', 282, 362, 'LILIES', 'REEDS', 'the pond sign was swapped', { board: '#2e5a6b' }),
      diff('butterfly', 472, 150, '#b388eb', null, 'the violet butterfly is gone'),
    ],
  },
  {
    name: 'The Herbarium', seed: 53, sunX: 470, sunColour: '#f6d98a',
    palette: ['#c9d6a8', '#f0ecd2', '#8aa86b', '#6d8a52'],
    hedge: '#55703f', hedgeDark: '#425c31', path: '#e0d0a4',
    blurb: 'Pressed specimens, labelled beds and strong opinions about sage.',
    diffs: [
      diff('sign', 96, 352, 'SAGE', 'THYME', 'the herb sign changed its mind', { board: '#55703f' }),
      diff('clock', 462, 332, 9, 9, 'placeholder replaced below'),
      diff('can', 452, 262, '#7a8b5a', '#e8a33d', 'the can turned brass-yellow'),
      diff('mushroom', 196, 366, 3, 5, 'the toadstool grew two spots', { cap: '#7a5aa6' }),
      diff('bird', 352, 188, '#7a5aa6', '#c94f6d', 'the violet bird turned rose', { flip: true }),
      diff('flower', 150, 120, '#b388eb', '#e88ca0', 'the tall bloom changed colour'),
      diff('lamp', 282, 104, true, false, 'the reading lamp went dark'),
    ],
  },
  {
    name: 'Citrus Court', seed: 67, sunX: 280, sunColour: '#ffd66e',
    palette: ['#bfe3dd', '#fdf3d0', '#86b06a', '#68904f'],
    hedge: '#4e7d4a', hedgeDark: '#3c663c', path: '#e8d8ae',
    blurb: 'Oranges, lemons and a courtier bee with a sweet tooth.',
    diffs: [
      diff('fruit', 104, 146, 4, 5, 'an extra orange ripened', { colour: '#f2994a' }),
      diff('fruit', 456, 146, 3, 2, 'a lemon was harvested', { colour: '#f2d13d' }),
      diff('pot', 282, 338, '#4a7a8b', '#b5654a', 'the centre pot turned terracotta', { bloom: '#ffffff' }),
      diff('bee', 196, 96, true, null, 'the bee abandoned the blossom'),
      diff('sign', 96, 356, 'LEMONS', 'LIMES', 'the citrus sign was relabelled', { board: '#a35a2e' }),
      diff('butterfly', 368, 196, '#f2994a', '#4a7ab5', 'the butterfly turned blue'),
      diff('nest', 462, 340, 3, 3, 'placeholder replaced below', { egg: '#bfe3dd' }),
    ],
  },
  {
    name: 'Mushroom Cellar', seed: 71, sunX: 90, sunColour: '#d8c9f0',
    palette: ['#5a6b8a', '#a8b8c8', '#5d7263', '#46594c'],
    hedge: '#3a5244', hedgeDark: '#2c4034', path: '#b8a888',
    blurb: 'A cool cellar of toadstools lit by one faithful lamp.',
    diffs: [
      diff('mushroom', 92, 350, 5, 5, 'placeholder replaced below', { cap: '#e4572e' }),
      diff('mushroom', 462, 356, 2, 4, 'the small toadstool gained spots', { cap: '#4a7ab5' }),
      diff('lamp', 282, 118, true, true, 'placeholder replaced below'),
      diff('snail', 196, 376, '#4a7ab5', null, 'the snail slid away'),
      diff('wreath', 462, 140, '#e8a33d', '#57a773', 'the bow turned leaf-green'),
      diff('sign', 282, 362, 'FUNGI', 'FERNS', 'the cellar sign was rewritten', { board: '#3a5244' }),
      diff('frog', 356, 322, '#8a9a5b', '#57a773', 'the frog brightened up'),
    ],
  },
  {
    name: 'Rooftop Garden', seed: 83, sunX: 452, sunColour: '#ffb38a',
    palette: ['#f2b8a0', '#fde8d0', '#7fae6e', '#5f8a52'],
    hedge: '#4e7d4a', hedgeDark: '#3c663c', path: '#e3d3a8',
    blurb: 'Golden hour over the city, with every pot in bloom.',
    diffs: [
      diff('clock', 96, 336, 6, 7, 'the flower clock struck seven'),
      diff('bird', 150, 150, '#e4572e', '#f6c453', 'the sunset bird turned gold'),
      diff('butterfly', 330, 104, '#e88ca0', null, 'the last butterfly left'),
      diff('pot', 462, 334, '#a34a6b', '#4a7a8b', 'the rooftop pot turned blue', { bloom: '#f6c453' }),
      diff('can', 196, 262, '#c94f6d', '#2e6b4f', 'the can turned green'),
      diff('flower', 356, 318, '#ff8c66', '#b388eb', 'the marigold turned violet'),
      diff('lamp', 498, 150, false, true, 'the evening lamp was lit'),
    ],
  },
];

// A few entries above intentionally reuse a kind; give those real variants
// here so every scene truly holds seven visible changes.
SCENES[4].diffs[1] = diff('clock', 462, 332, 9, 3, 'the flower clock fell back to three');
SCENES[5].diffs[6] = diff('nest', 462, 340, 4, 2, 'two eggs vanished from the nest', { egg: '#bfe3dd' });
SCENES[6].diffs[0] = diff('mushroom', 92, 350, 5, 1, 'the big toadstool lost its spots', { cap: '#e4572e' });
SCENES[6].diffs[2] = diff('lamp', 282, 118, true, false, 'the cellar lamp went out');

// Set dressing: one signature backdrop piece per diorama, identical in both
// panels, painted under the differences. Helpers come from paint.js.
function garland(ctx, h) {
  ctx.strokeStyle = 'rgba(110,81,54,.8)'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(30, 26); ctx.quadraticCurveTo(280, 86, 530, 26); ctx.stroke();
  const blooms = ['#e88ca0', '#f6c453', '#ffffff', '#b388eb'];
  for (let i = 0; i < 11; i++) {
    const t = i / 10;
    const x = 30 + t * 500;
    const y = 26 + Math.sin(t * Math.PI) * 44;
    h.leafShape(ctx, x, y, 20, 0.9, '#2e6b4f');
    h.drawFlowerHead(ctx, x, y + 8, 8, blooms[i % 4], '#f6c453');
  }
}

function waterfall(ctx, h) {
  const grad = ctx.createLinearGradient(0, 40, 0, 300);
  grad.addColorStop(0, 'rgba(220,245,250,.85)');
  grad.addColorStop(1, 'rgba(160,215,230,.35)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(252, 36); ctx.quadraticCurveTo(268, 170, 258, 298);
  ctx.lineTo(306, 298); ctx.quadraticCurveTo(298, 170, 310, 36);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 2.4;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(264 + i * 12, 52);
    ctx.quadraticCurveTo(270 + i * 12, 170, 266 + i * 12, 292);
    ctx.stroke();
  }
  h.ellipse(ctx, 282, 304, 52, 10, 0, 'rgba(220,245,250,.8)');
}

function cacti(ctx, h) {
  const cactus = (x, y, s) => {
    ctx.fillStyle = '#3d8b57';
    ctx.beginPath(); ctx.roundRect(x - 13 * s, y - 92 * s, 26 * s, 96 * s, 13 * s); ctx.fill();
    ctx.beginPath(); ctx.roundRect(x - 34 * s, y - 62 * s, 15 * s, 38 * s, 7 * s); ctx.fill();
    ctx.beginPath(); ctx.roundRect(x + 20 * s, y - 74 * s, 15 * s, 46 * s, 7 * s); ctx.fill();
    ctx.fillRect(x - 34 * s, y - 34 * s, 24 * s, 12 * s);
    ctx.fillRect(x + 10 * s, y - 38 * s, 25 * s, 12 * s);
    ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = 2;
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath(); ctx.moveTo(x + i * 8 * s, y - 86 * s); ctx.lineTo(x + i * 8 * s, y - 8 * s); ctx.stroke();
    }
    h.drawFlowerHead(ctx, x, y - 98 * s, 9 * s, '#e88ca0', '#f6c453');
  };
  cactus(52, 306, 0.92);
  cactus(512, 310, 0.78);
}

function pondBand(ctx, h) {
  const grad = ctx.createLinearGradient(0, 356, 0, 420);
  grad.addColorStop(0, 'rgba(120,200,220,.88)');
  grad.addColorStop(1, 'rgba(70,150,190,.95)');
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.moveTo(0, 374);
  ctx.quadraticCurveTo(140, 356, 280, 372);
  ctx.quadraticCurveTo(420, 388, 560, 368);
  ctx.lineTo(560, 420); ctx.lineTo(0, 420);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,.65)'; ctx.lineWidth = 2.2;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.arc(52 + i * 92, 392 + (i % 2) * 12, 22, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();
  }
  for (let i = 0; i < 5; i++) {
    const x = 70 + i * 108, y = 386 + (i % 2) * 14;
    h.ellipse(ctx, x, y, 21, 8, 0, '#3d8b57');
    h.drawFlowerHead(ctx, x + 8, y - 7, 6.5, '#f2b8c6', '#f6c453');
  }
}

function specimenFrames(ctx, h) {
  const frames = [[120, 64], [280, 48], [440, 64]];
  frames.forEach(([x, y], i) => {
    ctx.fillStyle = '#fffaf0';
    ctx.strokeStyle = '#6e5136'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.roundRect(x - 34, y - 26, 68, 52, 4); ctx.fill(); ctx.stroke();
    h.leafShape(ctx, x - 16, y + 14, 38, -0.9 + i * 0.35, i % 2 ? '#8aa86b' : '#55703f');
    h.drawFlowerHead(ctx, x + 12, y - 8, 8, ['#b388eb', '#e88ca0', '#f6c453'][i], '#7a4a21');
    ctx.fillStyle = '#8a6a42';
    ctx.fillRect(x - 18, y + 16, 36, 3);
  });
}

function trellisArch(ctx, h) {
  ctx.strokeStyle = '#8a6a42'; ctx.lineWidth = 6; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(280, 300, 218, Math.PI * 1.04, Math.PI * 1.96); ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(280, 300, 192, Math.PI * 1.04, Math.PI * 1.96); ctx.stroke();
  for (let i = 0; i < 13; i++) {
    const a = Math.PI * (1.06 + i * 0.073);
    const x = 280 + Math.cos(a) * 205, y = 300 + Math.sin(a) * 205;
    h.leafShape(ctx, x, y, 24, a + 1.2, i % 2 ? '#2e6b4f' : '#57a773');
    if (i % 2 === 0) h.circle(ctx, x + 8, y + 10, 8, i % 4 ? '#f2994a' : '#f2d13d');
  }
}

function stoneColumns(ctx, h) {
  for (const x of [26, 500]) {
    ctx.fillStyle = '#7a8698';
    ctx.fillRect(x, 60, 34, 250);
    ctx.fillStyle = '#66738a';
    for (let i = 0; i < 7; i++) ctx.fillRect(x, 92 + i * 34, 34, 4);
    ctx.fillStyle = '#8d99ac';
    ctx.fillRect(x - 5, 48, 44, 16);
    ctx.fillRect(x - 5, 304, 44, 16);
    h.leafShape(ctx, x + 17, 70, 30, 0.7, '#3a5244');
    h.leafShape(ctx, x + 17, 120, 26, 2.2, '#46594c');
  }
  ctx.strokeStyle = '#7a8698'; ctx.lineWidth = 16;
  ctx.beginPath(); ctx.arc(280, 318, 262, Math.PI * 1.12, Math.PI * 1.88); ctx.stroke();
}

function skyline(ctx, h) {
  ctx.fillStyle = 'rgba(90,70,110,.5)';
  const towers = [[8, 168, 52], [66, 132, 40], [112, 184, 58], [392, 150, 46], [444, 118, 38], [488, 176, 60]];
  for (const [x, y, w] of towers) ctx.fillRect(x, y, w, 262 - y);
  ctx.fillStyle = 'rgba(255,224,150,.9)';
  for (const [x, y, w] of towers) {
    for (let wy = y + 14; wy < 248; wy += 20) {
      for (let wx = x + 8; wx < x + w - 8; wx += 16) {
        if ((wx * 7 + wy * 13) % 3 !== 0) ctx.fillRect(wx, wy, 7, 10);
      }
    }
  }
  h.circle(ctx, 96, 84, 20, '#fde8d0');
  h.circle(ctx, 88, 78, 17, 'rgba(242,184,160,.9)');
}

SCENES[0].dress = garland;
SCENES[1].dress = waterfall;
SCENES[2].dress = cacti;
SCENES[3].dress = pondBand;
SCENES[4].dress = specimenFrames;
SCENES[5].dress = trellisArch;
SCENES[6].dress = stoneColumns;
SCENES[7].dress = skyline;

export const DIFFICULTIES = {
  relaxed: { label: 'Relaxed', seconds: 600, hints: 5, missPenalty: 0 },
  classic: { label: 'Classic', seconds: 300, hints: 3, missPenalty: 5 },
  blitz: { label: 'Blitz', seconds: 150, hints: 2, missPenalty: 10 },
};
