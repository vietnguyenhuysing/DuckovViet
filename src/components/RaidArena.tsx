import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  Backpack,
  Gamepad2,
  Pause,
  Play,
  Shield,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { soundFX } from '../game/audio';
import { createInventoryItem, formatRubles, getItemDef, rollLootItems } from '../game/items';
import { buildRaidMap, BuiltRaidMap } from '../game/maps';
import {
  BulletEntity,
  FloatingTextEntity,
  GrenadeEntity,
  ParticleEntity,
  renderRaidFrame,
} from '../game/raidRenderer';
import {
  InventoryItem,
  LootCrate,
  MapId,
  MapObstacle,
  PlayerProfile,
  RaidSummary,
} from '../game/types';
import { LootSheet } from './LootSheet';
import { MobileControls } from './MobileControls';

interface RaidArenaProps {
  mapId: MapId;
  profile: PlayerProfile;
  onToggleMute: () => void;
  onFinishRaid: (
    summary: RaidSummary,
    remainingMeds: InventoryItem[],
    remainingGrenades: InventoryItem[],
    updatedSafeBox: InventoryItem[]
  ) => void;
}

const SAFE_BOX_CAPACITY = 2;
const EXTRACT_TIME_SEC = 4.0;

function circleRectResolve(
  cx: number,
  cy: number,
  r: number,
  ob: MapObstacle
): { x: number; y: number } {
  const closestX = Math.max(ob.x, Math.min(cx, ob.x + ob.w));
  const closestY = Math.max(ob.y, Math.min(cy, ob.y + ob.h));
  const dx = cx - closestX;
  const dy = cy - closestY;
  const distSq = dx * dx + dy * dy;
  if (distSq < r * r) {
    const dist = Math.sqrt(distSq) || 0.001;
    const overlap = r - dist;
    return { x: cx + (dx / dist) * overlap, y: cy + (dy / dist) * overlap };
  }
  return { x: cx, y: cy };
}

function pointInRect(x: number, y: number, ob: MapObstacle): boolean {
  return x >= ob.x && x <= ob.x + ob.w && y >= ob.y && y <= ob.y + ob.h;
}

function hasLineOfSight(
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  obstacles: MapObstacle[]
): boolean {
  const steps = Math.ceil(Math.hypot(x2 - x1, y2 - y1) / 26);
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    const px = x1 + (x2 - x1) * t;
    const py = y1 + (y2 - y1) * t;
    for (const ob of obstacles) {
      if (ob.blocksVision && pointInRect(px, py, ob)) {
        return false;
      }
    }
  }
  return true;
}

export const RaidArena: React.FC<RaidArenaProps> = ({
  mapId,
  profile,
  onToggleMute,
  onFinishRaid,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mapRef = useRef<BuiltRaidMap>(buildRaidMap(mapId));

  // Equipped stats
  const weaponDefId = profile.loadout.weapon?.defId || 'wpn_pm';
  const weaponDef = getItemDef(weaponDefId);
  const weaponStats = weaponDef.weapon!;
  const armorDef = profile.loadout.armor ? getItemDef(profile.loadout.armor.defId) : null;
  const helmetDef = profile.loadout.helmet ? getItemDef(profile.loadout.helmet.defId) : null;
  const backpackDef = profile.loadout.backpack ? getItemDef(profile.loadout.backpack.defId) : null;
  const backpackCapacity = backpackDef?.backpackSlots ?? 5;
  const maxHp = 100 + (helmetDef?.helmetDefense ?? 0);
  const maxArmorHp = armorDef?.maxArmorHp ?? 0;
  const armorReduction = armorDef?.armorDefense ?? 0;

  // Detect touch device or user preference
  const [touchVisible, setTouchVisible] = useState<boolean>(() => {
    if (profile.showTouchControls === 'always') return true;
    if (profile.showTouchControls === 'off') return false;
    return typeof window !== 'undefined' && ('ontouchstart' in window || window.innerWidth < 1024);
  });

  // React UI state synced cleanly
  const [paused, setPaused] = useState(false);
  const [activeCrateId, setActiveCrateId] = useState<string | null>(null);
  const [showBackpackModal, setShowBackpackModal] = useState(false);
  const [backpack, setBackpack] = useState<InventoryItem[]>([]);
  const [safeBox, setSafeBox] = useState<InventoryItem[]>(() => [...profile.safeBox]);
  const [meds, setMeds] = useState<InventoryItem[]>(() => [...profile.loadout.meds]);
  const [grenadesInv, setGrenadesInv] = useState<InventoryItem[]>(() => [...profile.loadout.grenades]);
  const [hud, setHud] = useState({
    hp: maxHp,
    maxHp,
    armorHp: maxArmorHp,
    maxArmorHp,
    ammo: weaponStats.magSize,
    magSize: weaponStats.magSize,
    isReloading: false,
    isHealing: false,
    staminaRatio: 1,
    timeLeft: mapRef.current.config.durationSec,
    kills: 0,
    nearestCrateId: null as string | null,
    nearestCrateLabel: '',
    extractSecondsLeft: 0,
    extractZoneName: '',
    enemiesAlive: mapRef.current.enemies.length,
    lootValue: 0,
  });

  // Refs mirrored into 60fps loop
  const backpackRef = useRef<InventoryItem[]>(backpack);
  const safeBoxRef = useRef<InventoryItem[]>(safeBox);
  const medsRef = useRef<InventoryItem[]>(meds);
  const grenadesInvRef = useRef<InventoryItem[]>(grenadesInv);
  const pausedRef = useRef<boolean>(false);
  const finishedRef = useRef<boolean>(false);

  useEffect(() => {
    backpackRef.current = backpack;
  }, [backpack]);
  useEffect(() => {
    safeBoxRef.current = safeBox;
  }, [safeBox]);
  useEffect(() => {
    medsRef.current = meds;
  }, [meds]);
  useEffect(() => {
    grenadesInvRef.current = grenadesInv;
  }, [grenadesInv]);
  useEffect(() => {
    pausedRef.current = paused || activeCrateId !== null || showBackpackModal;
  }, [paused, activeCrateId, showBackpackModal]);

  // Input state refs
  const keysRef = useRef<Record<string, boolean>>({});
  const mouseRef = useRef({ x: 0, y: 0, down: false, active: false });
  const moveStickRef = useRef({ x: 0, y: 0, active: false });
  const aimStickRef = useRef({ x: 0, y: 0, active: false, firing: false });

  // Live simulation state ref
  const simRef = useRef({
    px: mapRef.current.playerSpawn.x,
    py: mapRef.current.playerSpawn.y,
    angle: 0,
    hp: maxHp,
    armorHp: maxArmorHp,
    stamina: 100,
    walkCycle: 0,
    rollTimer: 0,
    rollDx: 1,
    rollDy: 0,
    hitFlash: 0,
    muzzleFlash: 0,
    ammo: weaponStats.magSize,
    fireCooldown: 0,
    reloadTimer: 0,
    healTimer: 0,
    healDuration: 0,
    healAmount: 0,
    extractTimer: 0,
    timeElapsed: 0,
    kills: 0,
    bossKilled: false,
    cameraX: mapRef.current.playerSpawn.x,
    cameraY: mapRef.current.playerSpawn.y,
    shakeMag: 0,
    bullets: [] as BulletEntity[],
    grenades: [] as GrenadeEntity[],
    particles: [] as ParticleEntity[],
    floatingTexts: [] as FloatingTextEntity[],
    nearestCrateId: null as string | null,
    nearestCrateLabel: '',
    smokeTick: 0,
  });

  const finishRaidNow = useCallback(
    (outcome: 'extracted' | 'mia' | 'timeout') => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      const sim = simRef.current;
      const keptItems = outcome === 'extracted' ? [...backpackRef.current] : [];
      const lostCount = outcome === 'extracted' ? 0 : backpackRef.current.length;
      const totalVal = [...keptItems, ...safeBoxRef.current].reduce(
        (sum, it) => sum + getItemDef(it.defId).value,
        0
      );
      if (outcome === 'extracted') {
        soundFX.playExtractSuccess();
      } else {
        soundFX.playQuack(0.72);
      }
      onFinishRaid(
        {
          outcome,
          mapId,
          mapName: mapRef.current.config.name,
          durationSec: Math.round(sim.timeElapsed),
          kills: sim.kills,
          bossKilled: sim.bossKilled,
          extractedItems: keptItems,
          safeBoxItems: [...safeBoxRef.current],
          lostItemsCount: lostCount,
          totalValue: totalVal,
        },
        medsRef.current,
        grenadesInvRef.current,
        safeBoxRef.current
      );
    },
    [mapId, onFinishRaid]
  );

  // Player actions callable from keyboard OR touch controls
  const triggerRoll = useCallback(() => {
    const sim = simRef.current;
    if (pausedRef.current || sim.rollTimer > 0 || sim.stamina < 35) return;
    sim.stamina -= 35;
    sim.rollTimer = 0.28;
    const mx = moveStickRef.current.active
      ? moveStickRef.current.x
      : (keysRef.current['KeyD'] || keysRef.current['ArrowRight'] ? 1 : 0) -
        (keysRef.current['KeyA'] || keysRef.current['ArrowLeft'] ? 1 : 0);
    const my = moveStickRef.current.active
      ? moveStickRef.current.y
      : (keysRef.current['KeyS'] || keysRef.current['ArrowDown'] ? 1 : 0) -
        (keysRef.current['KeyW'] || keysRef.current['ArrowUp'] ? 1 : 0);
    if (Math.hypot(mx, my) > 0.1) {
      const len = Math.hypot(mx, my);
      sim.rollDx = mx / len;
      sim.rollDy = my / len;
    } else {
      sim.rollDx = Math.cos(sim.angle);
      sim.rollDy = Math.sin(sim.angle);
    }
    sim.particles.push({
      x: sim.px,
      y: sim.py,
      vx: 0,
      vy: 0,
      life: 0.28,
      maxLife: 0.28,
      size: 26,
      color: 'rgba(255,255,255,0.45)',
      kind: 'ripple',
    });
  }, []);

  const triggerReload = useCallback(() => {
    const sim = simRef.current;
    if (pausedRef.current || sim.reloadTimer > 0 || sim.ammo >= weaponStats.magSize) return;
    sim.reloadTimer = weaponStats.reloadTime;
    soundFX.playReload();
    sim.floatingTexts.push({
      x: sim.px,
      y: sim.py - 28,
      vy: -24,
      text: 'Nạp đạn...',
      color: '#FDE047',
      life: 0.85,
      maxLife: 0.85,
    });
  }, [weaponStats.magSize, weaponStats.reloadTime]);

  const triggerHeal = useCallback(() => {
    const sim = simRef.current;
    if (pausedRef.current || sim.healTimer > 0 || sim.hp >= maxHp || medsRef.current.length === 0) return;
    const medItem = medsRef.current[0];
    const def = getItemDef(medItem.defId);
    sim.healDuration = def.healTime ?? 1.3;
    sim.healTimer = sim.healDuration;
    sim.healAmount = def.healAmount ?? 35;
    setMeds((prev) => prev.slice(1));
    soundFX.playHeal();
    sim.floatingTexts.push({
      x: sim.px,
      y: sim.py - 30,
      vy: -22,
      text: `Đang dùng ${def.shortName}...`,
      color: '#34D399',
      life: 1.0,
      maxLife: 1.0,
    });
  }, [maxHp]);

  const triggerGrenade = useCallback(() => {
    const sim = simRef.current;
    if (pausedRef.current || grenadesInvRef.current.length === 0) return;
    const grnItem = grenadesInvRef.current[0];
    const def = getItemDef(grnItem.defId);
    setGrenadesInv((prev) => prev.slice(1));
    const throwDist = 230;
    const tx = Math.max(40, Math.min(mapRef.current.config.width - 40, sim.px + Math.cos(sim.angle) * throwDist));
    const ty = Math.max(40, Math.min(mapRef.current.config.height - 40, sim.py + Math.sin(sim.angle) * throwDist));
    sim.grenades.push({
      id: `g_${Date.now()}_${Math.random()}`,
      x: sim.px,
      y: sim.py,
      startX: sim.px,
      startY: sim.py,
      targetX: tx,
      targetY: ty,
      elapsed: 0,
      flightTime: 0.55,
      fuseAfterLand: 0.45,
      damage: def.grenadeDamage ?? 110,
      radius: def.grenadeRadius ?? 125,
    });
    soundFX.playQuack(1.15);
  }, []);

  const triggerInteract = useCallback(() => {
    if (pausedRef.current) return;
    const cid = simRef.current.nearestCrateId;
    if (cid) {
      soundFX.playLoot();
      setActiveCrateId(cid);
    }
  }, []);

  // Keyboard & mouse listeners
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      keysRef.current[e.code] = true;
      if (e.code === 'Space' || e.code === 'ShiftLeft') {
        e.preventDefault();
        triggerRoll();
      } else if (e.code === 'KeyR') {
        triggerReload();
      } else if (e.code === 'KeyQ' || e.code === 'Digit1') {
        triggerHeal();
      } else if (e.code === 'KeyG' || e.code === 'Digit2') {
        triggerGrenade();
      } else if (e.code === 'KeyE' || e.code === 'KeyF') {
        if (activeCrateId) {
          setActiveCrateId(null);
        } else {
          triggerInteract();
        }
      } else if (e.code === 'Tab' || e.code === 'KeyB') {
        e.preventDefault();
        if (activeCrateId) {
          setActiveCrateId(null);
        } else {
          setShowBackpackModal((v) => !v);
        }
      } else if (e.code === 'Escape') {
        if (activeCrateId) setActiveCrateId(null);
        else if (showBackpackModal) setShowBackpackModal(false);
        else setPaused((v) => !v);
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keysRef.current[e.code] = false;
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, [activeCrateId, showBackpackModal, triggerGrenade, triggerHeal, triggerInteract, triggerReload, triggerRoll]);

  // Main 60fps simulation + canvas render loop
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();
    let hudSyncAcc = 0;

    const detonateAt = (ex: number, ey: number, radius: number, damage: number) => {
      const sim = simRef.current;
      const map = mapRef.current;
      soundFX.playExplosion();
      sim.shakeMag = Math.max(sim.shakeMag, 14);

      sim.particles.push({
        x: ex,
        y: ey,
        vx: 0,
        vy: 0,
        life: 0.4,
        maxLife: 0.4,
        size: radius,
        color: '#FB923C',
        kind: 'ring',
      });
      for (let i = 0; i < 24; i++) {
        const a = Math.random() * Math.PI * 2;
        const spd = 60 + Math.random() * 210;
        sim.particles.push({
          x: ex,
          y: ey,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd,
          life: 0.35 + Math.random() * 0.35,
          maxLife: 0.7,
          size: 4 + Math.random() * 7,
          color: i % 2 === 0 ? '#F97316' : '#FDE047',
          kind: 'spark',
        });
      }

      // Damage enemies
      for (const enemy of map.enemies) {
        if (enemy.hp <= 0) continue;
        const dist = Math.hypot(enemy.x - ex, enemy.y - ey);
        if (dist <= radius) {
          const dmg = Math.round(damage * (1 - (dist / radius) * 0.55));
          enemy.hp -= dmg;
          enemy.hitFlash = 0.16;
          enemy.alertState = 'combat';
          enemy.alertTimer = 10;
          enemy.lastSeenX = sim.px;
          enemy.lastSeenY = sim.py;
          sim.floatingTexts.push({
            x: enemy.x,
            y: enemy.y - 24,
            vy: -36,
            text: `-${dmg}`,
            color: '#FBBF24',
            life: 0.8,
            maxLife: 0.8,
            scale: 1.2,
          });
          if (enemy.hp <= 0) {
            handleEnemyDefeated(enemy);
          }
        }
      }

      // Damage player if inside blast
      const pDist = Math.hypot(sim.px - ex, sim.py - ey);
      if (pDist <= radius && sim.rollTimer <= 0.08) {
        applyPlayerDamage(Math.round(damage * 0.55 * (1 - (pDist / radius) * 0.5)));
      }

      // Chain-detonate nearby red barrels
      for (const br of map.barrels) {
        if (!br.exploded && Math.hypot(br.x - ex, br.y - ey) <= radius) {
          br.exploded = true;
          detonateAt(br.x, br.y, 138, 120);
        }
      }
    };

    const handleEnemyDefeated = (enemy: (typeof mapRef.current.enemies)[number]) => {
      const sim = simRef.current;
      const map = mapRef.current;
      sim.kills += 1;
      if (enemy.archetype === 'boss') {
        sim.bossKilled = true;
      }
      soundFX.playQuack(enemy.archetype === 'boss' ? 0.65 : 1.25);

      // Burst duck feathers!
      for (let i = 0; i < 12; i++) {
        const a = Math.random() * Math.PI * 2;
        const spd = 40 + Math.random() * 110;
        sim.particles.push({
          x: enemy.x,
          y: enemy.y,
          vx: Math.cos(a) * spd,
          vy: Math.sin(a) * spd,
          life: 0.5 + Math.random() * 0.35,
          maxLife: 0.85,
          size: 3.5 + Math.random() * 2.5,
          color: enemy.featherColor,
          kind: 'feather',
        });
      }

      sim.floatingTexts.push({
        x: enemy.x,
        y: enemy.y - 30,
        vy: -30,
        text: enemy.archetype === 'boss' ? 'HẠ BOSS!' : 'QUẠC!',
        color: enemy.archetype === 'boss' ? '#FACC15' : '#F87171',
        life: 1.0,
        maxLife: 1.0,
        scale: enemy.archetype === 'boss' ? 1.45 : 1.1,
      });

      // Spawn lootable duck bag
      const droppedItems = rollLootItems('duck_bag', map.config.lootQualityBoost);
      if (enemy.archetype === 'boss') {
        droppedItems.unshift(createInventoryItem('val_gold_duck'));
        droppedItems.push(createInventoryItem('wpn_ak'));
      }
      map.crates.push({
        id: `bag_${enemy.id}`,
        x: enemy.x,
        y: enemy.y,
        kind: 'duck_bag',
        label: `Balo ${enemy.name}`,
        items: droppedItems,
        opened: false,
      });
    };

    const applyPlayerDamage = (rawDamage: number) => {
      const sim = simRef.current;
      let dmg = rawDamage;
      if (sim.armorHp > 0 && armorReduction > 0) {
        const absorbed = Math.round(rawDamage * armorReduction);
        const actualAbsorb = Math.min(sim.armorHp, absorbed);
        sim.armorHp -= actualAbsorb;
        dmg = Math.max(2, rawDamage - actualAbsorb);
      }
      sim.hp = Math.max(0, sim.hp - dmg);
      sim.hitFlash = 0.16;
      sim.shakeMag = Math.max(sim.shakeMag, 6);
      soundFX.playHit(true);
      sim.floatingTexts.push({
        x: sim.px,
        y: sim.py - 28,
        vy: -30,
        text: `-${dmg}`,
        color: '#EF4444',
        life: 0.7,
        maxLife: 0.7,
      });
      if (sim.hp <= 0) {
        finishRaidNow('mia');
      }
    };

    const alertNearbyEnemies = (sx: number, sy: number, soundRadius: number) => {
      for (const enemy of mapRef.current.enemies) {
        if (enemy.hp <= 0) continue;
        if (Math.hypot(enemy.x - sx, enemy.y - sy) <= soundRadius) {
          if (enemy.alertState === 'patrol') {
            enemy.alertState = 'suspicious';
          }
          enemy.lastSeenX = sx;
          enemy.lastSeenY = sy;
          enemy.alertTimer = Math.max(enemy.alertTimer, 6.5);
        }
      }
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      const canvas = canvasRef.current;
      if (!canvas) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const cw = window.innerWidth;
      const ch = window.innerHeight;
      if (canvas.width !== Math.floor(cw * dpr) || canvas.height !== Math.floor(ch * dpr)) {
        canvas.width = Math.floor(cw * dpr);
        canvas.height = Math.floor(ch * dpr);
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        rafId = requestAnimationFrame(tick);
        return;
      }

      const sim = simRef.current;
      const map = mapRef.current;

      if (!pausedRef.current && !finishedRef.current) {
        sim.timeElapsed += dt;
        const timeLeft = map.config.durationSec - sim.timeElapsed;
        if (timeLeft <= 0) {
          finishRaidNow('timeout');
        }

        // Cooldowns & timers
        sim.fireCooldown = Math.max(0, sim.fireCooldown - dt);
        sim.hitFlash = Math.max(0, sim.hitFlash - dt);
        sim.muzzleFlash = Math.max(0, sim.muzzleFlash - dt * 8);
        sim.shakeMag = Math.max(0, sim.shakeMag - dt * 28);
        sim.stamina = Math.min(100, sim.stamina + dt * 22);

        if (sim.reloadTimer > 0) {
          sim.reloadTimer -= dt;
          if (sim.reloadTimer <= 0) {
            sim.reloadTimer = 0;
            sim.ammo = weaponStats.magSize;
            soundFX.playReload();
          }
        }

        if (sim.healTimer > 0) {
          sim.healTimer -= dt;
          if (sim.healTimer <= 0) {
            sim.healTimer = 0;
            sim.hp = Math.min(maxHp, sim.hp + sim.healAmount);
            if (sim.healAmount >= 70 && maxArmorHp > 0) {
              sim.armorHp = Math.min(maxArmorHp, sim.armorHp + 20);
            }
            sim.floatingTexts.push({
              x: sim.px,
              y: sim.py - 32,
              vy: -26,
              text: `+${sim.healAmount} HP`,
              color: '#34D399',
              life: 0.9,
              maxLife: 0.9,
            });
          }
        }

        // Player Movement
        let mvx = 0;
        let mvy = 0;
        if (sim.rollTimer > 0) {
          sim.rollTimer -= dt;
          mvx = sim.rollDx;
          mvy = sim.rollDy;
        } else {
          if (moveStickRef.current.active) {
            mvx = moveStickRef.current.x;
            mvy = moveStickRef.current.y;
          } else {
            if (keysRef.current['KeyW'] || keysRef.current['ArrowUp']) mvy -= 1;
            if (keysRef.current['KeyS'] || keysRef.current['ArrowDown']) mvy += 1;
            if (keysRef.current['KeyA'] || keysRef.current['ArrowLeft']) mvx -= 1;
            if (keysRef.current['KeyD'] || keysRef.current['ArrowRight']) mvx += 1;
            const len = Math.hypot(mvx, mvy);
            if (len > 1) {
              mvx /= len;
              mvy /= len;
            }
          }
        }

        const baseSpeed = sim.rollTimer > 0 ? 390 : sim.healTimer > 0 ? 115 : 215;
        sim.px += mvx * baseSpeed * dt;
        sim.py += mvy * baseSpeed * dt;
        if (Math.hypot(mvx, mvy) > 0.1) {
          sim.walkCycle += dt * (sim.rollTimer > 0 ? 2 : 1.3);
        }

        // Clamp map bounds & resolve obstacle collisions
        sim.px = Math.max(24, Math.min(map.config.width - 24, sim.px));
        sim.py = Math.max(24, Math.min(map.config.height - 24, sim.py));
        for (const ob of map.obstacles) {
          if (!ob.blocksMovement) continue;
          const res = circleRectResolve(sim.px, sim.py, 18, ob);
          sim.px = res.x;
          sim.py = res.y;
        }

        // Player Aiming
        if (aimStickRef.current.active && Math.hypot(aimStickRef.current.x, aimStickRef.current.y) > 0.12) {
          sim.angle = Math.atan2(aimStickRef.current.y, aimStickRef.current.x);
        } else if (mouseRef.current.active && !touchVisible) {
          const worldMx = mouseRef.current.x - cw / 2 + sim.cameraX;
          const worldMy = mouseRef.current.y - ch / 2 + sim.cameraY;
          sim.angle = Math.atan2(worldMy - sim.py, worldMx - sim.px);
        } else if (Math.hypot(mvx, mvy) > 0.2 && !aimStickRef.current.active) {
          sim.angle = Math.atan2(mvy, mvx);
        }

        // Player Firing
        const wantsFire =
          (aimStickRef.current.active && aimStickRef.current.firing) ||
          (mouseRef.current.down && !touchVisible);
        if (wantsFire && sim.fireCooldown <= 0 && sim.reloadTimer <= 0 && sim.rollTimer <= 0) {
          if (sim.ammo > 0) {
            sim.ammo -= 1;
            sim.fireCooldown = 1 / weaponStats.fireRate;
            sim.muzzleFlash = 1;
            sim.shakeMag = Math.max(sim.shakeMag, weaponStats.sound === 'shotgun' ? 6 : 2.8);
            soundFX.playShoot(weaponStats.sound);
            alertNearbyEnemies(sim.px, sim.py, 480);

            const muzzleX = sim.px + Math.cos(sim.angle) * (weaponStats.barrelLength + 6);
            const muzzleY = sim.py + Math.sin(sim.angle) * (weaponStats.barrelLength + 6);

            for (let p = 0; p < weaponStats.pellets; p++) {
              const spreadOffset = (Math.random() - 0.5) * weaponStats.spread;
              const shotAng = sim.angle + spreadOffset;
              sim.bullets.push({
                id: `b_${now}_${p}_${Math.random()}`,
                x: muzzleX,
                y: muzzleY,
                vx: Math.cos(shotAng) * weaponStats.bulletSpeed,
                vy: Math.sin(shotAng) * weaponStats.bulletSpeed,
                damage: weaponStats.damage,
                fromPlayer: true,
                life: weaponStats.range / weaponStats.bulletSpeed,
                color: '#FEF08A',
              });
            }

            // Brass shell particle
            const ejectAng = sim.angle + Math.PI / 2 + (Math.random() - 0.5) * 0.5;
            sim.particles.push({
              x: sim.px + Math.cos(sim.angle) * 8,
              y: sim.py + Math.sin(sim.angle) * 8,
              vx: Math.cos(ejectAng) * 65,
              vy: Math.sin(ejectAng) * 65,
              life: 0.35,
              maxLife: 0.35,
              size: 2.3,
              color: '#F59E0B',
              kind: 'shell',
            });

            if (sim.ammo === 0) {
              triggerReload();
            }
          } else {
            triggerReload();
          }
        }

        // Update Grenades
        for (let i = sim.grenades.length - 1; i >= 0; i--) {
          const g = sim.grenades[i];
          g.elapsed += dt;
          const t = Math.min(1, g.elapsed / g.flightTime);
          g.x = g.startX + (g.targetX - g.startX) * t;
          g.y = g.startY + (g.targetY - g.startY) * t;
          if (g.elapsed >= g.flightTime + g.fuseAfterLand) {
            sim.grenades.splice(i, 1);
            detonateAt(g.x, g.y, g.radius, g.damage);
          }
        }

        // Update Bullets
        for (let i = sim.bullets.length - 1; i >= 0; i--) {
          const b = sim.bullets[i];
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          b.life -= dt;
          let remove = b.life <= 0 || b.x < 0 || b.x > map.config.width || b.y < 0 || b.y > map.config.height;

          // Obstacle hit
          if (!remove) {
            for (const ob of map.obstacles) {
              if (ob.blocksBullets && pointInRect(b.x, b.y, ob)) {
                remove = true;
                for (let s = 0; s < 4; s++) {
                  sim.particles.push({
                    x: b.x,
                    y: b.y,
                    vx: (Math.random() - 0.5) * 120,
                    vy: (Math.random() - 0.5) * 120,
                    life: 0.18,
                    maxLife: 0.18,
                    size: 2.5,
                    color: '#E2E8F0',
                    kind: 'spark',
                  });
                }
                break;
              }
            }
          }

          // Exploding Barrel hit
          if (!remove) {
            for (const br of map.barrels) {
              if (!br.exploded && Math.hypot(b.x - br.x, b.y - br.y) <= 17) {
                remove = true;
                br.hp -= b.damage;
                if (br.hp <= 0) {
                  br.exploded = true;
                  detonateAt(br.x, br.y, 138, 125);
                }
                break;
              }
            }
          }

          // Enemy hit
          if (!remove && b.fromPlayer) {
            for (const enemy of map.enemies) {
              if (enemy.hp <= 0) continue;
              if (Math.hypot(b.x - enemy.x, b.y - enemy.y) <= enemy.radius + 4) {
                remove = true;
                enemy.hp -= b.damage;
                enemy.hitFlash = 0.12;
                enemy.alertState = 'combat';
                enemy.alertTimer = 10;
                enemy.lastSeenX = sim.px;
                enemy.lastSeenY = sim.py;
                soundFX.playHit(false);
                sim.floatingTexts.push({
                  x: enemy.x + (Math.random() - 0.5) * 12,
                  y: enemy.y - enemy.radius - 8,
                  vy: -32,
                  text: `-${b.damage}`,
                  color: '#FEF08A',
                  life: 0.55,
                  maxLife: 0.55,
                });
                if (enemy.hp <= 0) {
                  handleEnemyDefeated(enemy);
                }
                break;
              }
            }
          }

          // Player hit
          if (!remove && !b.fromPlayer) {
            if (Math.hypot(b.x - sim.px, b.y - sim.py) <= 17) {
              remove = true;
              if (sim.rollTimer <= 0.08) {
                applyPlayerDamage(b.damage);
              }
            }
          }

          if (remove) {
            sim.bullets.splice(i, 1);
          }
        }

        // Update Enemy Duck AI
        for (const enemy of map.enemies) {
          if (enemy.hp <= 0) continue;
          enemy.hitFlash = Math.max(0, enemy.hitFlash - dt);
          enemy.fireCooldown = Math.max(0, enemy.fireCooldown - dt);
          enemy.quackCooldown = Math.max(0, enemy.quackCooldown - dt);

          const distToPlayer = Math.hypot(sim.px - enemy.x, sim.py - enemy.y);
          const sightRange = enemy.archetype === 'sniper' || enemy.archetype === 'boss' ? 540 : 420;
          const canSee =
            distToPlayer <= sightRange && hasLineOfSight(enemy.x, enemy.y, sim.px, sim.py, map.obstacles);

          if (canSee) {
            if (enemy.alertState !== 'combat' && enemy.quackCooldown <= 0) {
              enemy.quackCooldown = 4.5;
              soundFX.playQuack(enemy.archetype === 'boss' ? 0.72 : 1.0 + Math.random() * 0.2);
              sim.floatingTexts.push({
                x: enemy.x,
                y: enemy.y - enemy.radius - 14,
                vy: -20,
                text: enemy.archetype === 'boss' ? 'QUẠC! ĐỨNG LẠI!' : 'QUẠC!',
                color: '#FBBF24',
                life: 0.9,
                maxLife: 0.9,
              });
            }
            enemy.alertState = 'combat';
            enemy.alertTimer = 7.5;
            enemy.lastSeenX = sim.px;
            enemy.lastSeenY = sim.py;
          } else if (enemy.alertTimer > 0) {
            enemy.alertTimer -= dt;
            if (enemy.alertTimer <= 0) {
              enemy.alertState = 'patrol';
            }
          }

          let targetVx = 0;
          let targetVy = 0;

          if (enemy.alertState === 'combat') {
            const angToPlayer = Math.atan2(sim.py - enemy.y, sim.px - enemy.x);
            enemy.angle = angToPlayer;
            enemy.strafeTimer -= dt;
            if (enemy.strafeTimer <= 0) {
              enemy.strafeTimer = 1.2 + Math.random() * 1.3;
              enemy.strafeDir *= -1;
            }
            const preferredDist =
              enemy.archetype === 'shotgunner' ? 150 : enemy.archetype === 'sniper' ? 360 : 250;

            if (!canSee) {
              const chaseAng = Math.atan2(enemy.lastSeenY - enemy.y, enemy.lastSeenX - enemy.x);
              targetVx = Math.cos(chaseAng) * enemy.speed;
              targetVy = Math.sin(chaseAng) * enemy.speed;
            } else {
              const strafeAng = angToPlayer + (Math.PI / 2) * enemy.strafeDir;
              const radialPush = distToPlayer > preferredDist + 40 ? 0.65 : distToPlayer < preferredDist - 40 ? -0.55 : 0;
              targetVx = (Math.cos(angToPlayer) * radialPush + Math.cos(strafeAng) * 0.72) * enemy.speed;
              targetVy = (Math.sin(angToPlayer) * radialPush + Math.sin(strafeAng) * 0.72) * enemy.speed;

              // Enemy fires at player
              if (enemy.fireCooldown <= 0) {
                const ew = getItemDef(enemy.weaponDefId).weapon!;
                const baseDelay =
                  enemy.archetype === 'boss'
                    ? 0.42
                    : enemy.archetype === 'commando'
                    ? 0.58
                    : enemy.archetype === 'shotgunner'
                    ? 1.25
                    : 0.92;
                enemy.fireCooldown = baseDelay + Math.random() * 0.35;
                soundFX.playShoot(ew.sound);

                const pellets = enemy.archetype === 'shotgunner' ? 4 : 1;
                const enemyDmg =
                  enemy.archetype === 'boss'
                    ? 18
                    : enemy.archetype === 'shotgunner'
                    ? 10
                    : enemy.archetype === 'sniper'
                    ? 24
                    : 13;
                for (let p = 0; p < pellets; p++) {
                  const spread = (Math.random() - 0.5) * (enemy.archetype === 'shotgunner' ? 0.28 : 0.14);
                  const a = angToPlayer + spread;
                  sim.bullets.push({
                    id: `eb_${now}_${enemy.id}_${p}`,
                    x: enemy.x + Math.cos(a) * 20,
                    y: enemy.y + Math.sin(a) * 20,
                    vx: Math.cos(a) * 520,
                    vy: Math.sin(a) * 520,
                    damage: enemyDmg,
                    fromPlayer: false,
                    life: 1.15,
                    color: '#FB7185',
                  });
                }
              }
            }
          } else if (enemy.alertState === 'suspicious') {
            const dx = enemy.lastSeenX - enemy.x;
            const dy = enemy.lastSeenY - enemy.y;
            if (Math.hypot(dx, dy) > 36) {
              const a = Math.atan2(dy, dx);
              enemy.angle = a;
              targetVx = Math.cos(a) * enemy.speed * 0.72;
              targetVy = Math.sin(a) * enemy.speed * 0.72;
            }
          } else {
            // Patrol
            const pt = enemy.patrolPoints[enemy.patrolIndex];
            const dx = pt.x - enemy.x;
            const dy = pt.y - enemy.y;
            if (Math.hypot(dx, dy) < 24) {
              enemy.patrolIndex = (enemy.patrolIndex + 1) % enemy.patrolPoints.length;
            } else {
              const a = Math.atan2(dy, dx);
              enemy.angle = a;
              targetVx = Math.cos(a) * enemy.speed * 0.55;
              targetVy = Math.sin(a) * enemy.speed * 0.55;
            }
          }

          enemy.x = Math.max(24, Math.min(map.config.width - 24, enemy.x + targetVx * dt));
          enemy.y = Math.max(24, Math.min(map.config.height - 24, enemy.y + targetVy * dt));
          if (Math.hypot(targetVx, targetVy) > 10) {
            enemy.walkCycle += dt;
            // Subtle footstep ripple if enemy is close & outside vision cone
            if (distToPlayer < 290 && Math.random() < dt * 2.1) {
              sim.particles.push({
                x: enemy.x,
                y: enemy.y,
                vx: 0,
                vy: 0,
                life: 0.45,
                maxLife: 0.45,
                size: 24,
                color: 'rgba(251, 191, 36, 0.4)',
                kind: 'ripple',
              });
            }
          }

          for (const ob of map.obstacles) {
            if (!ob.blocksMovement) continue;
            const res = circleRectResolve(enemy.x, enemy.y, enemy.radius, ob);
            enemy.x = res.x;
            enemy.y = res.y;
          }
        }

        // Extraction zone check + green smoke emission
        sim.smokeTick += dt;
        if (sim.smokeTick >= 0.16) {
          sim.smokeTick = 0;
          for (const ex of map.extractions) {
            sim.particles.push({
              x: ex.x + (Math.random() - 0.5) * 34,
              y: ex.y + (Math.random() - 0.5) * 34,
              vx: (Math.random() - 0.5) * 18,
              vy: -22 - Math.random() * 18,
              life: 1.1,
              maxLife: 1.1,
              size: 10 + Math.random() * 10,
              color: 'rgba(16, 185, 129, 0.35)',
              kind: 'smoke',
            });
          }
        }

        let inExtractZone: string | null = null;
        for (const ex of map.extractions) {
          if (Math.hypot(sim.px - ex.x, sim.py - ex.y) <= ex.radius) {
            inExtractZone = ex.name;
            break;
          }
        }
        if (inExtractZone) {
          sim.extractTimer += dt;
          if (sim.extractTimer >= EXTRACT_TIME_SEC) {
            finishRaidNow('extracted');
          }
        } else {
          sim.extractTimer = Math.max(0, sim.extractTimer - dt * 2);
        }

        // Nearest interactable crate
        let bestCrate: LootCrate | null = null;
        let bestCrateDist = 76;
        for (const crate of map.crates) {
          if (crate.items.length === 0) continue;
          const d = Math.hypot(crate.x - sim.px, crate.y - sim.py);
          if (d < bestCrateDist) {
            bestCrateDist = d;
            bestCrate = crate;
          }
        }
        sim.nearestCrateId = bestCrate?.id ?? null;
        sim.nearestCrateLabel = bestCrate?.label ?? '';

        // Particles & Floating Texts
        for (let i = sim.particles.length - 1; i >= 0; i--) {
          const p = sim.particles[i];
          p.x += p.vx * dt;
          p.y += p.vy * dt;
          p.vx *= 0.94;
          p.vy *= 0.94;
          p.life -= dt;
          if (p.life <= 0) sim.particles.splice(i, 1);
        }
        for (let i = sim.floatingTexts.length - 1; i >= 0; i--) {
          const ft = sim.floatingTexts[i];
          ft.y += ft.vy * dt;
          ft.life -= dt;
          if (ft.life <= 0) sim.floatingTexts.splice(i, 1);
        }

        // Smooth camera follow
        const camLerp = 1 - Math.exp(-8 * dt);
        sim.cameraX += (sim.px - sim.cameraX) * camLerp;
        sim.cameraY += (sim.py - sim.cameraY) * camLerp;

        // Sync React HUD at ~15Hz
        hudSyncAcc += dt;
        if (hudSyncAcc >= 0.065) {
          hudSyncAcc = 0;
          const totalLootVal = [...backpackRef.current, ...safeBoxRef.current].reduce(
            (sum, it) => sum + getItemDef(it.defId).value,
            0
          );
          setHud({
            hp: Math.ceil(sim.hp),
            maxHp,
            armorHp: Math.ceil(sim.armorHp),
            maxArmorHp,
            ammo: sim.ammo,
            magSize: weaponStats.magSize,
            isReloading: sim.reloadTimer > 0,
            isHealing: sim.healTimer > 0,
            staminaRatio: sim.stamina / 100,
            timeLeft: Math.max(0, Math.ceil(map.config.durationSec - sim.timeElapsed)),
            kills: sim.kills,
            nearestCrateId: sim.nearestCrateId,
            nearestCrateLabel: sim.nearestCrateLabel,
            extractSecondsLeft: inExtractZone ? Math.max(0, EXTRACT_TIME_SEC - sim.extractTimer) : 0,
            extractZoneName: inExtractZone || '',
            enemiesAlive: map.enemies.filter((e) => e.hp > 0).length,
            lootValue: totalLootVal,
          });
        }
      }

      // Render frame
      ctx.save();
      ctx.scale(dpr, dpr);
      const shakeX = sim.shakeMag > 0.2 ? (Math.random() - 0.5) * sim.shakeMag * 2 : 0;
      const shakeY = sim.shakeMag > 0.2 ? (Math.random() - 0.5) * sim.shakeMag * 2 : 0;

      renderRaidFrame(ctx, cw, ch, {
        map,
        player: {
          x: sim.px,
          y: sim.py,
          angle: sim.angle,
          hp: sim.hp,
          maxHp,
          armorHp: sim.armorHp,
          maxArmorHp,
          stamina: sim.stamina,
          walkCycle: sim.walkCycle,
          rollTimer: sim.rollTimer,
          hitFlash: sim.hitFlash,
          muzzleFlash: sim.muzzleFlash,
          weaponDefId,
          hasHelmet: !!helmetDef,
          helmetColor:
            helmetDef?.id === 'hlm_ops'
              ? '#1E293B'
              : helmetDef?.id === 'hlm_steel'
              ? '#4D6143'
              : '#856A48',
          hasArmor: !!armorDef && sim.armorHp > 0,
          hasBackpack: !!backpackDef,
          healingProgress: sim.healTimer > 0 ? 1 - sim.healTimer / sim.healDuration : 0,
          extractProgress: sim.extractTimer > 0 ? Math.min(1, sim.extractTimer / EXTRACT_TIME_SEC) : 0,
        },
        enemies: map.enemies,
        bullets: sim.bullets,
        grenades: sim.grenades,
        particles: sim.particles,
        floatingTexts: sim.floatingTexts,
        nearestCrateId: sim.nearestCrateId,
        cameraX: sim.cameraX,
        cameraY: sim.cameraY,
        shakeX,
        shakeY,
        time: now / 1000,
      });
      ctx.restore();

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [
    armorDef,
    armorReduction,
    backpackDef,
    finishRaidNow,
    helmetDef,
    maxArmorHp,
    maxHp,
    touchVisible,
    triggerReload,
    weaponDefId,
    weaponStats.bulletSpeed,
    weaponStats.damage,
    weaponStats.fireRate,
    weaponStats.magSize,
    weaponStats.pellets,
    weaponStats.range,
    weaponStats.sound,
    weaponStats.spread,
    weaponStats.barrelLength,
  ]);

  // Loot transfer handlers
  const activeCrate = activeCrateId
    ? mapRef.current.crates.find((c) => c.id === activeCrateId) || null
    : null;

  const handleTakeItem = (itemUid: string, toSafeBox: boolean) => {
    if (!activeCrate) return;
    const idx = activeCrate.items.findIndex((it) => it.uid === itemUid);
    if (idx === -1) return;
    const item = activeCrate.items[idx];
    if (toSafeBox) {
      if (safeBox.length >= SAFE_BOX_CAPACITY) return;
      activeCrate.items.splice(idx, 1);
      setSafeBox((prev) => [...prev, item]);
      soundFX.playLoot();
    } else {
      if (backpack.length >= backpackCapacity) return;
      activeCrate.items.splice(idx, 1);
      setBackpack((prev) => [...prev, item]);
      soundFX.playLoot();
    }
  };

  const handleTakeAll = () => {
    if (!activeCrate) return;
    const freePack = backpackCapacity - backpack.length;
    if (freePack <= 0) return;
    const taken = activeCrate.items.splice(0, freePack);
    if (taken.length > 0) {
      setBackpack((prev) => [...prev, ...taken]);
      soundFX.playLoot();
    }
  };

  const handleMoveToSafeBox = (itemUid: string) => {
    if (safeBox.length >= SAFE_BOX_CAPACITY) return;
    const item = backpack.find((i) => i.uid === itemUid);
    if (!item) return;
    setBackpack((prev) => prev.filter((i) => i.uid !== itemUid));
    setSafeBox((prev) => [...prev, item]);
    soundFX.playLoot();
  };

  const handleMoveFromSafeBox = (itemUid: string) => {
    if (backpack.length >= backpackCapacity) return;
    const item = safeBox.find((i) => i.uid === itemUid);
    if (!item) return;
    setSafeBox((prev) => prev.filter((i) => i.uid !== itemUid));
    setBackpack((prev) => [...prev, item]);
  };

  const handleDropBackpackItem = (itemUid: string) => {
    const item = backpack.find((i) => i.uid === itemUid);
    if (!item) return;
    setBackpack((prev) => prev.filter((i) => i.uid !== itemUid));
    if (activeCrate) {
      activeCrate.items.push(item);
    }
  };

  const mins = Math.floor(hud.timeLeft / 60);
  const secs = hud.timeLeft % 60;
  const formattedTime = `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;

  return (
    <div className="relative w-screen h-[100dvh] overflow-hidden bg-[#101411] select-none touch-none">
      {/* Main Fullscreen Game Canvas */}
      <canvas
        ref={canvasRef}
        onMouseMove={(e) => {
          mouseRef.current.x = e.clientX;
          mouseRef.current.y = e.clientY;
          mouseRef.current.active = true;
        }}
        onMouseDown={(e) => {
          if (e.button === 0) {
            soundFX.unlock();
            mouseRef.current.down = true;
          }
        }}
        onMouseUp={() => {
          mouseRef.current.down = false;
        }}
        onMouseLeave={() => {
          mouseRef.current.down = false;
        }}
        className="block w-full h-full cursor-crosshair"
      />

      {/* Compact Top Tactical HUD Strip (<12% viewport height) */}
      <header className="pointer-events-none fixed top-0 left-0 right-0 z-20 px-3 pt-safe pb-2 flex items-start justify-between gap-2">
        {/* Left: HP & Armor bars with explicit numeric counters */}
        <div className="pointer-events-auto bg-[#141815]/85 backdrop-blur-sm border border-[#323D34] rounded-xl px-3 py-2 min-w-[148px] sm:min-w-[190px] shadow-lg">
          <div className="flex items-center justify-between text-[11px] font-mono-num mb-1">
            <span className="font-bold text-emerald-400">HP {hud.hp}/{hud.maxHp}</span>
            {hud.maxArmorHp > 0 && (
              <span className="text-sky-300 flex items-center gap-0.5">
                <Shield className="w-3 h-3" />
                {hud.armorHp}
              </span>
            )}
          </div>
          <div className="w-full h-2 bg-[#252E27] rounded-full overflow-hidden">
            <div
              style={{ width: `${Math.max(0, (hud.hp / hud.maxHp) * 100)}%` }}
              className={`h-full transition-all duration-100 ${
                hud.hp / hud.maxHp < 0.35 ? 'bg-red-500' : 'bg-emerald-500'
              }`}
            />
          </div>
          {hud.maxArmorHp > 0 && (
            <div className="w-full h-1.5 bg-[#252E27] rounded-full overflow-hidden mt-1">
              <div
                style={{ width: `${Math.max(0, (hud.armorHp / hud.maxArmorHp) * 100)}%` }}
                className="h-full bg-sky-400 transition-all duration-100"
              />
            </div>
          )}
          <div className="mt-1.5 flex items-center justify-between text-[11px] text-[#B3BFB0] font-mono-num">
            <span className="truncate max-w-[95px] font-semibold text-[#F3EFE6]">{weaponDef.shortName}</span>
            <span className={hud.isReloading ? 'text-amber-400' : 'text-amber-300 font-bold'}>
              {hud.isReloading ? 'NẠP...' : `${hud.ammo}/${hud.magSize}`}
            </span>
          </div>
        </div>

        {/* Center: Raid Timer & Kill/Loot Metadata */}
        <div className="bg-[#141815]/85 backdrop-blur-sm border border-[#323D34] rounded-xl px-3.5 py-2 text-center shadow-lg">
          <div
            className={`font-mono-num text-base sm:text-lg font-bold leading-none ${
              hud.timeLeft <= 45 ? 'text-red-400' : 'text-[#F3EFE6]'
            }`}
          >
            {formattedTime}
          </div>
          <div className="text-[11px] text-[#9BA899] font-mono-num mt-1 whitespace-nowrap">
            Hạ {hud.kills} · {formatRubles(hud.lootValue)}
          </div>
        </div>

        {/* Right: Quick Action Icons (Backpack, Touch Toggle, Audio, Pause) */}
        <div className="pointer-events-auto flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setShowBackpackModal(true)}
            className="min-w-[42px] min-h-[42px] px-2.5 rounded-xl bg-[#141815]/85 border border-[#323D34] text-[#F3EFE6] flex items-center gap-1.5 hover:bg-[#232B24] shadow-lg"
            aria-label="Mở balo"
          >
            <Backpack className="w-4 h-4 text-amber-400" />
            <span className="font-mono-num text-xs font-bold">
              {backpack.length}/{backpackCapacity}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setTouchVisible((v) => !v)}
            title="Bật/Tắt phím cảm ứng Mobile"
            className={`min-w-[42px] min-h-[42px] rounded-xl border flex items-center justify-center shadow-lg ${
              touchVisible
                ? 'bg-amber-500/20 border-amber-500/70 text-amber-300'
                : 'bg-[#141815]/85 border-[#323D34] text-[#9BA899]'
            }`}
            aria-label="Bật tắt phím cảm ứng"
          >
            <Gamepad2 className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            className="hidden sm:flex min-w-[42px] min-h-[42px] rounded-xl bg-[#141815]/85 border border-[#323D34] text-[#CBD5C9] items-center justify-center shadow-lg"
            aria-label="Âm thanh"
          >
            {profile.muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <button
            type="button"
            onClick={() => setPaused(true)}
            className="min-w-[42px] min-h-[42px] rounded-xl bg-[#141815]/85 border border-[#323D34] text-[#F3EFE6] flex items-center justify-center hover:bg-[#232B24] shadow-lg"
            aria-label="Tạm dừng"
          >
            <Pause className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Extraction Progress Banner */}
      {hud.extractSecondsLeft > 0 && (
        <div className="pointer-events-none fixed top-24 left-1/2 -translate-x-1/2 z-20 w-[min(320px,88vw)] bg-emerald-950/92 border border-emerald-500 rounded-xl px-4 py-2.5 text-center shadow-2xl">
          <p className="font-display text-lg font-bold text-emerald-300 tracking-wide">
            ĐANG RÚT LUI · {hud.extractSecondsLeft.toFixed(1)}s
          </p>
          <p className="text-xs text-emerald-100/80 truncate">{hud.extractZoneName}</p>
          <div className="w-full h-2 bg-emerald-900 rounded-full overflow-hidden mt-2">
            <div
              style={{
                width: `${Math.min(100, ((EXTRACT_TIME_SEC - hud.extractSecondsLeft) / EXTRACT_TIME_SEC) * 100)}%`,
              }}
              className="h-full bg-emerald-400"
            />
          </div>
        </div>
      )}

      {/* Desktop Keyboard Hint Bar when touch controls are hidden */}
      {!touchVisible && (
        <div className="pointer-events-none fixed bottom-4 left-1/2 -translate-x-1/2 z-20 bg-[#141815]/80 border border-[#303A32] rounded-xl px-4 py-2 flex items-center gap-4 text-xs text-[#C5D0C2]">
          <span>WASD Di chuyển</span>
          <span>·</span>
          <span>Chuột Ngắm & Bắn</span>
          <span>·</span>
          <span>Space Lăn</span>
          <span>·</span>
          <span>R Nạp đạn</span>
          <span>·</span>
          <span>Q Hồi máu ({meds.length})</span>
          <span>·</span>
          <span>G Lựu đạn ({grenadesInv.length})</span>
          {hud.nearestCrateId && (
            <>
              <span>·</span>
              <span className="text-amber-400 font-bold">E Mở {hud.nearestCrateLabel}</span>
            </>
          )}
        </div>
      )}

      {/* Mobile Twin-Stick Touch Controls */}
      <MobileControls
        visible={touchVisible}
        onMoveChange={(v) => {
          soundFX.unlock();
          moveStickRef.current = v;
        }}
        onAimChange={(v) => {
          soundFX.unlock();
          aimStickRef.current = v;
        }}
        onRoll={triggerRoll}
        onReload={triggerReload}
        onHeal={triggerHeal}
        onGrenade={triggerGrenade}
        onInteract={triggerInteract}
        canInteract={!!hud.nearestCrateId}
        interactLabel={hud.nearestCrateLabel}
        medCount={meds.length}
        grenadeCount={grenadesInv.length}
        isReloading={hud.isReloading}
        isHealing={hud.isHealing}
        staminaRatio={hud.staminaRatio}
      />

      {/* Loot / Backpack Sheet */}
      {(activeCrate || showBackpackModal) && (
        <LootSheet
          crate={activeCrate}
          backpack={backpack}
          backpackCapacity={backpackCapacity}
          safeBox={safeBox}
          safeBoxCapacity={SAFE_BOX_CAPACITY}
          onTakeItem={handleTakeItem}
          onTakeAll={handleTakeAll}
          onMoveToSafeBox={handleMoveToSafeBox}
          onMoveFromSafeBox={handleMoveFromSafeBox}
          onDropBackpackItem={handleDropBackpackItem}
          onClose={() => {
            setActiveCrateId(null);
            setShowBackpackModal(false);
          }}
        />
      )}

      {/* Pause Modal */}
      {paused && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-[#1B211C] border border-[#38443A] rounded-2xl p-5 space-y-4 shadow-2xl">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#F3EFE6]">Tạm Dừng Chiến Dịch</h2>
              <p className="text-xs text-[#9BA899] mt-0.5">
                {mapRef.current.config.name} · Còn {hud.enemiesAlive} vịt địch trên bản đồ
              </p>
            </div>
            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => setPaused(false)}
                className="w-full min-h-[46px] rounded-xl bg-amber-500 hover:bg-amber-400 text-[#141815] font-bold text-sm flex items-center justify-center gap-2"
              >
                <Play className="w-4 h-4" />
                <span>Tiếp Tục</span>
              </button>
              <button
                type="button"
                onClick={onToggleMute}
                className="w-full min-h-[44px] rounded-xl bg-[#252E27] border border-[#38443A] text-[#F3EFE6] font-medium text-sm flex items-center justify-center gap-2"
              >
                {profile.muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                <span>{profile.muted ? 'Bật Âm Thanh' : 'Tắt Âm Thanh'}</span>
              </button>
              <button
                type="button"
                onClick={() => finishRaidNow('mia')}
                className="w-full min-h-[44px] rounded-xl bg-red-950/60 border border-red-700/60 text-red-200 font-medium text-sm"
              >
                Bỏ Cuộc (Mất Đồ Trong Balo)
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
