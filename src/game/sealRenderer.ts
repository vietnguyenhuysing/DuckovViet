import { BuildingKind, SEAL_WEAPONS, TestZoneMode } from './sealTypes';

export interface SimObstacle {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  kind: 'prison_wall' | 'cell_bars' | 'adobe' | 'cactus' | 'crate' | 'fence';
  blocksBullets: boolean;
}

export interface BaseBuilding {
  id: BuildingKind;
  name: string;
  subtitle: string;
  x: number;
  y: number;
  w: number;
  h: number;
  roofColor: string;
  accentColor: string;
}

export interface ResourceNode {
  id: string;
  x: number;
  y: number;
  kind: 'bush' | 'rock' | 'scrap_metal' | 'plastic_pile';
  hp: number;
  maxHp: number;
  respawnTimer: number; // >0 means broken & waiting to respawn
}

export interface MafiaEnemy {
  id: string;
  species: 'weasel' | 'fox' | 'wolf_boss';
  name: string;
  x: number;
  y: number;
  angle: number;
  hp: number;
  maxHp: number;
  level: number;
  sectorCapLevel: number;
  speed: number;
  fireCooldown: number;
  hitFlash: number;
  walkCycle: number;
  radius: number;
  sombrero: boolean;
  stunTimer: number;
}

export interface LootPickup {
  id: string;
  x: number;
  y: number;
  kind: 'gold' | 'metal' | 'plastic' | 'diamond' | 'exp';
  amount: number;
  life: number;
}

export interface SimBullet {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  damage: number;
  fromPlayer: boolean;
  color: string;
  life: number;
}

export interface SimParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  ring?: boolean;
}

export interface SimFloatText {
  x: number;
  y: number;
  vy: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
}

export interface SealWorldRenderState {
  mode: TestZoneMode;
  width: number;
  height: number;
  player: {
    x: number;
    y: number;
    angle: number;
    hp: number;
    maxHp: number;
    walkCycle: number;
    hitFlash: number;
    dashTimer: number;
    muzzleFlash: number;
    weaponId: string;
  };
  blak: {
    x: number;
    y: number;
    angle: number;
    walkCycle: number;
    overdriveTimer: number;
    muzzleFlash: number;
  };
  obstacles: SimObstacle[];
  buildings: BaseBuilding[];
  nearestBuildingId: BuildingKind | null;
  nodes: ResourceNode[];
  enemies: MafiaEnemy[];
  pickups: LootPickup[];
  bullets: SimBullet[];
  particles: SimParticle[];
  floatTexts: SimFloatText[];
  getawayTruck: { x: number; y: number; active: boolean } | null;
  alarmActive: boolean;
  cameraX: number;
  cameraY: number;
  shakeX: number;
  shakeY: number;
  time: number;
}

function drawWhiteSeal(
  ctx: CanvasRenderingContext2D,
  p: SealWorldRenderState['player']
) {
  const wpn = SEAL_WEAPONS[p.weaponId] || SEAL_WEAPONS.seal_pistol;
  ctx.save();
  ctx.translate(p.x, p.y);

  // Drop shadow
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.beginPath();
  ctx.ellipse(0, 13, 19, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.rotate(p.angle);
  if (p.dashTimer > 0) ctx.scale(1.18, 0.84);

  const wiggle = Math.sin(p.walkCycle * 10) * 4;

  // Tail flipper
  ctx.fillStyle = p.hitFlash > 0 ? '#FFFFFF' : '#E2EBF3';
  ctx.strokeStyle = '#14191F';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(-14, -5);
  ctx.lineTo(-26, -9 + wiggle * 0.4);
  ctx.lineTo(-22, 0);
  ctx.lineTo(-26, 9 + wiggle * 0.4);
  ctx.lineTo(-14, 5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Side flippers
  ctx.fillStyle = '#F4F7FA';
  ctx.beginPath();
  ctx.ellipse(wiggle * 0.5, -15, 7, 4.5, -0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(-wiggle * 0.5, 15, 7, 4.5, 0.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Chunky white seal body
  ctx.fillStyle = p.hitFlash > 0 ? '#FEF08A' : '#F4F7FA';
  ctx.beginPath();
  ctx.ellipse(0, 0, 18, 15.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Cyan tactical bandana around neck (Signature Ally Blue!)
  ctx.fillStyle = '#0EA5E9';
  ctx.beginPath();
  ctx.roundRect(-5, -13.5, 10, 27, 4);
  ctx.fill();
  ctx.stroke();

  // Oversized chunky weapon on right side
  ctx.fillStyle = wpn.color;
  ctx.beginPath();
  ctx.roundRect(4, 7, 25, 8, 2.5);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#334155';
  ctx.fillRect(10, 8.5, 11, 5);

  if (p.muzzleFlash > 0) {
    ctx.fillStyle = '#FEF08A';
    ctx.beginPath();
    ctx.arc(33, 11, 7 + p.muzzleFlash * 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Head + mischievous snout + grumpy clever eyes
  ctx.fillStyle = p.hitFlash > 0 ? '#FEF08A' : '#FFFFFF';
  ctx.beginPath();
  ctx.arc(7, 0, 12.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Blue cap visor on top of head
  ctx.fillStyle = '#0284C7';
  ctx.beginPath();
  ctx.arc(4, 0, 11, Math.PI * 0.45, Math.PI * 1.55);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Cute dark seal nose + whiskers
  ctx.fillStyle = '#1E293B';
  ctx.beginPath();
  ctx.ellipse(17, 0, 2.8, 3.6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Clever eyes
  ctx.fillStyle = '#0F172A';
  ctx.beginPath();
  ctx.arc(11.5, -4.5, 2.2, 0, Math.PI * 2);
  ctx.arc(11.5, 4.5, 2.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
  ctx.restore();
}

function drawBlackCatBlak(
  ctx: CanvasRenderingContext2D,
  b: SealWorldRenderState['blak']
) {
  ctx.save();
  ctx.translate(b.x, b.y);

  // Shadow
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath();
  ctx.ellipse(0, 11, 14, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  if (b.overdriveTimer > 0) {
    ctx.strokeStyle = '#FACC15';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 22, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.save();
  ctx.rotate(b.angle);

  // Swishing black tail
  const tailWag = Math.sin(b.walkCycle * 9) * 5;
  ctx.strokeStyle = '#14191F';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-11, 0);
  ctx.quadraticCurveTo(-19, tailWag, -23, tailWag * 0.6);
  ctx.stroke();

  // Compact black cat body
  ctx.fillStyle = '#262B33';
  ctx.strokeStyle = '#0F1317';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(0, 0, 13.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Bright yellow scarf (Signature Blak accent!)
  ctx.fillStyle = '#FACC15';
  ctx.beginPath();
  ctx.roundRect(-4, -12, 8, 24, 3);
  ctx.fill();
  ctx.stroke();

  // Compact blue-grey rifle
  ctx.fillStyle = '#64748B';
  ctx.beginPath();
  ctx.roundRect(3, 6, 20, 5.5, 2);
  ctx.fill();
  ctx.stroke();
  if (b.muzzleFlash > 0) {
    ctx.fillStyle = '#FDE047';
    ctx.beginPath();
    ctx.arc(26, 8.5, 6, 0, Math.PI * 2);
    ctx.fill();
  }

  // Cat head + pointy ears
  ctx.fillStyle = '#1E232A';
  ctx.beginPath();
  ctx.arc(5, 0, 10.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Pointy ears
  ctx.beginPath();
  ctx.moveTo(0, -8);
  ctx.lineTo(-5, -15);
  ctx.lineTo(5, -10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0, 8);
  ctx.lineTo(-5, 15);
  ctx.lineTo(5, 10);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Sharp yellow cat eyes
  ctx.fillStyle = '#FACC15';
  ctx.beginPath();
  ctx.arc(10, -4, 2.2, 0, Math.PI * 2);
  ctx.arc(10, 4, 2.2, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();

  // Tiny "Blak" label
  ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#FACC15';
  ctx.strokeStyle = '#0F1317';
  ctx.lineWidth = 3;
  ctx.strokeText('Blak', 0, -20);
  ctx.fillText('Blak', 0, -20);

  ctx.restore();
}

function drawMafiaEnemy(ctx: CanvasRenderingContext2D, e: MafiaEnemy) {
  ctx.save();
  ctx.translate(e.x, e.y);

  // Shadow
  ctx.fillStyle = 'rgba(0,0,0,0.28)';
  ctx.beginPath();
  ctx.ellipse(0, e.radius * 0.65, e.radius * 0.9, e.radius * 0.5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.rotate(e.angle);

  const mainColor =
    e.hitFlash > 0
      ? '#FFFFFF'
      : e.species === 'wolf_boss'
      ? '#7E22CE'
      : e.species === 'fox'
      ? '#DC2626'
      : '#B91C1C';

  // Body
  ctx.fillStyle = mainColor;
  ctx.strokeStyle = '#14181E';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(0, 0, e.radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Mafia gun
  ctx.fillStyle = '#334155';
  ctx.beginPath();
  ctx.roundRect(4, e.radius * 0.35, e.species === 'wolf_boss' ? 28 : 20, 6.5, 2);
  ctx.fill();
  ctx.stroke();

  // Ears
  ctx.fillStyle = mainColor;
  const earSize = e.species === 'fox' ? 9 : 6;
  ctx.beginPath();
  ctx.arc(-2, -e.radius * 0.72, earSize * 0.65, 0, Math.PI * 2);
  ctx.arc(-2, e.radius * 0.72, earSize * 0.65, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Mexico Sombrero if in Stage 1!
  if (e.sombrero) {
    ctx.fillStyle = '#EAB308';
    ctx.strokeStyle = '#14181E';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, e.radius * 0.92, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#9333EA';
    ctx.beginPath();
    ctx.arc(0, 0, e.radius * 0.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  } else {
    // Angry mafia eyes
    ctx.fillStyle = '#FEF08A';
    ctx.beginPath();
    ctx.arc(e.radius * 0.42, -4, 2.3, 0, Math.PI * 2);
    ctx.arc(e.radius * 0.42, 4, 2.3, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();

  // Level & HP bar
  const bw = e.species === 'wolf_boss' ? 54 : 34;
  ctx.fillStyle = 'rgba(15,20,25,0.85)';
  ctx.fillRect(-bw / 2 - 1, -e.radius - 15, bw + 2, 6);
  ctx.fillStyle = e.species === 'wolf_boss' ? '#A855F7' : '#EF4444';
  ctx.fillRect(-bw / 2, -e.radius - 14, bw * Math.max(0, e.hp / e.maxHp), 4);

  ctx.font = '700 10px "JetBrains Mono", monospace';
  ctx.textAlign = 'center';
  ctx.fillStyle = e.species === 'wolf_boss' ? '#FDE047' : '#FCA5A5';
  ctx.strokeStyle = '#0F1317';
  ctx.lineWidth = 3;
  const tag = e.species === 'wolf_boss' ? `${e.name} Lv.${e.level}` : `Lv.${e.level}`;
  ctx.strokeText(tag, 0, -e.radius - 19);
  ctx.fillText(tag, 0, -e.radius - 19);

  if (e.stunTimer > 0) {
    ctx.fillStyle = '#38BDF8';
    ctx.fillText('CHOÁNG', 0, -e.radius - 31);
  }

  ctx.restore();
}

export function renderSealWorld(
  ctx: CanvasRenderingContext2D,
  cw: number,
  ch: number,
  state: SealWorldRenderState
) {
  ctx.save();
  ctx.fillStyle = '#0E1216';
  ctx.fillRect(0, 0, cw, ch);

  ctx.translate(
    Math.round(cw / 2 - state.cameraX + state.shakeX),
    Math.round(ch / 2 - state.cameraY + state.shakeY)
  );

  // Mode-specific ground palette
  const groundPalette: Record<TestZoneMode, { bg: string; grid: string }> = {
    prison: { bg: '#464D56', grid: 'rgba(15,20,25,0.2)' },
    base: { bg: '#6EA352', grid: 'rgba(30,60,25,0.12)' },
    mexico: { bg: '#E3B06C', grid: 'rgba(140,85,35,0.12)' },
    arena: { bg: '#9F7A52', grid: 'rgba(60,35,15,0.16)' },
  };
  const gp = groundPalette[state.mode];

  ctx.fillStyle = gp.bg;
  ctx.fillRect(0, 0, state.width, state.height);

  // Subtle tile grid
  ctx.strokeStyle = gp.grid;
  ctx.lineWidth = 1;
  for (let gx = 0; gx <= state.width; gx += 80) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, state.height);
    ctx.stroke();
  }
  for (let gy = 0; gy <= state.height; gy += 80) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(state.width, gy);
    ctx.stroke();
  }

  // Mode-specific floor details
  if (state.mode === 'base') {
    // Cozy stone courtyard cross roads
    ctx.fillStyle = '#C9B38C';
    ctx.fillRect(0, state.height / 2 - 55, state.width, 110);
    ctx.fillRect(state.width / 2 - 55, 0, 110, state.height);
  } else if (state.mode === 'mexico') {
    // Dusty road + 3 Sector divider lines with labels!
    ctx.fillStyle = '#D59C57';
    ctx.fillRect(state.width / 2 - 78, 0, 156, state.height);

    const sectors = [
      { y: 1200, label: 'KHU 1: CỔNG XƯƠNG RỒNG · Quái Lv.1-2 (Trần EXP: Lv.3)' },
      { y: 740, label: 'KHU 2: THỊ TRẤN ADOBE · Quái Lv.3-4 (Trần EXP: Lv.5)' },
      { y: 260, label: 'KHU 3: DINH THỰ MAFIA SA MẠC · Boss Sói Lv.5 (Trần EXP: Lv.10)' },
    ];
    for (const sec of sectors) {
      ctx.strokeStyle = 'rgba(120, 53, 15, 0.35)';
      ctx.lineWidth = 3;
      ctx.setLineDash([12, 10]);
      ctx.beginPath();
      ctx.moveTo(40, sec.y);
      ctx.lineTo(state.width - 40, sec.y);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.font = '800 13px "Barlow Condensed", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#5B2A12';
      ctx.fillText(sec.label, state.width / 2, sec.y - 10);
    }
  } else if (state.mode === 'arena') {
    // Circular Arena combat ring
    ctx.strokeStyle = '#6B4F35';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(state.width / 2, state.height / 2, 340, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Outer border wall
  ctx.strokeStyle = '#1E242B';
  ctx.lineWidth = 14;
  ctx.strokeRect(0, 0, state.width, state.height);

  // Base Hub Buildings (5 distinct Duckov-style low-poly buildings!)
  for (const b of state.buildings) {
    const highlighted = state.nearestBuildingId === b.id;
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.26)';
    ctx.fillRect(b.x + 8, b.y + 10, b.w, b.h);

    if (highlighted) {
      ctx.strokeStyle = '#FACC15';
      ctx.lineWidth = 4;
      ctx.strokeRect(b.x - 6, b.y - 6, b.w + 12, b.h + 12);
    }

    // Building base
    ctx.fillStyle = '#E7DEC8';
    ctx.strokeStyle = '#14191F';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(b.x, b.y, b.w, b.h, 12);
    ctx.fill();
    ctx.stroke();

    // Distinct colored roof
    ctx.fillStyle = b.roofColor;
    ctx.beginPath();
    ctx.roundRect(b.x + 8, b.y + 8, b.w - 16, b.h * 0.56, 8);
    ctx.fill();
    ctx.stroke();

    // Accent detail (e.g. AFK golden crate in front of HQ, Gacha dome, etc.)
    ctx.fillStyle = b.accentColor;
    ctx.beginPath();
    ctx.arc(b.x + b.w / 2, b.y + b.h * 0.35, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Building label
    ctx.font = '800 16px "Barlow Condensed", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFFFFF';
    ctx.strokeStyle = '#14191F';
    ctx.lineWidth = 3.5;
    ctx.strokeText(b.name, b.x + b.w / 2, b.y + b.h + 20);
    ctx.fillText(b.name, b.x + b.w / 2, b.y + b.h + 20);

    ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#FDE047';
    ctx.strokeText(b.subtitle, b.x + b.w / 2, b.y + b.h + 35);
    ctx.fillText(b.subtitle, b.x + b.w / 2, b.y + b.h + 35);
    ctx.restore();
  }

  // Getaway Truck in Prison Escape!
  if (state.getawayTruck) {
    const tr = state.getawayTruck;
    ctx.save();
    ctx.translate(tr.x, tr.y);
    const pulse = 0.55 + 0.45 * Math.sin(state.time * 5);
    ctx.fillStyle = tr.active
      ? `rgba(16, 185, 129, ${0.18 + pulse * 0.14})`
      : 'rgba(148, 163, 184, 0.15)';
    ctx.beginPath();
    ctx.arc(0, 0, 74, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = tr.active ? '#10B981' : '#94A3B8';
    ctx.lineWidth = 3;
    ctx.setLineDash([8, 6]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Chunky pickup truck
    ctx.fillStyle = '#0EA5E9';
    ctx.strokeStyle = '#14191F';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(-42, -22, 84, 44, 8);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#BAE6FD';
    ctx.fillRect(6, -15, 18, 30);
    ctx.strokeRect(6, -15, 18, 30);

    ctx.font = '800 15px "Barlow Condensed", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = tr.active ? '#6EE7B7' : '#CBD5E1';
    ctx.strokeStyle = '#0F1317';
    ctx.lineWidth = 3.5;
    const lbl = tr.active ? 'LÊN XE VỀ CĂN CỨ!' : 'HẠ HẾT LÍNH GÁC ĐỂ LÊN XE';
    ctx.strokeText(lbl, 0, -34);
    ctx.fillText(lbl, 0, -34);
    ctx.restore();
  }

  // Obstacles
  for (const ob of state.obstacles) {
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.fillRect(ob.x + 5, ob.y + 6, ob.w, ob.h);

    if (ob.kind === 'adobe') {
      ctx.fillStyle = '#C96A42';
      ctx.strokeStyle = '#1D1410';
      ctx.lineWidth = 3;
      ctx.fillRect(ob.x, ob.y, ob.w, ob.h);
      ctx.strokeRect(ob.x, ob.y, ob.w, ob.h);
      ctx.fillStyle = '#AD5632';
      ctx.fillRect(ob.x + 12, ob.y + 12, ob.w - 24, ob.h - 24);
    } else if (ob.kind === 'cactus') {
      const cx = ob.x + ob.w / 2;
      const cy = ob.y + ob.h / 2;
      ctx.fillStyle = '#4D8B31';
      ctx.strokeStyle = '#14260D';
      ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(cx, cy, ob.w / 2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#65A30D';
      ctx.beginPath();
      ctx.arc(cx - 3, cy - 3, ob.w * 0.25, 0, Math.PI * 2);
      ctx.fill();
    } else if (ob.kind === 'cell_bars') {
      ctx.fillStyle = '#64748B';
      ctx.strokeStyle = '#0F1317';
      ctx.lineWidth = 2.5;
      ctx.fillRect(ob.x, ob.y, ob.w, ob.h);
      ctx.strokeRect(ob.x, ob.y, ob.w, ob.h);
    } else if (ob.kind === 'crate') {
      ctx.fillStyle = '#A16E3F';
      ctx.strokeStyle = '#191410';
      ctx.lineWidth = 2.5;
      ctx.fillRect(ob.x, ob.y, ob.w, ob.h);
      ctx.strokeRect(ob.x, ob.y, ob.w, ob.h);
    } else {
      // Prison wall / fence
      ctx.fillStyle = '#333A42';
      ctx.strokeStyle = '#12161B';
      ctx.lineWidth = 3;
      ctx.fillRect(ob.x, ob.y, ob.w, ob.h);
      ctx.strokeRect(ob.x, ob.y, ob.w, ob.h);
    }
    ctx.restore();
  }

  // Breakable Resource Nodes (Base junk: bush/rock & Mexico scrap metal / plastic)
  for (const n of state.nodes) {
    if (n.respawnTimer > 0) continue;
    ctx.save();
    ctx.translate(n.x, n.y);
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.beginPath();
    ctx.arc(2, 4, 17, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#14191F';
    ctx.lineWidth = 2.4;
    if (n.kind === 'bush') {
      ctx.fillStyle = '#3D8B40';
      ctx.beginPath();
      ctx.arc(0, 0, 17, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (n.kind === 'rock') {
      ctx.fillStyle = '#8B95A1';
      ctx.beginPath();
      ctx.roundRect(-16, -13, 32, 26, 9);
      ctx.fill();
      ctx.stroke();
    } else if (n.kind === 'scrap_metal') {
      ctx.fillStyle = '#64748B';
      ctx.beginPath();
      ctx.roundRect(-16, -14, 32, 28, 5);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#CBD5E1';
      ctx.fillRect(-9, -4, 18, 8);
    } else {
      // plastic_pile
      ctx.fillStyle = '#06B6D4';
      ctx.beginPath();
      ctx.roundRect(-15, -14, 30, 28, 7);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(-6, -6, 12, 12);
    }

    if (n.hp < n.maxHp) {
      ctx.fillStyle = 'rgba(0,0,0,0.8)';
      ctx.fillRect(-15, -24, 30, 5);
      ctx.fillStyle = '#FACC15';
      ctx.fillRect(-14, -23, 28 * (n.hp / n.maxHp), 3);
    }
    ctx.restore();
  }

  // Pickups (Gold, Metal, Plastic, Diamond, EXP)
  for (const pk of state.pickups) {
    ctx.save();
    ctx.translate(pk.x, pk.y + Math.sin(state.time * 6 + pk.x) * 2.5);
    ctx.strokeStyle = '#14191F';
    ctx.lineWidth = 2;
    if (pk.kind === 'gold') {
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(0, 0, 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (pk.kind === 'metal') {
      ctx.fillStyle = '#94A3B8';
      ctx.fillRect(-6, -6, 12, 12);
      ctx.strokeRect(-6, -6, 12, 12);
    } else if (pk.kind === 'plastic') {
      ctx.fillStyle = '#22D3EE';
      ctx.beginPath();
      ctx.arc(0, 0, 6.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    } else if (pk.kind === 'diamond') {
      ctx.fillStyle = '#C084FC';
      ctx.beginPath();
      ctx.moveTo(0, -8);
      ctx.lineTo(7, 0);
      ctx.lineTo(0, 8);
      ctx.lineTo(-7, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      ctx.fillStyle = '#4ADE80';
      ctx.beginPath();
      ctx.arc(0, 0, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Enemies
  for (const e of state.enemies) {
    if (e.hp > 0) drawMafiaEnemy(ctx, e);
  }

  // Companion Black Cat Blak
  drawBlackCatBlak(ctx, state.blak);

  // Hero White Seal
  drawWhiteSeal(ctx, state.player);

  // Bullets
  for (const b of state.bullets) {
    ctx.save();
    ctx.strokeStyle = b.color;
    ctx.lineWidth = b.fromPlayer ? 4 : 3.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(b.x, b.y);
    ctx.lineTo(b.x - b.vx * 0.025, b.y - b.vy * 0.025);
    ctx.stroke();
    ctx.restore();
  }

  // Particles
  for (const pt of state.particles) {
    const alpha = Math.max(0, pt.life / pt.maxLife);
    ctx.save();
    ctx.globalAlpha = alpha;
    if (pt.ring) {
      const grow = 1 - alpha;
      ctx.strokeStyle = pt.color;
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.size * (0.2 + grow * 0.85), 0, Math.PI * 2);
      ctx.stroke();
    } else {
      ctx.fillStyle = pt.color;
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Floating texts
  for (const ft of state.floatTexts) {
    ctx.save();
    ctx.globalAlpha = Math.max(0, ft.life / ft.maxLife);
    ctx.font = '800 14px "Barlow Condensed", sans-serif';
    ctx.textAlign = 'center';
    ctx.strokeStyle = '#0F1317';
    ctx.lineWidth = 3.5;
    ctx.strokeText(ft.text, ft.x, ft.y);
    ctx.fillStyle = ft.color;
    ctx.fillText(ft.text, ft.x, ft.y);
    ctx.restore();
  }

  ctx.restore();

  // Flashing red prison alarm vignette during Prison Prologue!
  if (state.alarmActive) {
    const alarmAlpha = 0.08 + 0.1 * Math.abs(Math.sin(state.time * 5.2));
    ctx.fillStyle = `rgba(220, 38, 38, ${alarmAlpha})`;
    ctx.fillRect(0, 0, cw, ch);
  }
}
