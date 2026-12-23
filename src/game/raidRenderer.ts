import { getItemDef } from './items';
import { BuiltRaidMap } from './maps';
import { EnemyDuck, ExplodingBarrel, LootCrate, MapObstacle } from './types';

export interface BulletEntity {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  damage: number;
  fromPlayer: boolean;
  life: number;
  color: string;
}

export interface GrenadeEntity {
  id: string;
  x: number;
  y: number;
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  elapsed: number;
  flightTime: number;
  fuseAfterLand: number;
  damage: number;
  radius: number;
}

export interface ParticleEntity {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  size: number;
  color: string;
  kind: 'spark' | 'smoke' | 'feather' | 'shell' | 'ring' | 'ripple';
}

export interface FloatingTextEntity {
  x: number;
  y: number;
  vy: number;
  text: string;
  color: string;
  life: number;
  maxLife: number;
  scale?: number;
}

export interface PlayerRenderState {
  x: number;
  y: number;
  angle: number;
  hp: number;
  maxHp: number;
  armorHp: number;
  maxArmorHp: number;
  stamina: number;
  walkCycle: number;
  rollTimer: number;
  hitFlash: number;
  muzzleFlash: number;
  weaponDefId: string;
  hasHelmet: boolean;
  helmetColor: string;
  hasArmor: boolean;
  hasBackpack: boolean;
  healingProgress: number; // 0..1
  extractProgress: number; // 0..1
}

export interface RaidRenderSnapshot {
  map: BuiltRaidMap;
  player: PlayerRenderState;
  enemies: EnemyDuck[];
  bullets: BulletEntity[];
  grenades: GrenadeEntity[];
  particles: ParticleEntity[];
  floatingTexts: FloatingTextEntity[];
  nearestCrateId: string | null;
  cameraX: number;
  cameraY: number;
  shakeX: number;
  shakeY: number;
  time: number;
}

function drawDuckCharacter(
  ctx: CanvasRenderingContext2D,
  opts: {
    x: number;
    y: number;
    angle: number;
    radius: number;
    featherColor: string;
    vestColor: string | null;
    helmetColor: string | null;
    hasBackpack: boolean;
    weaponDefId: string;
    walkCycle: number;
    hitFlash: number;
    muzzleFlash?: number;
    isBoss?: boolean;
    isRolling?: boolean;
    hpRatio?: number;
    label?: string;
    alertState?: 'patrol' | 'suspicious' | 'combat';
  }
) {
  const {
    x,
    y,
    angle,
    radius,
    featherColor,
    vestColor,
    helmetColor,
    hasBackpack,
    weaponDefId,
    walkCycle,
    hitFlash,
    muzzleFlash = 0,
    isBoss = false,
    isRolling = false,
    hpRatio,
    label,
    alertState,
  } = opts;

  const wpnDef = getItemDef(weaponDefId);
  const barrelLen = wpnDef.weapon?.barrelLength ?? 22;
  const wpnColor = wpnDef.weapon?.color ?? '#374151';

  ctx.save();
  ctx.translate(x, y);

  // Ground shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.32)';
  ctx.beginPath();
  ctx.ellipse(0, radius * 0.65, radius * 0.95, radius * 0.52, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.rotate(angle);
  if (isRolling) {
    ctx.scale(1.15, 0.85);
  }

  // Animated orange webbed feet
  const step = Math.sin(walkCycle * 9) * 5;
  ctx.fillStyle = '#F97316';
  ctx.strokeStyle = '#141815';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(step - 2, -radius * 0.55, 6, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(-step - 2, radius * 0.55, 6, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Backpack on back (-x direction)
  if (hasBackpack) {
    ctx.fillStyle = '#7C5D3B';
    ctx.strokeStyle = '#141815';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.roundRect(-radius - 7, -radius * 0.62, 11, radius * 1.24, 4);
    ctx.fill();
    ctx.stroke();
  }

  // Cute duck tail feather
  ctx.fillStyle = hitFlash > 0 ? '#FFFFFF' : featherColor;
  ctx.strokeStyle = '#141815';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-radius * 0.75, -5);
  ctx.lineTo(-radius * 1.28, 0);
  ctx.lineTo(-radius * 0.75, 5);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Plump duck body
  ctx.fillStyle = hitFlash > 0 ? '#FFFFFF' : featherColor;
  ctx.strokeStyle = '#141815';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(0, 0, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Tactical Vest
  if (vestColor) {
    ctx.fillStyle = hitFlash > 0 ? '#FECACA' : vestColor;
    ctx.strokeStyle = '#141815';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(-radius * 0.55, -radius * 0.78, radius * 1.05, radius * 1.56, 5);
    ctx.fill();
    ctx.stroke();
  }

  // Weapon held on right wing side
  ctx.fillStyle = wpnColor;
  ctx.strokeStyle = '#141815';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(2, radius * 0.35, barrelLen, 7, 2);
  ctx.fill();
  ctx.stroke();

  // Muzzle flash
  if (muzzleFlash > 0) {
    ctx.fillStyle = '#FEF08A';
    ctx.beginPath();
    ctx.arc(barrelLen + 7, radius * 0.35 + 3.5, 7 + muzzleFlash * 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#F97316';
    ctx.beginPath();
    ctx.arc(barrelLen + 5, radius * 0.35 + 3.5, 4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Duck Beak pointing forward (+x)
  ctx.fillStyle = '#F97316';
  ctx.strokeStyle = '#141815';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(radius * 0.88, 0, radius * 0.45, radius * 0.36, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Duck Head top
  ctx.fillStyle = hitFlash > 0 ? '#FFFFFF' : featherColor;
  ctx.beginPath();
  ctx.arc(2, 0, radius * 0.68, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Helmet if equipped
  if (helmetColor) {
    ctx.fillStyle = helmetColor;
    ctx.strokeStyle = '#141815';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.72, Math.PI * 0.35, Math.PI * 1.65);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Goggles strap on helmet
    ctx.fillStyle = isBoss ? '#FEF08A' : '#334155';
    ctx.fillRect(3, -radius * 0.48, 4.5, radius * 0.96);
  }

  // Fierce eyes
  ctx.fillStyle = '#111827';
  ctx.beginPath();
  ctx.arc(radius * 0.36, -radius * 0.25, 2.3, 0, Math.PI * 2);
  ctx.arc(radius * 0.36, radius * 0.25, 2.3, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();

  // Enemy HP bar & Alert indicator (unrotated above duck)
  if (hpRatio !== undefined && hpRatio < 1) {
    const bw = isBoss ? 48 : 34;
    const bh = 5;
    ctx.fillStyle = 'rgba(15, 20, 16, 0.85)';
    ctx.fillRect(-bw / 2 - 1, -radius - 16, bw + 2, bh + 2);
    ctx.fillStyle = isBoss ? '#F59E0B' : '#EF4444';
    ctx.fillRect(-bw / 2, -radius - 15, bw * Math.max(0, hpRatio), bh);
  }

  if (isBoss && label) {
    ctx.font = '700 11px "Plus Jakarta Sans", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FEF08A';
    ctx.strokeStyle = '#141815';
    ctx.lineWidth = 3;
    ctx.strokeText(label, 0, -radius - 22);
    ctx.fillText(label, 0, -radius - 22);
  }

  if (alertState === 'combat') {
    ctx.font = '800 14px "Barlow Condensed", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#EF4444';
    ctx.fillText('!', 0, -radius - (isBoss ? 35 : 21));
  } else if (alertState === 'suspicious') {
    ctx.font = '800 14px "Barlow Condensed", sans-serif';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FBBF24';
    ctx.fillText('?', 0, -radius - (isBoss ? 35 : 21));
  }

  ctx.restore();
}

function drawObstacle(ctx: CanvasRenderingContext2D, ob: MapObstacle) {
  ctx.save();

  if (ob.kind === 'bush') {
    ctx.fillStyle = 'rgba(20, 42, 22, 0.32)';
    ctx.beginPath();
    ctx.ellipse(ob.x + ob.w / 2, ob.y + ob.h / 2 + 6, ob.w / 2, ob.h / 2.2, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#385C33';
    ctx.strokeStyle = '#1B2D18';
    ctx.lineWidth = 2.5;
    const cx = ob.x + ob.w / 2;
    const cy = ob.y + ob.h / 2;
    for (let i = 0; i < 5; i++) {
      const a = (i / 5) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(a) * 18, cy + Math.sin(a) * 15, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
    ctx.fillStyle = '#4B7744';
    ctx.beginPath();
    ctx.arc(cx, cy, 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    return;
  }

  // Drop shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.28)';
  ctx.fillRect(ob.x + 6, ob.y + 8, ob.w, ob.h);

  if (ob.kind === 'barn') {
    ctx.fillStyle = '#8F3A2F';
    ctx.strokeStyle = '#181412';
    ctx.lineWidth = 3;
    ctx.fillRect(ob.x, ob.y, ob.w, ob.h);
    ctx.strokeRect(ob.x, ob.y, ob.w, ob.h);
    // Roof ridge + corrugated ribs
    ctx.strokeStyle = 'rgba(20,16,14,0.32)';
    ctx.lineWidth = 2;
    for (let rx = ob.x + 18; rx < ob.x + ob.w; rx += 22) {
      ctx.beginPath();
      ctx.moveTo(rx, ob.y + 4);
      ctx.lineTo(rx, ob.y + ob.h - 4);
      ctx.stroke();
    }
    ctx.strokeStyle = '#D9B89C';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(ob.x + 4, ob.y + ob.h / 2);
    ctx.lineTo(ob.x + ob.w - 4, ob.y + ob.h / 2);
    ctx.stroke();
  } else if (ob.kind === 'container_blue' || ob.kind === 'container_orange') {
    ctx.fillStyle = ob.kind === 'container_blue' ? '#2F5773' : '#B2552B';
    ctx.strokeStyle = '#141815';
    ctx.lineWidth = 3;
    ctx.fillRect(ob.x, ob.y, ob.w, ob.h);
    ctx.strokeRect(ob.x, ob.y, ob.w, ob.h);

    ctx.strokeStyle = 'rgba(0,0,0,0.28)';
    ctx.lineWidth = 2;
    if (ob.w >= ob.h) {
      for (let rx = ob.x + 16; rx < ob.x + ob.w - 8; rx += 16) {
        ctx.beginPath();
        ctx.moveTo(rx, ob.y + 5);
        ctx.lineTo(rx, ob.y + ob.h - 5);
        ctx.stroke();
      }
    } else {
      for (let ry = ob.y + 16; ry < ob.y + ob.h - 8; ry += 16) {
        ctx.beginPath();
        ctx.moveTo(ob.x + 5, ry);
        ctx.lineTo(ob.x + ob.w - 5, ry);
        ctx.stroke();
      }
    }
  } else if (ob.kind === 'bunker_wall') {
    ctx.fillStyle = '#5C6560';
    ctx.strokeStyle = '#161A17';
    ctx.lineWidth = 3;
    ctx.fillRect(ob.x, ob.y, ob.w, ob.h);
    ctx.strokeRect(ob.x, ob.y, ob.w, ob.h);
    ctx.fillStyle = '#4B534F';
    ctx.fillRect(ob.x + 12, ob.y + 12, ob.w - 24, ob.h - 24);
    ctx.strokeStyle = '#333B36';
    ctx.lineWidth = 2;
    ctx.strokeRect(ob.x + 12, ob.y + 12, ob.w - 24, ob.h - 24);
  } else if (ob.kind === 'sandbag') {
    ctx.fillStyle = '#B59E78';
    ctx.strokeStyle = '#1A1814';
    ctx.lineWidth = 2.2;
    const horizontal = ob.w >= ob.h;
    const count = Math.max(3, Math.floor((horizontal ? ob.w : ob.h) / 26));
    for (let i = 0; i < count; i++) {
      const bx = horizontal ? ob.x + (i * ob.w) / count : ob.x;
      const by = horizontal ? ob.y : ob.y + (i * ob.h) / count;
      const bw = horizontal ? ob.w / count + 2 : ob.w;
      const bh = horizontal ? ob.h : ob.h / count + 2;
      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, 7);
      ctx.fill();
      ctx.stroke();
    }
  } else {
    // Rock
    ctx.fillStyle = '#737773';
    ctx.strokeStyle = '#1C1E1C';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.roundRect(ob.x, ob.y, ob.w, ob.h, 16);
    ctx.fill();
    ctx.stroke();
  }

  ctx.restore();
}

function drawCrate(ctx: CanvasRenderingContext2D, crate: LootCrate, isHighlighted: boolean, time: number) {
  ctx.save();
  ctx.translate(crate.x, crate.y);

  const isEmpty = crate.items.length === 0;
  const size = crate.kind === 'safe' ? 34 : crate.kind === 'duck_bag' ? 28 : 32;

  // Highlight pulse ring when player is near
  if (isHighlighted && !isEmpty) {
    const pulse = 0.65 + 0.35 * Math.sin(time * 7);
    ctx.strokeStyle = `rgba(250, 204, 21, ${pulse})`;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, size * 0.85 + 5, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Shadow
  ctx.fillStyle = 'rgba(0,0,0,0.3)';
  ctx.fillRect(-size / 2 + 3, -size / 2 + 4, size, size);

  const palette: Record<LootCrate['kind'], { fill: string; trim: string }> = {
    wood: { fill: '#9A6B3F', trim: '#6B4725' },
    weapon: { fill: '#3B4D3B', trim: '#232E23' },
    med: { fill: '#E2E8F0', trim: '#DC2626' },
    safe: { fill: '#475569', trim: '#F59E0B' },
    duck_bag: { fill: '#85653D', trim: '#FBBF24' },
  };
  const colors = palette[crate.kind];

  ctx.globalAlpha = isEmpty ? 0.55 : 1;
  ctx.fillStyle = colors.fill;
  ctx.strokeStyle = '#141815';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.roundRect(-size / 2, -size / 2, size, size, crate.kind === 'duck_bag' ? 9 : 4);
  ctx.fill();
  ctx.stroke();

  if (crate.kind === 'med') {
    ctx.fillStyle = '#DC2626';
    ctx.fillRect(-3, -9, 6, 18);
    ctx.fillRect(-9, -3, 18, 6);
  } else if (crate.kind === 'safe') {
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, 0, 7, 0, Math.PI * 2);
    ctx.stroke();
  } else if (crate.kind === 'weapon') {
    ctx.fillStyle = '#CBD5E1';
    ctx.fillRect(-9, -2.5, 18, 5);
  } else {
    ctx.strokeStyle = colors.trim;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-size / 2 + 4, -size / 2 + 4);
    ctx.lineTo(size / 2 - 4, size / 2 - 4);
    ctx.moveTo(size / 2 - 4, -size / 2 + 4);
    ctx.lineTo(-size / 2 + 4, size / 2 - 4);
    ctx.stroke();
  }

  // Item count dot if not empty
  if (!isEmpty) {
    ctx.fillStyle = crate.kind === 'safe' ? '#FBBF24' : '#F3EFE6';
    ctx.strokeStyle = '#141815';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(size / 2 - 2, -size / 2 + 2, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#141815';
    ctx.font = '700 10px "JetBrains Mono", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(crate.items.length), size / 2 - 2, -size / 2 + 2.5);
  }

  ctx.restore();
}

function drawBarrel(ctx: CanvasRenderingContext2D, barrel: ExplodingBarrel) {
  if (barrel.exploded) return;
  ctx.save();
  ctx.translate(barrel.x, barrel.y);
  ctx.fillStyle = 'rgba(0,0,0,0.32)';
  ctx.beginPath();
  ctx.arc(3, 4, 15, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#C8322B';
  ctx.strokeStyle = '#141815';
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.arc(0, 0, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  ctx.strokeStyle = '#FACC15';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(0, 0, 9.5, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#FACC15';
  ctx.font = '800 11px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('!', 0, 0.5);
  ctx.restore();
}

export function renderRaidFrame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  snap: RaidRenderSnapshot
) {
  const { map, player, enemies, bullets, grenades, particles, floatingTexts, nearestCrateId, cameraX, cameraY, shakeX, shakeY, time } = snap;

  ctx.save();
  ctx.fillStyle = '#101411';
  ctx.fillRect(0, 0, width, height);

  // Camera transform
  ctx.translate(Math.round(width / 2 - cameraX + shakeX), Math.round(height / 2 - cameraY + shakeY));

  // Map ground
  ctx.fillStyle = map.config.groundColor;
  ctx.fillRect(0, 0, map.config.width, map.config.height);

  // Dirt/Concrete roads
  ctx.fillStyle = map.config.accentTerrainColor;
  for (const r of map.roads) {
    ctx.fillRect(r.x, r.y, r.w, r.h);
  }

  // Subtle tactical terrain grid
  ctx.strokeStyle = map.config.gridColor;
  ctx.lineWidth = 1;
  const gridStep = 80;
  for (let gx = 0; gx <= map.config.width; gx += gridStep) {
    ctx.beginPath();
    ctx.moveTo(gx, 0);
    ctx.lineTo(gx, map.config.height);
    ctx.stroke();
  }
  for (let gy = 0; gy <= map.config.height; gy += gridStep) {
    ctx.beginPath();
    ctx.moveTo(0, gy);
    ctx.lineTo(map.config.width, gy);
    ctx.stroke();
  }

  // Map outer border wall
  ctx.strokeStyle = '#1E241F';
  ctx.lineWidth = 14;
  ctx.strokeRect(0, 0, map.config.width, map.config.height);

  // Extraction zones
  for (const ex of map.extractions) {
    ctx.save();
    ctx.translate(ex.x, ex.y);
    const pulse = 0.5 + 0.5 * Math.sin(time * 3.5);
    ctx.fillStyle = `rgba(16, 185, 129, ${0.14 + pulse * 0.1})`;
    ctx.beginPath();
    ctx.arc(0, 0, ex.radius, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = '#10B981';
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 7]);
    ctx.beginPath();
    ctx.arc(0, 0, ex.radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    // Helipad / Extract icon
    ctx.fillStyle = 'rgba(16, 185, 129, 0.9)';
    ctx.font = '800 22px "Barlow Condensed", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('RÚT LUI', 0, -4);
    ctx.font = '600 11px "Plus Jakarta Sans", sans-serif';
    ctx.fillStyle = '#D1FAE5';
    ctx.fillText(ex.name, 0, 16);
    ctx.restore();
  }

  // Solid obstacles (non-bush first)
  for (const ob of map.obstacles) {
    if (ob.kind !== 'bush') {
      drawObstacle(ctx, ob);
    }
  }

  // Loot crates
  for (const crate of map.crates) {
    drawCrate(ctx, crate, crate.id === nearestCrateId, time);
  }

  // Exploding barrels
  for (const barrel of map.barrels) {
    drawBarrel(ctx, barrel);
  }

  // Sound ripples & ground particles
  for (const p of particles) {
    if (p.kind === 'ripple' || p.kind === 'ring') {
      const ratio = 1 - p.life / p.maxLife;
      ctx.save();
      ctx.strokeStyle = p.color;
      ctx.globalAlpha = Math.max(0, 1 - ratio);
      ctx.lineWidth = p.kind === 'ring' ? 4 : 2;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * (0.25 + ratio * 0.85), 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
  }

  // Enemy ducks
  for (const enemy of enemies) {
    if (enemy.hp <= 0) continue;
    drawDuckCharacter(ctx, {
      x: enemy.x,
      y: enemy.y,
      angle: enemy.angle,
      radius: enemy.radius,
      featherColor: enemy.featherColor,
      vestColor: enemy.vestColor,
      helmetColor: enemy.helmetColor,
      hasBackpack: enemy.archetype === 'boss',
      weaponDefId: enemy.weaponDefId,
      walkCycle: enemy.walkCycle,
      hitFlash: enemy.hitFlash,
      isBoss: enemy.archetype === 'boss',
      hpRatio: enemy.hp / enemy.maxHp,
      label: enemy.name,
      alertState: enemy.alertState,
    });
  }

  // Player Duck!
  drawDuckCharacter(ctx, {
    x: player.x,
    y: player.y,
    angle: player.angle,
    radius: 18,
    featherColor: '#FACC15',
    vestColor: player.hasArmor ? '#4D6143' : null,
    helmetColor: player.hasHelmet ? player.helmetColor : null,
    hasBackpack: player.hasBackpack,
    weaponDefId: player.weaponDefId,
    walkCycle: player.walkCycle,
    hitFlash: player.hitFlash,
    muzzleFlash: player.muzzleFlash,
    isRolling: player.rollTimer > 0,
  });

  // Healing or Extraction circular progress arc around player
  if (player.healingProgress > 0) {
    ctx.save();
    ctx.strokeStyle = '#34D399';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(player.x, player.y, 28, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * player.healingProgress);
    ctx.stroke();
    ctx.restore();
  }
  if (player.extractProgress > 0) {
    ctx.save();
    ctx.strokeStyle = '#10B981';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(player.x, player.y, 34, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * player.extractProgress);
    ctx.stroke();
    ctx.restore();
  }

  // Bushes rendered slightly transparent over ducks for tactical stealth feel
  ctx.save();
  ctx.globalAlpha = 0.85;
  for (const ob of map.obstacles) {
    if (ob.kind === 'bush') {
      drawObstacle(ctx, ob);
    }
  }
  ctx.restore();

  // Grenades in flight
  for (const g of grenades) {
    const t = Math.min(1, g.elapsed / g.flightTime);
    const arcHeight = Math.sin(t * Math.PI) * 34;
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.beginPath();
    ctx.ellipse(g.x, g.y + 4, 6, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#4D7C0F';
    ctx.strokeStyle = '#141815';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(g.x, g.y - arcHeight, 6.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Blinking danger ring once landed
    if (t >= 1) {
      const blink = Math.sin(time * 28) > 0;
      ctx.strokeStyle = blink ? 'rgba(239, 68, 68, 0.7)' : 'rgba(250, 204, 21, 0.45)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(g.x, g.y, g.radius * 0.45, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Bullets with luminous tracer trails
  for (const b of bullets) {
    ctx.save();
    ctx.strokeStyle = b.color;
    ctx.lineWidth = b.fromPlayer ? 3.2 : 2.8;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(b.x, b.y);
    ctx.lineTo(b.x - b.vx * 0.025, b.y - b.vy * 0.025);
    ctx.stroke();
    ctx.restore();
  }

  // Particles (sparks, smoke, feathers, brass shells)
  for (const p of particles) {
    if (p.kind === 'ripple' || p.kind === 'ring') continue;
    const alpha = Math.max(0, p.life / p.maxLife);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Floating combat texts
  for (const ft of floatingTexts) {
    const alpha = Math.max(0, ft.life / ft.maxLife);
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.font = `800 ${Math.round(14 * (ft.scale || 1))}px "Barlow Condensed", sans-serif`;
    ctx.textAlign = 'center';
    ctx.strokeStyle = '#141815';
    ctx.lineWidth = 3;
    ctx.strokeText(ft.text, ft.x, ft.y);
    ctx.fillStyle = ft.color;
    ctx.fillText(ft.text, ft.x, ft.y);
    ctx.restore();
  }

  // Subtle tactical vision cone darkening outside forward arc (keeps terrain readable while feeling tactical!)
  ctx.save();
  ctx.translate(player.x, player.y);
  const coneHalfAngle = 1.05; // ~120 deg field of view
  ctx.fillStyle = 'rgba(10, 14, 11, 0.34)';
  ctx.beginPath();
  ctx.arc(0, 0, Math.max(width, height) * 1.2, player.angle + coneHalfAngle, player.angle - coneHalfAngle + Math.PI * 2);
  ctx.arc(0, 0, 145, player.angle - coneHalfAngle + Math.PI * 2, player.angle + coneHalfAngle, true);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.restore();

  // === SCREEN-SPACE DIRECTIONAL EXTRACTION COMPASS INDICATOR ===
  let nearestEx = map.extractions[0];
  let nearestDist = Infinity;
  for (const ex of map.extractions) {
    const d = Math.hypot(ex.x - player.x, ex.y - player.y);
    if (d < nearestDist) {
      nearestDist = d;
      nearestEx = ex;
    }
  }
  if (nearestEx && nearestDist > 160) {
    const screenX = width / 2 + (nearestEx.x - cameraX);
    const screenY = height / 2 + (nearestEx.y - cameraY);
    const margin = 56;
    const isOffscreen =
      screenX < margin || screenX > width - margin || screenY < margin + 32 || screenY > height - margin - 40;
    if (isOffscreen) {
      const ang = Math.atan2(nearestEx.y - player.y, nearestEx.x - player.x);
      const maxRx = width / 2 - 48;
      const maxRy = height / 2 - 86;
      const ix = width / 2 + Math.cos(ang) * Math.min(maxRx, Math.abs(maxRy / Math.sin(ang || 0.001)));
      const iy = height / 2 + Math.sin(ang) * Math.min(maxRy, Math.abs(maxRx / Math.cos(ang || 0.001)));
      const cx = Math.max(46, Math.min(width - 46, ix));
      const cy = Math.max(78, Math.min(height - 96, iy));

      ctx.save();
      ctx.translate(cx, cy);
      ctx.fillStyle = 'rgba(16, 185, 129, 0.92)';
      ctx.strokeStyle = '#0B120E';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(0, 0, 17, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.save();
      ctx.rotate(ang);
      ctx.fillStyle = '#0B120E';
      ctx.beginPath();
      ctx.moveTo(8, 0);
      ctx.lineTo(-4, -5);
      ctx.lineTo(-4, 5);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      const meters = Math.round(nearestDist / 16);
      ctx.font = '700 11px "JetBrains Mono", monospace';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#D1FAE5';
      ctx.strokeStyle = '#0B120E';
      ctx.lineWidth = 3;
      ctx.strokeText(`${meters}m`, 0, 29);
      ctx.fillText(`${meters}m`, 0, 29);
      ctx.restore();
    }
  }
}
