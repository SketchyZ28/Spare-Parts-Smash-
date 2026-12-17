// =========================================================
// PARTS-AND-INPUT.JS - CLEAN CATALOG, HANGAR & INPUT
// =========================================================

window.Game.Catalog = {
  modes: new Array('HUMAN', 'CPU', 'OFF'),
  heads: new Array(
    { id: 'visor', name: 'CYBER VISOR' },
    { id: 'hound', name: 'HOUND EARS' },
    { id: 'beanie', name: 'POM-POM BEANIE' },
    { id: 'cube', name: 'CRYSTAL CUBE' }
  ),
  arms: new Array(
    { id: 'saw', name: 'HYPER SAW', dmg: 22, range: 84, type: 'melee' },
    { id: 'flamethrower', name: 'FLAMETHROWER', dmg: 14, range: 215, type: 'flame' },
    { id: 'laserBlaster', name: 'LASER BLASTER', dmg: 20, range: 520, type: 'laser' },
    { id: 'novaWand', name: 'NOVA WAND', dmg: 18, range: 420, type: 'star' },
    { id: 'crystalBlade', name: 'CRYSTAL BLADE', dmg: 28, range: 96, type: 'melee' },
    { id: 'balloonGun', name: 'BALLOON BLASTER', dmg: 16, range: 360, type: 'balloon' }
  ),
  torsos: new Array(
    { id: 'synth', name: 'SYNTH ARMOR', hpBonus: 0, speedMult: 1.0 },
    { id: 'bunker', name: 'BUNKER BLOCK', hpBonus: 45, speedMult: 0.9 },
    { id: 'orb', name: 'STAR CHASSIS', hpBonus: -15, speedMult: 1.18 },
    { id: 'colossus', name: 'COLOSSUS MECH', hpBonus: 80, speedMult: 0.82 }
  ),
  legs: new Array(
    { id: 'cyber', name: 'CYBER BOOTS' },
    { id: 'mechWalkers', name: 'MECH WALKERS' },
    { id: 'heavyTreads', name: 'HEAVY TREADS' },
    { id: 'hover', name: 'HOVER JETS' },
    { id: 'zoomies', name: 'ZOOMIES PAWS' },
    { id: 'slime', name: 'SLIME BOOTS' },
    { id: 'jetBoots', name: 'JET BOOTS' },
    { id: 'rollerSkates', name: 'ROLLER SKATES' },
    { id: 'iceSkates', name: 'ICE SKATES' }
  ),
  colors: new Array(
    { name: 'ELECTRIC CYAN', hex: '#00e5ff', accent: '#ffd740' },
    { name: 'HOT MAGENTA', hex: '#ff4081', accent: '#00e5ff' },
    { name: 'EMERALD NEON', hex: '#00e676', accent: '#ffd740' },
    { name: 'SUNSET GOLD', hex: '#ffd740', accent: '#ff4081' }
  )
};

window.Game.SquadSlots = new Array(
  { label: 'P1', modeIdx: 0, headIdx: 1, armIdx: 0, torsoIdx: 0, legIdx: 4, colorIdx: 0 },
  { label: 'P2', modeIdx: 0, headIdx: 2, armIdx: 1, torsoIdx: 2, legIdx: 3, colorIdx: 1 },
  { label: 'P3', modeIdx: 1, headIdx: 3, armIdx: 4, torsoIdx: 3, legIdx: 1, colorIdx: 2 },
  { label: 'P4', modeIdx: 1, headIdx: 0, armIdx: 2, torsoIdx: 1, legIdx: 2, colorIdx: 3 }
);

function getValidGamepads() {
  if (!navigator.getGamepads) return new Array();
  const raw = navigator.getGamepads();
  const valid = new Array();
  for (let i = 0; i < raw.length; i++) {
    const gp = raw[i];
    if (!gp || !gp.connected) continue;
    const id = (gp.id || '').toLowerCase();
    if (id.includes('g25') || id.includes('wheel') || id.includes('pedal') || id.includes('handbrake') || id.includes('flight')) continue;
    valid.push(gp);
  }
  return valid;
}

function renderHangarCards() {
  const container = document.getElementById('squadGrid');
  if (!container) return;
  const cat = window.Game.Catalog;
  const pads = getValidGamepads();
  container.innerHTML = '';

  window.Game.SquadSlots.forEach((s, idx) => {
    const col = cat.colors[s.colorIdx];
    const modeName = cat.modes[s.modeIdx];
    // phones and tablets have no keyboard, so a human slot without a controller asks for a button press
    // (browsers hide a controller from the page until one of its buttons is pressed)
    const touchOnly = window.matchMedia && window.matchMedia('(hover: none) and (pointer: coarse)').matches;
    const joinTag = '<span class="joinTag">PRESS A TO JOIN</span>';
    const padTag = pads[idx] ? '🎮 CONTROLLER ' + (idx + 1)
      : modeName === 'CPU' ? 'CPU PILOT'
      : modeName === 'OFF' ? ''
      : (!touchOnly && idx === 0) ? 'KEYS: WASD'
      : (!touchOnly && idx === 1) ? 'KEYS: ARROWS'
      : joinTag;
    const parts = { headId: cat.heads[s.headIdx].id, armId: cat.arms[s.armIdx].id, torsoId: cat.torsos[s.torsoIdx].id, legId: cat.legs[s.legIdx].id };
    const special = window.Game.Specials ? window.Game.Specials.describe(parts).name : '';
    const modeCol = modeName === 'HUMAN' ? '#00e676' : (modeName === 'CPU' ? '#ff9100' : '#777');
    const row = (label, prop, value, color) => `
      <div class="partRow">
        <button class="cyberBtn arrowBtn" data-slot="${idx}" data-prop="${prop}" data-dir="-1" aria-label="Previous ${label}">&lsaquo;</button>
        <div class="partText"><small>${label}</small><span style="${color ? 'color:' + color : ''}">${value}</span></div>
        <button class="cyberBtn arrowBtn" data-slot="${idx}" data-prop="${prop}" data-dir="1" aria-label="Next ${label}">&rsaquo;</button>
      </div>`;

    const card = document.createElement('div');
    card.className = 'pCard' + (modeName === 'OFF' ? ' off' : '');
    card.style.setProperty('--team', modeName === 'OFF' ? '#555' : col.hex);
    card.innerHTML = `
      <div class="pHeader">
        <input class="nameInput" data-slot="${idx}" value="${s.label}" maxlength="10" style="color:${col.hex}" />
        <button class="cyberBtn modeChip" data-slot="${idx}" data-prop="mode" data-dir="1" style="border-color:${modeCol}; color:${modeCol}">${modeName}</button>
      </div>
      <div class="previewWin">
        <canvas class="previewCanvas" data-slot="${idx}"></canvas>
        <i class="corner tl"></i><i class="corner tr"></i><i class="corner bl"></i><i class="corner br"></i>
        ${padTag ? `<div class="winTag left">${padTag}</div>` : ''}
        ${modeName === 'OFF' ? '<div class="winOff">SLOT EMPTY<br><small>CLICK OFF TO ADD</small></div>' : `<div class="winTag right">★ ${special}</div>`}
      </div>
      ${row('HEAD', 'head', cat.heads[s.headIdx].name)}
      ${row('ARM', 'arm', cat.arms[s.armIdx].name)}
      ${row('BODY', 'torso', cat.torsos[s.torsoIdx].name)}
      ${row('LEGS', 'leg', cat.legs[s.legIdx].name)}
      ${row('COLOR', 'color', col.name, col.hex)}
    `;
    container.appendChild(card);
  });
}

// Draw each slot's robot inside its own card window (always lined up, any screen size)
window.Game.drawHangarPreviews = function (time) {
  const cat = window.Game.Catalog;
  document.querySelectorAll('canvas.previewCanvas').forEach(cv => {
    const idx = +cv.dataset.slot;
    const s = window.Game.SquadSlots[idx];
    if (!s) return;
    const dpr = window.devicePixelRatio || 1;
    const w = Math.max(10, Math.round(cv.clientWidth * dpr)), h = Math.max(10, Math.round(cv.clientHeight * dpr));
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    const pc = cv.getContext('2d');
    pc.setTransform(1, 0, 0, 1, 0, 0);
    pc.clearRect(0, 0, w, h);
    const col = cat.colors[s.colorIdx];
    const off = cat.modes[s.modeIdx] === 'OFF';
    // holo floor grid + pedestal
    const floorY = h * 0.84;
    pc.strokeStyle = off ? 'rgba(120,120,120,0.25)' : col.hex + '55'; pc.lineWidth = 1 * dpr;
    for (let k = 0; k < 4; k++) { const yy = floorY + k * h * 0.045; pc.beginPath(); pc.moveTo(w * 0.08, yy); pc.lineTo(w * 0.92, yy); pc.stroke(); }
    for (let k = -4; k <= 4; k++) { pc.beginPath(); pc.moveTo(w / 2 + k * w * 0.05, floorY); pc.lineTo(w / 2 + k * w * 0.11, h); pc.stroke(); }
    const g = pc.createRadialGradient(w / 2, floorY, 2, w / 2, floorY, w * 0.32);
    g.addColorStop(0, off ? 'rgba(120,120,120,0.25)' : col.hex + '66'); g.addColorStop(1, 'rgba(0,0,0,0)');
    pc.fillStyle = g; pc.beginPath(); pc.ellipse(w / 2, floorY, w * 0.32, h * 0.07, 0, 0, Math.PI * 2); pc.fill();
    if (off) return;
    // robot (swap the global drawing context for a moment)
    const saved = ctx;
    ctx = pc;
    try {
      const scale = Math.min(h / 128, w / 120);
      ctx.save();
      ctx.translate(w / 2, floorY);
      ctx.scale(scale, scale);
      drawCyborg({
        x: 0, y: 0, z: 0, facing: 1, vx: 0, vy: 0,
        headId: cat.heads[s.headIdx].id, armId: cat.arms[s.armIdx].id,
        torsoId: cat.torsos[s.torsoIdx].id, legId: cat.legs[s.legIdx].id,
        neonColor: col.hex, accentColor: col.accent, hp: 100, maxHp: 100, attackTimer: 0
      }, time, 1, true);
      ctx.restore();
    } finally { ctx = saved; }
    // scanline sweep for a holo feel
    const sy = (time * 0.05) % h;
    pc.fillStyle = col.hex + '22'; pc.fillRect(0, sy, w, 2 * dpr);
  });
};

document.addEventListener('input', (e) => {
  if (e.target.classList.contains('nameInput')) {
    const slot = parseInt(e.target.getAttribute('data-slot'), 10);
    window.Game.SquadSlots[slot].label = (e.target.value || `P${slot + 1}`).toUpperCase();
  }
});

document.addEventListener('click', (e) => {
  const btn = e.target.closest('button');
  if (!btn) return;
  if (btn.id === 'deployBtn' || btn.id === 'practiceBtn') {
    document.getElementById('hangarOverlay').style.display = 'none';
    if (window.Game.deploySquad) window.Game.deploySquad(btn.id === 'practiceBtn');
    return;
  }
  const slotAttr = btn.getAttribute('data-slot');
  const prop = btn.getAttribute('data-prop');
  if (slotAttr === null || !prop) return;

  const s = window.Game.SquadSlots[parseInt(slotAttr, 10)];
  const cat = window.Game.Catalog;
  const d = parseInt(btn.getAttribute('data-dir') || '1', 10);
  const cyc = (v, n) => (v + d + n) % n;
  if (prop === 'mode') s.modeIdx = cyc(s.modeIdx, cat.modes.length);
  if (prop === 'head') s.headIdx = cyc(s.headIdx, cat.heads.length);
  if (prop === 'arm') s.armIdx = cyc(s.armIdx, cat.arms.length);
  if (prop === 'torso') s.torsoIdx = cyc(s.torsoIdx, cat.torsos.length);
  if (prop === 'leg') s.legIdx = cyc(s.legIdx, cat.legs.length);
  if (prop === 'color') s.colorIdx = cyc(s.colorIdx, cat.colors.length);
  renderHangarCards();
});
// Keyboard + gamepad reading, remapping and the CONTROLS menu now live in input.js
window.addEventListener('gamepadconnected', () => renderHangarCards());
window.addEventListener('gamepaddisconnected', () => renderHangarCards());

renderHangarCards();
