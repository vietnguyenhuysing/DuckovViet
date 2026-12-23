import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Car,
  Clock,
  Crosshair,
  Diamond,
  Gamepad2,
  Hammer,
  Home,
  RotateCcw,
  Sparkles,
  Swords,
  Volume2,
  VolumeX,
  Wind,
  X,
  Zap,
} from 'lucide-react';
import { soundFX } from '../game/audio';
import {
  BaseBuilding,
  MafiaEnemy,
  renderSealWorld,
  ResourceNode,
  SimBullet,
  SimFloatText,
  SimObstacle,
  SimParticle,
  LootPickup,
} from '../game/sealRenderer';
import {
  BuildingKind,
  expNeededForLevel,
  GACHA_SKILLS,
  getWeaponDamage,
  loadSealProfile,
  resetSealProfile,
  saveSealProfile,
  SEAL_WEAPONS,
  SealProfileState,
  TestZoneMode,
} from '../game/sealTypes';

interface SealGameplayTestbedProps {
  onBackToArtBible: () => void;
}

function resolveCircleRect(cx: number, cy: number, r: number, ob: { x: number; y: number; w: number; h: number }) {
  const kx = Math.max(ob.x, Math.min(cx, ob.x + ob.w));
  const ky = Math.max(ob.y, Math.min(cy, ob.y + ob.h));
  const dx = cx - kx;
  const dy = cy - ky;
  const d2 = dx * dx + dy * dy;
  if (d2 < r * r) {
    const d = Math.sqrt(d2) || 0.001;
    return { x: cx + (dx / d) * (r - d), y: cy + (dy / d) * (r - d) };
  }
  return { x: cx, y: cy };
}

function buildZoneData(mode: TestZoneMode): {
  width: number;
  height: number;
  spawn: { x: number; y: number };
  obstacles: SimObstacle[];
  buildings: BaseBuilding[];
  nodes: ResourceNode[];
  enemies: MafiaEnemy[];
  getawayTruck: { x: number; y: number; active: boolean } | null;
} {
  if (mode === 'prison') {
    return {
      width: 1200,
      height: 820,
      spawn: { x: 170, y: 410 },
      obstacles: [
        { id: 'p1', x: 100, y: 210, w: 220, h: 28, kind: 'cell_bars', blocksBullets: true },
        { id: 'p2', x: 100, y: 580, w: 220, h: 28, kind: 'cell_bars', blocksBullets: true },
        { id: 'p3', x: 460, y: 240, w: 68, h: 68, kind: 'crate', blocksBullets: true },
        { id: 'p4', x: 640, y: 490, w: 68, h: 68, kind: 'crate', blocksBullets: true },
        { id: 'p5', x: 860, y: 220, w: 32, h: 170, kind: 'prison_wall', blocksBullets: true },
        { id: 'p6', x: 860, y: 510, w: 32, h: 170, kind: 'prison_wall', blocksBullets: true },
      ],
      buildings: [],
      nodes: [
        { id: 'pn1', x: 540, y: 180, kind: 'scrap_metal', hp: 35, maxHp: 35, respawnTimer: 0 },
        { id: 'pn2', x: 760, y: 610, kind: 'plastic_pile', hp: 35, maxHp: 35, respawnTimer: 0 },
      ],
      enemies: [
        {
          id: 'pe1',
          species: 'weasel',
          name: 'Chồn Gác Ngục',
          x: 560,
          y: 350,
          angle: Math.PI,
          hp: 55,
          maxHp: 55,
          level: 1,
          sectorCapLevel: 5,
          speed: 95,
          fireCooldown: 1.0,
          hitFlash: 0,
          walkCycle: 0,
          radius: 16,
          sombrero: false,
          stunTimer: 0,
        },
        {
          id: 'pe2',
          species: 'weasel',
          name: 'Chồn Gác Ngục',
          x: 690,
          y: 260,
          angle: Math.PI,
          hp: 55,
          maxHp: 55,
          level: 1,
          sectorCapLevel: 5,
          speed: 98,
          fireCooldown: 1.2,
          hitFlash: 0,
          walkCycle: 0,
          radius: 16,
          sombrero: false,
          stunTimer: 0,
        },
        {
          id: 'pe3',
          species: 'fox',
          name: 'Cáo Xạ Thủ Mafia',
          x: 780,
          y: 440,
          angle: Math.PI,
          hp: 70,
          maxHp: 70,
          level: 1,
          sectorCapLevel: 5,
          speed: 105,
          fireCooldown: 1.1,
          hitFlash: 0,
          walkCycle: 0,
          radius: 17,
          sombrero: false,
          stunTimer: 0,
        },
      ],
      getawayTruck: { x: 1045, y: 410, active: false },
    };
  }

  if (mode === 'base') {
    return {
      width: 1280,
      height: 920,
      spawn: { x: 640, y: 460 },
      obstacles: [],
      buildings: [
        { id: 'hq', name: 'Nhà Chính', subtitle: 'Rương AFK & Hồi Máu', x: 200, y: 130, w: 190, h: 125, roofColor: '#0EA5E9', accentColor: '#FACC15' },
        { id: 'forge', name: 'Nhà Rèn', subtitle: 'Cường Hóa Súng', x: 890, y: 130, w: 190, h: 125, roofColor: '#EA580C', accentColor: '#CBD5E1' },
        { id: 'gacha', name: 'Nhà Gacha', subtitle: 'Quay Súng & Skill', x: 180, y: 630, w: 190, h: 125, roofColor: '#14B8A6', accentColor: '#FACC15' },
        { id: 'arena', name: 'Đấu Trường Arena', subtitle: 'Đấu Trùm Kiếm KC', x: 545, y: 675, w: 190, h: 125, roofColor: '#9333EA', accentColor: '#F43F5E' },
        { id: 'garage', name: 'Nhà Xe', subtitle: 'Đi Màn 1: Mexico', x: 900, y: 630, w: 195, h: 125, roofColor: '#475569', accentColor: '#38BDF8' },
      ],
      nodes: [
        { id: 'bn1', x: 470, y: 240, kind: 'bush', hp: 25, maxHp: 25, respawnTimer: 0 },
        { id: 'bn2', x: 780, y: 260, kind: 'rock', hp: 30, maxHp: 30, respawnTimer: 0 },
        { id: 'bn3', x: 350, y: 460, kind: 'rock', hp: 30, maxHp: 30, respawnTimer: 0 },
        { id: 'bn4', x: 920, y: 440, kind: 'bush', hp: 25, maxHp: 25, respawnTimer: 0 },
        { id: 'bn5', x: 440, y: 610, kind: 'scrap_metal', hp: 35, maxHp: 35, respawnTimer: 0 },
        { id: 'bn6', x: 820, y: 580, kind: 'plastic_pile', hp: 35, maxHp: 35, respawnTimer: 0 },
      ],
      enemies: [],
      getawayTruck: null,
    };
  }

  if (mode === 'arena') {
    return {
      width: 960,
      height: 860,
      spawn: { x: 480, y: 660 },
      obstacles: [
        { id: 'a1', x: 290, y: 390, w: 64, h: 64, kind: 'crate', blocksBullets: true },
        { id: 'a2', x: 606, y: 390, w: 64, h: 64, kind: 'crate', blocksBullets: true },
      ],
      buildings: [],
      nodes: [],
      enemies: [
        {
          id: 'aboss',
          species: 'wolf_boss',
          name: 'Trùm Sói Arena',
          x: 480,
          y: 230,
          angle: Math.PI / 2,
          hp: 340,
          maxHp: 340,
          level: 4,
          sectorCapLevel: 99,
          speed: 122,
          fireCooldown: 0.9,
          hitFlash: 0,
          walkCycle: 0,
          radius: 25,
          sombrero: false,
          stunTimer: 0,
        },
        {
          id: 'aadd1',
          species: 'fox',
          name: 'Cáo Hộ Vệ',
          x: 340,
          y: 250,
          angle: Math.PI / 2,
          hp: 95,
          maxHp: 95,
          level: 3,
          sectorCapLevel: 99,
          speed: 108,
          fireCooldown: 1.2,
          hitFlash: 0,
          walkCycle: 0,
          radius: 17,
          sombrero: false,
          stunTimer: 0,
        },
        {
          id: 'aadd2',
          species: 'fox',
          name: 'Cáo Hộ Vệ',
          x: 620,
          y: 250,
          angle: Math.PI / 2,
          hp: 95,
          maxHp: 95,
          level: 3,
          sectorCapLevel: 99,
          speed: 108,
          fireCooldown: 1.2,
          hitFlash: 0,
          walkCycle: 0,
          radius: 17,
          sombrero: false,
          stunTimer: 0,
        },
      ],
      getawayTruck: null,
    };
  }

  // Stage 1: Mexico Desert (3 Vertical Sectors from Bottom -> Top!)
  return {
    width: 1120,
    height: 1680,
    spawn: { x: 560, y: 1520 },
    obstacles: [
      // Sector 1 Adobe + Cacti
      { id: 'm1', x: 140, y: 1280, w: 180, h: 120, kind: 'adobe', blocksBullets: true },
      { id: 'm2', x: 780, y: 1270, w: 185, h: 120, kind: 'adobe', blocksBullets: true },
      { id: 'mc1', x: 380, y: 1390, w: 38, h: 38, kind: 'cactus', blocksBullets: true },
      { id: 'mc2', x: 700, y: 1430, w: 38, h: 38, kind: 'cactus', blocksBullets: true },
      // Sector 2 Town Adobe + Crates
      { id: 'm3', x: 180, y: 840, w: 210, h: 125, kind: 'adobe', blocksBullets: true },
      { id: 'm4', x: 730, y: 820, w: 210, h: 130, kind: 'adobe', blocksBullets: true },
      { id: 'm5', x: 510, y: 980, w: 74, h: 52, kind: 'crate', blocksBullets: true },
      { id: 'mc3', x: 430, y: 780, w: 38, h: 38, kind: 'cactus', blocksBullets: true },
      // Sector 3 Mafia Hacienda
      { id: 'm6', x: 150, y: 360, w: 200, h: 120, kind: 'adobe', blocksBullets: true },
      { id: 'm7', x: 770, y: 360, w: 200, h: 120, kind: 'adobe', blocksBullets: true },
      { id: 'm8', x: 490, y: 540, w: 140, h: 40, kind: 'crate', blocksBullets: true },
    ],
    buildings: [],
    nodes: [
      { id: 'mn1', x: 350, y: 1240, kind: 'scrap_metal', hp: 35, maxHp: 35, respawnTimer: 0 },
      { id: 'mn2', x: 740, y: 1220, kind: 'plastic_pile', hp: 35, maxHp: 35, respawnTimer: 0 },
      { id: 'mn3', x: 260, y: 1040, kind: 'plastic_pile', hp: 35, maxHp: 35, respawnTimer: 0 },
      { id: 'mn4', x: 860, y: 1020, kind: 'scrap_metal', hp: 35, maxHp: 35, respawnTimer: 0 },
      { id: 'mn5', x: 360, y: 620, kind: 'scrap_metal', hp: 40, maxHp: 40, respawnTimer: 0 },
      { id: 'mn6', x: 770, y: 610, kind: 'plastic_pile', hp: 40, maxHp: 40, respawnTimer: 0 },
    ],
    enemies: [
      // Sector 1 (Lv 1-2, Cap Lv 3)
      { id: 'me1', species: 'weasel', name: 'Chồn Sa Mạc', x: 420, y: 1120, angle: Math.PI / 2, hp: 65, maxHp: 65, level: 1, sectorCapLevel: 3, speed: 100, fireCooldown: 1.0, hitFlash: 0, walkCycle: 0, radius: 16, sombrero: true, stunTimer: 0 },
      { id: 'me2', species: 'weasel', name: 'Chồn Sa Mạc', x: 670, y: 1090, angle: Math.PI / 2, hp: 65, maxHp: 65, level: 2, sectorCapLevel: 3, speed: 104, fireCooldown: 1.1, hitFlash: 0, walkCycle: 0, radius: 16, sombrero: true, stunTimer: 0 },
      { id: 'me3', species: 'fox', name: 'Cáo Súng Trường', x: 560, y: 1030, angle: Math.PI / 2, hp: 82, maxHp: 82, level: 2, sectorCapLevel: 3, speed: 108, fireCooldown: 1.2, hitFlash: 0, walkCycle: 0, radius: 17, sombrero: true, stunTimer: 0 },
      // Sector 2 (Lv 3-4, Cap Lv 5)
      { id: 'me4', species: 'weasel', name: 'Chồn Đột Kích', x: 390, y: 690, angle: Math.PI / 2, hp: 95, maxHp: 95, level: 3, sectorCapLevel: 5, speed: 112, fireCooldown: 0.95, hitFlash: 0, walkCycle: 0, radius: 16, sombrero: true, stunTimer: 0 },
      { id: 'me5', species: 'fox', name: 'Cáo Mafia Mexico', x: 710, y: 680, angle: Math.PI / 2, hp: 115, maxHp: 115, level: 4, sectorCapLevel: 5, speed: 115, fireCooldown: 1.0, hitFlash: 0, walkCycle: 0, radius: 17, sombrero: true, stunTimer: 0 },
      { id: 'me6', species: 'fox', name: 'Cáo Mafia Mexico', x: 560, y: 620, angle: Math.PI / 2, hp: 115, maxHp: 115, level: 4, sectorCapLevel: 5, speed: 115, fireCooldown: 1.05, hitFlash: 0, walkCycle: 0, radius: 17, sombrero: true, stunTimer: 0 },
      // Sector 3 (Lv 5 + Boss, Cap Lv 10)
      { id: 'me7', species: 'fox', name: 'Cận Vệ Trùm', x: 420, y: 240, angle: Math.PI / 2, hp: 130, maxHp: 130, level: 5, sectorCapLevel: 10, speed: 118, fireCooldown: 0.9, hitFlash: 0, walkCycle: 0, radius: 17, sombrero: true, stunTimer: 0 },
      { id: 'me8', species: 'fox', name: 'Cận Vệ Trùm', x: 700, y: 240, angle: Math.PI / 2, hp: 130, maxHp: 130, level: 5, sectorCapLevel: 10, speed: 118, fireCooldown: 0.9, hitFlash: 0, walkCycle: 0, radius: 17, sombrero: true, stunTimer: 0 },
      { id: 'mboss', species: 'wolf_boss', name: 'Trùm Sói Sombrero', x: 560, y: 185, angle: Math.PI / 2, hp: 360, maxHp: 360, level: 5, sectorCapLevel: 10, speed: 122, fireCooldown: 0.78, hitFlash: 0, walkCycle: 0, radius: 25, sombrero: true, stunTimer: 0 },
    ],
    getawayTruck: null,
  };
}

export const SealGameplayTestbed: React.FC<SealGameplayTestbedProps> = ({
  onBackToArtBible,
}) => {
  const [profile, setProfile] = useState<SealProfileState>(() => loadSealProfile());
  const [mode, setMode] = useState<TestZoneMode>(() =>
    loadSealProfile().prisonEscaped ? 'base' : 'prison'
  );
  const [activeBuildingModal, setActiveBuildingModal] = useState<BuildingKind | null>(null);
  const [muted, setMuted] = useState(false);
  const [touchVisible, setTouchVisible] = useState<boolean>(
    () => typeof window !== 'undefined' && ('ontouchstart' in window || window.innerWidth < 1024)
  );
  const [gachaBanner, setGachaBanner] = useState<string | null>(null);
  const [storyTip, setStoryTip] = useState<string>(
    'Mèo Đen Blak vừa mở phòng giam! Còi báo động vang lên — bắn hạ lính gác Mafia rồi chạy ra xe bán tải bên phải!'
  );

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const profileRef = useRef(profile);
  const modeRef = useRef(mode);
  const modalOpenRef = useRef(false);

  useEffect(() => {
    profileRef.current = profile;
    saveSealProfile(profile);
  }, [profile]);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    modalOpenRef.current = activeBuildingModal !== null;
  }, [activeBuildingModal]);

  // Passive AFK accumulation every 4 seconds
  useEffect(() => {
    const id = window.setInterval(() => {
      setProfile((prev) => ({
        ...prev,
        afkStoredGold: Math.min(1200, prev.afkStoredGold + 4),
        afkStoredExp: Math.min(600, prev.afkStoredExp + 2),
        afkLastTickMs: Date.now(),
      }));
    }, 4000);
    return () => clearInterval(id);
  }, []);

  const [hud, setHud] = useState({
    hp: 120,
    maxHp: 120,
    skillCooldown: 0,
    nearestBuildingId: null as BuildingKind | null,
    enemiesLeft: 3,
    stageCleared: false,
  });

  // Live world simulation ref
  const worldRef = useRef({
    ...buildZoneData(profile.prisonEscaped ? 'base' : 'prison'),
    px: 170,
    py: 410,
    angle: 0,
    hp: 120,
    maxHp: 120,
    walkCycle: 0,
    hitFlash: 0,
    dashTimer: 0,
    dashCd: 0,
    dashDx: 1,
    dashDy: 0,
    fireCd: 0,
    muzzleFlash: 0,
    skillCd: 0,
    blakX: 130,
    blakY: 430,
    blakAngle: 0,
    blakFireCd: 0,
    blakOverdrive: 0,
    blakMuzzle: 0,
    blakWalk: 0,
    cameraX: 170,
    cameraY: 410,
    shakeMag: 0,
    bullets: [] as SimBullet[],
    pickups: [] as LootPickup[],
    particles: [] as SimParticle[],
    floatTexts: [] as SimFloatText[],
    nearestBuildingId: null as BuildingKind | null,
    stageCleared: false,
  });

  const switchMode = useCallback((nextMode: TestZoneMode) => {
    const built = buildZoneData(nextMode);
    const maxHp = 110 + (profileRef.current.level - 1) * 18;
    worldRef.current = {
      ...built,
      px: built.spawn.x,
      py: built.spawn.y,
      angle: nextMode === 'mexico' || nextMode === 'arena' ? -Math.PI / 2 : 0,
      hp: maxHp,
      maxHp,
      walkCycle: 0,
      hitFlash: 0,
      dashTimer: 0,
      dashCd: 0,
      dashDx: 1,
      dashDy: 0,
      fireCd: 0,
      muzzleFlash: 0,
      skillCd: 0,
      blakX: built.spawn.x - 42,
      blakY: built.spawn.y + 18,
      blakAngle: 0,
      blakFireCd: 0.4,
      blakOverdrive: 0,
      blakMuzzle: 0,
      blakWalk: 0,
      cameraX: built.spawn.x,
      cameraY: built.spawn.y,
      shakeMag: 0,
      bullets: [],
      pickups: [],
      particles: [],
      floatTexts: [],
      nearestBuildingId: null,
      stageCleared: false,
    };
    setActiveBuildingModal(null);
    setMode(nextMode);

    if (nextMode === 'prison') {
      setStoryTip('Mèo Blak mở phòng giam! Hạ hết 3 lính gác Mafia rồi chạy ra xe bán tải bên phải để thoát về Căn Cứ.');
    } else if (nextMode === 'base') {
      setStoryTip('Chào mừng về Căn Cứ! Bắn phá bụi cỏ & đá để lấy tài nguyên, hoặc lại gần 5 công trình (Nhà Chính, Nhà Rèn, Gacha, Arena, Nhà Xe).');
    } else if (nextMode === 'mexico') {
      setStoryTip('Màn 1: Khu Vực Mexico (3 phân khu từ dưới lên). Lưu ý: Lv vượt quá trần phân khu sẽ ngừng nhận EXP/Vàng, hãy tiến lên khu cao hơn!');
    } else if (nextMode === 'arena') {
      setStoryTip('Đấu Trường Arena: Đánh bại Trùm Sói & 2 Cáo Hộ Vệ để nhận +90 Kim Cương quay Gacha!');
    }
  }, []);

  // Initialize spawn position on first mount
  useEffect(() => {
    switchMode(profileRef.current.prisonEscaped ? 'base' : 'prison');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Input refs
  const keysRef = useRef<Record<string, boolean>>({});
  const mouseRef = useRef({ x: 0, y: 0, down: false, active: false });
  const moveStickRef = useRef({ x: 0, y: 0, active: false });
  const aimStickRef = useRef({ x: 0, y: 0, active: false, firing: false });
  const [moveKnob, setMoveKnob] = useState({ x: 0, y: 0, active: false });
  const [aimKnob, setAimKnob] = useState({ x: 0, y: 0, active: false, firing: false });
  const movePid = useRef<number | null>(null);
  const aimPid = useRef<number | null>(null);
  const moveOrigin = useRef({ x: 0, y: 0 });
  const aimOrigin = useRef({ x: 0, y: 0 });

  const grantRewards = useCallback(
    (delta: { gold?: number; metal?: number; plastic?: number; diamonds?: number; exp?: number }) => {
      setProfile((prev) => {
        let level = prev.level;
        let exp = prev.exp + (delta.exp || 0);
        let leveledUp = false;
        while (exp >= expNeededForLevel(level)) {
          exp -= expNeededForLevel(level);
          level += 1;
          leveledUp = true;
        }
        if (leveledUp) {
          soundFX.playExtractSuccess();
          const w = worldRef.current;
          w.maxHp = 110 + (level - 1) * 18;
          w.hp = w.maxHp;
          w.floatTexts.push({
            x: w.px,
            y: w.py - 34,
            vy: -32,
            text: `LÊN CẤP LV.${level}!`,
            color: '#4ADE80',
            life: 1.4,
            maxLife: 1.4,
          });
        }
        return {
          ...prev,
          level,
          exp,
          gold: prev.gold + (delta.gold || 0),
          metal: prev.metal + (delta.metal || 0),
          plastic: prev.plastic + (delta.plastic || 0),
          diamonds: prev.diamonds + (delta.diamonds || 0),
        };
      });
    },
    []
  );

  const triggerDash = useCallback(() => {
    const w = worldRef.current;
    if (modalOpenRef.current || w.dashCd > 0) return;
    w.dashTimer = 0.24;
    w.dashCd = 1.4;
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
      w.dashDx = mx / len;
      w.dashDy = my / len;
    } else {
      w.dashDx = Math.cos(w.angle);
      w.dashDy = Math.sin(w.angle);
    }
    w.particles.push({
      x: w.px,
      y: w.py,
      vx: 0,
      vy: 0,
      life: 0.28,
      maxLife: 0.28,
      size: 32,
      color: '#38BDF8',
      ring: true,
    });
  }, []);

  const triggerSkill = useCallback(() => {
    const w = worldRef.current;
    if (modalOpenRef.current || w.skillCd > 0) return;
    const skillId = profileRef.current.equippedSkillId;
    const skillDef = GACHA_SKILLS[skillId] || GACHA_SKILLS.fish_barrage;
    w.skillCd = skillDef.cooldown;
    soundFX.unlock();

    if (skillId === 'fish_barrage') {
      soundFX.playShoot('shotgun');
      for (let i = 0; i < 12; i++) {
        const a = (i / 12) * Math.PI * 2;
        w.bullets.push({
          id: `sk_${Date.now()}_${i}`,
          x: w.px,
          y: w.py,
          vx: Math.cos(a) * 620,
          vy: Math.sin(a) * 620,
          damage: 38 + profileRef.current.level * 8,
          fromPlayer: true,
          color: '#38BDF8',
          life: 0.65,
        });
      }
      w.floatTexts.push({
        x: w.px,
        y: w.py - 32,
        vy: -26,
        text: 'MƯA CÁ ĐÓNG HỘP!',
        color: '#38BDF8',
        life: 1.0,
        maxLife: 1.0,
      });
    } else if (skillId === 'blak_overdrive') {
      soundFX.playHeal();
      w.blakOverdrive = 4.2;
      w.hp = Math.min(w.maxHp, w.hp + 35);
      w.floatTexts.push({
        x: w.blakX,
        y: w.blakY - 30,
        vy: -26,
        text: 'BLAK BÃO ĐẠN! +35 HP',
        color: '#FACC15',
        life: 1.1,
        maxLife: 1.1,
      });
    } else {
      soundFX.playExplosion();
      w.shakeMag = 10;
      w.particles.push({
        x: w.px,
        y: w.py,
        vx: 0,
        vy: 0,
        life: 0.45,
        maxLife: 0.45,
        size: 165,
        color: '#A78BFA',
        ring: true,
      });
      for (const e of w.enemies) {
        if (e.hp > 0 && Math.hypot(e.x - w.px, e.y - w.py) <= 170) {
          e.hp -= 95 + profileRef.current.level * 10;
          e.stunTimer = 2.0;
          e.hitFlash = 0.2;
          w.floatTexts.push({
            x: e.x,
            y: e.y - 24,
            vy: -30,
            text: '-95 CHOÁNG!',
            color: '#C084FC',
            life: 0.9,
            maxLife: 0.9,
          });
        }
      }
    }
  }, []);

  // Keyboard bindings
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      keysRef.current[e.code] = true;
      if (e.code === 'Space') {
        e.preventDefault();
        triggerDash();
      } else if (e.code === 'KeyE' || e.code === 'KeyQ') {
        triggerSkill();
      } else if (e.code === 'KeyF') {
        const nb = worldRef.current.nearestBuildingId;
        if (nb) setActiveBuildingModal(nb);
      } else if (e.code === 'Escape') {
        setActiveBuildingModal(null);
      }
    };
    const up = (e: KeyboardEvent) => {
      keysRef.current[e.code] = false;
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, [triggerDash, triggerSkill]);

  // Main 60fps simulation & render loop
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    let hudTick = 0;

    const handleEnemyDeath = (e: MafiaEnemy) => {
      const w = worldRef.current;
      soundFX.playQuack(e.species === 'wolf_boss' ? 0.65 : 1.15);
      for (let i = 0; i < 10; i++) {
        const a = Math.random() * Math.PI * 2;
        w.particles.push({
          x: e.x,
          y: e.y,
          vx: Math.cos(a) * (50 + Math.random() * 110),
          vy: Math.sin(a) * (50 + Math.random() * 110),
          life: 0.45,
          maxLife: 0.45,
          size: 4,
          color: e.species === 'wolf_boss' ? '#A855F7' : '#F87171',
        });
      }

      // Check Level Cap EXP Rule!
      const playerLv = profileRef.current.level;
      if (modeRef.current === 'mexico' && playerLv > e.sectorCapLevel) {
        w.floatTexts.push({
          x: e.x,
          y: e.y - 26,
          vy: -24,
          text: `Lv.${playerLv} quá cao · 0 EXP/Vàng (Sang khu mới!)`,
          color: '#FCA5A5',
          life: 1.6,
          maxLife: 1.6,
        });
        // Still drop small scrap metal/plastic so breaking enemies feels tactile
        w.pickups.push({
          id: `pk_m_${Date.now()}_${Math.random()}`,
          x: e.x,
          y: e.y,
          kind: Math.random() < 0.5 ? 'metal' : 'plastic',
          amount: 1,
          life: 18,
        });
        return;
      }

      const goldAmt = e.species === 'wolf_boss' ? 140 : 22 + e.level * 8;
      const expAmt = e.species === 'wolf_boss' ? 85 : 22 + e.level * 9;
      w.pickups.push(
        { id: `pk_g_${Date.now()}_${Math.random()}`, x: e.x - 10, y: e.y, kind: 'gold', amount: goldAmt, life: 22 },
        { id: `pk_e_${Date.now()}_${Math.random()}`, x: e.x + 10, y: e.y, kind: 'exp', amount: expAmt, life: 22 },
        {
          id: `pk_r_${Date.now()}_${Math.random()}`,
          x: e.x,
          y: e.y + 10,
          kind: Math.random() < 0.5 ? 'metal' : 'plastic',
          amount: e.species === 'wolf_boss' ? 8 : 2,
          life: 22,
        }
      );
      if (e.species === 'wolf_boss') {
        w.pickups.push({
          id: `pk_d_${Date.now()}_${Math.random()}`,
          x: e.x,
          y: e.y - 12,
          kind: 'diamond',
          amount: modeRef.current === 'arena' ? 90 : 45,
          life: 25,
        });
      }
    };

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;

      const canvas = canvasRef.current;
      if (!canvas) {
        raf = requestAnimationFrame(loop);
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
        raf = requestAnimationFrame(loop);
        return;
      }

      const w = worldRef.current;
      const prof = profileRef.current;
      const weaponDef = SEAL_WEAPONS[prof.equippedWeaponId] || SEAL_WEAPONS.seal_pistol;
      const weaponLv = prof.weaponLevels[weaponDef.id] || 1;
      const weaponDmg = getWeaponDamage(weaponDef.id, weaponLv);

      if (!modalOpenRef.current) {
        w.fireCd = Math.max(0, w.fireCd - dt);
        w.hitFlash = Math.max(0, w.hitFlash - dt);
        w.muzzleFlash = Math.max(0, w.muzzleFlash - dt * 8);
        w.blakMuzzle = Math.max(0, w.blakMuzzle - dt * 8);
        w.dashCd = Math.max(0, w.dashCd - dt);
        w.skillCd = Math.max(0, w.skillCd - dt);
        w.blakOverdrive = Math.max(0, w.blakOverdrive - dt);
        w.shakeMag = Math.max(0, w.shakeMag - dt * 25);

        // Move White Seal
        let mx = 0;
        let my = 0;
        if (w.dashTimer > 0) {
          w.dashTimer -= dt;
          mx = w.dashDx;
          my = w.dashDy;
        } else if (moveStickRef.current.active) {
          mx = moveStickRef.current.x;
          my = moveStickRef.current.y;
        } else {
          if (keysRef.current['KeyW'] || keysRef.current['ArrowUp']) my -= 1;
          if (keysRef.current['KeyS'] || keysRef.current['ArrowDown']) my += 1;
          if (keysRef.current['KeyA'] || keysRef.current['ArrowLeft']) mx -= 1;
          if (keysRef.current['KeyD'] || keysRef.current['ArrowRight']) mx += 1;
          const len = Math.hypot(mx, my);
          if (len > 1) {
            mx /= len;
            my /= len;
          }
        }

        const spd = w.dashTimer > 0 ? 430 : 225;
        w.px = Math.max(26, Math.min(w.width - 26, w.px + mx * spd * dt));
        w.py = Math.max(26, Math.min(w.height - 26, w.py + my * spd * dt));
        if (Math.hypot(mx, my) > 0.1) w.walkCycle += dt * 1.4;

        for (const ob of w.obstacles) {
          const r = resolveCircleRect(w.px, w.py, 18, ob);
          w.px = r.x;
          w.py = r.y;
        }
        for (const b of w.buildings) {
          const r = resolveCircleRect(w.px, w.py, 18, b);
          w.px = r.x;
          w.py = r.y;
        }

        // Aiming
        if (aimStickRef.current.active && Math.hypot(aimStickRef.current.x, aimStickRef.current.y) > 0.12) {
          w.angle = Math.atan2(aimStickRef.current.y, aimStickRef.current.x);
        } else if (mouseRef.current.active && !touchVisible) {
          const wx = mouseRef.current.x - cw / 2 + w.cameraX;
          const wy = mouseRef.current.y - ch / 2 + w.cameraY;
          w.angle = Math.atan2(wy - w.py, wx - w.px);
        } else if (Math.hypot(mx, my) > 0.2) {
          w.angle = Math.atan2(my, mx);
        }

        // Firing
        const wantsFire =
          (aimStickRef.current.active && aimStickRef.current.firing) ||
          (mouseRef.current.down && !touchVisible);
        if (wantsFire && w.fireCd <= 0) {
          w.fireCd = 1 / weaponDef.fireRate;
          w.muzzleFlash = 1;
          soundFX.playShoot(weaponDef.sound);
          const bx = w.px + Math.cos(w.angle) * 26;
          const by = w.py + Math.sin(w.angle) * 26;
          for (let p = 0; p < weaponDef.pellets; p++) {
            const ang = w.angle + (Math.random() - 0.5) * weaponDef.spread;
            w.bullets.push({
              id: `pb_${now}_${p}_${Math.random()}`,
              x: bx,
              y: by,
              vx: Math.cos(ang) * weaponDef.bulletSpeed,
              vy: Math.sin(ang) * weaponDef.bulletSpeed,
              damage: weaponDmg,
              fromPlayer: true,
              color: weaponDef.color,
              life: weaponDef.range / weaponDef.bulletSpeed,
            });
          }
        }

        // Companion Black Cat Blak AI (follows Seal & shoots nearby Mafia!)
        const desiredBlakX = w.px - Math.cos(w.angle) * 44 - Math.sin(w.angle) * 24;
        const desiredBlakY = w.py - Math.sin(w.angle) * 44 + Math.cos(w.angle) * 24;
        const bdx = desiredBlakX - w.blakX;
        const bdy = desiredBlakY - w.blakY;
        const bDist = Math.hypot(bdx, bdy);
        if (bDist > 12) {
          w.blakX += (bdx / bDist) * Math.min(bDist, 235 * dt);
          w.blakY += (bdy / bDist) * Math.min(bDist, 235 * dt);
          w.blakWalk += dt * 1.4;
        }
        w.blakFireCd = Math.max(0, w.blakFireCd - dt);
        let nearestEnemy: MafiaEnemy | null = null;
        let nearDist = 410;
        for (const e of w.enemies) {
          if (e.hp <= 0) continue;
          const d = Math.hypot(e.x - w.blakX, e.y - w.blakY);
          if (d < nearDist) {
            nearDist = d;
            nearestEnemy = e;
          }
        }
        if (nearestEnemy) {
          w.blakAngle = Math.atan2(nearestEnemy.y - w.blakY, nearestEnemy.x - w.blakX);
          if (w.blakFireCd <= 0) {
            w.blakFireCd = w.blakOverdrive > 0 ? 0.16 : 0.68;
            w.blakMuzzle = 1;
            soundFX.playShoot('smg');
            w.bullets.push({
              id: `cb_${now}_${Math.random()}`,
              x: w.blakX + Math.cos(w.blakAngle) * 20,
              y: w.blakY + Math.sin(w.blakAngle) * 20,
              vx: Math.cos(w.blakAngle) * 760,
              vy: Math.sin(w.blakAngle) * 760,
              damage: 14 + prof.level * 3,
              fromPlayer: true,
              color: '#FACC15',
              life: 0.65,
            });
          }
        } else {
          w.blakAngle = w.angle;
        }

        // Respawn base junk / resource nodes
        for (const n of w.nodes) {
          if (n.respawnTimer > 0) {
            n.respawnTimer -= dt;
            if (n.respawnTimer <= 0) {
              n.respawnTimer = 0;
              n.hp = n.maxHp;
            }
          }
        }

        // Bullets collision
        for (let i = w.bullets.length - 1; i >= 0; i--) {
          const b = w.bullets[i];
          b.x += b.vx * dt;
          b.y += b.vy * dt;
          b.life -= dt;
          let remove = b.life <= 0 || b.x < 0 || b.x > w.width || b.y < 0 || b.y > w.height;

          if (!remove) {
            for (const ob of w.obstacles) {
              if (ob.blocksBullets && b.x >= ob.x && b.x <= ob.x + ob.w && b.y >= ob.y && b.y <= ob.y + ob.h) {
                remove = true;
                break;
              }
            }
          }

          // Hit breakable resource nodes!
          if (!remove && b.fromPlayer) {
            for (const n of w.nodes) {
              if (n.respawnTimer > 0) continue;
              if (Math.hypot(b.x - n.x, b.y - n.y) <= 20) {
                remove = true;
                n.hp -= b.damage;
                soundFX.playHit(false);
                if (n.hp <= 0) {
                  n.respawnTimer = modeRef.current === 'base' ? 9 : 18;
                  const dropKind =
                    n.kind === 'scrap_metal'
                      ? 'metal'
                      : n.kind === 'plastic_pile'
                      ? 'plastic'
                      : n.kind === 'rock'
                      ? 'metal'
                      : 'gold';
                  w.pickups.push(
                    { id: `np1_${now}_${Math.random()}`, x: n.x - 8, y: n.y, kind: dropKind, amount: dropKind === 'gold' ? 24 : 3, life: 20 },
                    { id: `np2_${now}_${Math.random()}`, x: n.x + 8, y: n.y, kind: 'gold', amount: 12, life: 20 }
                  );
                  w.floatTexts.push({
                    x: n.x,
                    y: n.y - 18,
                    vy: -24,
                    text: dropKind === 'metal' ? '+Kim Loại' : dropKind === 'plastic' ? '+Nhựa' : '+Vàng',
                    color: '#FDE047',
                    life: 0.85,
                    maxLife: 0.85,
                  });
                }
                break;
              }
            }
          }

          // Hit Mafia enemies
          if (!remove && b.fromPlayer) {
            for (const e of w.enemies) {
              if (e.hp <= 0) continue;
              if (Math.hypot(b.x - e.x, b.y - e.y) <= e.radius + 5) {
                remove = true;
                e.hp -= b.damage;
                e.hitFlash = 0.12;
                soundFX.playHit(false);
                w.floatTexts.push({
                  x: e.x,
                  y: e.y - e.radius - 6,
                  vy: -28,
                  text: `-${b.damage}`,
                  color: '#FEF08A',
                  life: 0.55,
                  maxLife: 0.55,
                });
                if (e.hp <= 0) handleEnemyDeath(e);
                break;
              }
            }
          }

          // Hit White Seal
          if (!remove && !b.fromPlayer) {
            if (Math.hypot(b.x - w.px, b.y - w.py) <= 17) {
              remove = true;
              if (w.dashTimer <= 0.05) {
                w.hp = Math.max(0, w.hp - b.damage);
                w.hitFlash = 0.15;
                w.shakeMag = 5;
                soundFX.playHit(true);
                if (w.hp <= 0) {
                  // Recover cleanly back to Base Hub (or retry prison)
                  w.floatTexts.push({
                    x: w.px,
                    y: w.py - 28,
                    vy: -20,
                    text: 'RÚT VỀ CĂN CỨ HỒI MÁU!',
                    color: '#F87171',
                    life: 1.2,
                    maxLife: 1.2,
                  });
                  switchMode(profileRef.current.prisonEscaped ? 'base' : 'prison');
                }
              }
            }
          }

          if (remove) w.bullets.splice(i, 1);
        }

        // Update Enemies AI
        let aliveCount = 0;
        for (const e of w.enemies) {
          if (e.hp <= 0) continue;
          aliveCount += 1;
          e.hitFlash = Math.max(0, e.hitFlash - dt);
          e.fireCooldown = Math.max(0, e.fireCooldown - dt);
          if (e.stunTimer > 0) {
            e.stunTimer -= dt;
            continue;
          }
          const d = Math.hypot(w.px - e.x, w.py - e.y);
          if (d < 460) {
            const ang = Math.atan2(w.py - e.y, w.px - e.x);
            e.angle = ang;
            const ideal = e.species === 'weasel' ? 140 : 250;
            if (d > ideal) {
              e.x += Math.cos(ang) * e.speed * dt;
              e.y += Math.sin(ang) * e.speed * dt;
            }
            for (const ob of w.obstacles) {
              const r = resolveCircleRect(e.x, e.y, e.radius, ob);
              e.x = r.x;
              e.y = r.y;
            }
            if (e.fireCooldown <= 0 && d < 390) {
              e.fireCooldown = e.species === 'wolf_boss' ? 0.65 : 1.15;
              const dmg = e.species === 'wolf_boss' ? 16 : 9 + e.level * 2;
              const shots = e.species === 'wolf_boss' ? 3 : 1;
              for (let s = 0; s < shots; s++) {
                const sa = ang + (s - (shots - 1) / 2) * 0.22;
                w.bullets.push({
                  id: `eb_${now}_${e.id}_${s}`,
                  x: e.x + Math.cos(sa) * 18,
                  y: e.y + Math.sin(sa) * 18,
                  vx: Math.cos(sa) * 430,
                  vy: Math.sin(sa) * 430,
                  damage: dmg,
                  fromPlayer: false,
                  color: '#FB7185',
                  life: 1.1,
                });
              }
            }
          }
        }

        // Check Prison Escape Getaway Truck unlock!
        if (modeRef.current === 'prison' && w.getawayTruck) {
          w.getawayTruck.active = aliveCount === 0;
          if (
            w.getawayTruck.active &&
            Math.hypot(w.px - w.getawayTruck.x, w.py - w.getawayTruck.y) <= 76
          ) {
            soundFX.playExtractSuccess();
            setProfile((prev) => ({ ...prev, prisonEscaped: true, gold: prev.gold + 150 }));
            switchMode('base');
          }
        }

        // Check Stage Clear for Mexico or Arena
        if ((modeRef.current === 'mexico' || modeRef.current === 'arena') && aliveCount === 0 && !w.stageCleared) {
          w.stageCleared = true;
          soundFX.playExtractSuccess();
          if (modeRef.current === 'arena') {
            setProfile((prev) => ({ ...prev, arenaWins: prev.arenaWins + 1 }));
            setStoryTip('CHIẾN THẮNG ARENA! Hãy nhặt Kim Cương rồi bấm "Về Căn Cứ" để quay Gacha!');
          } else {
            setStoryTip('QUÉT SẠCH MÀN 1 MEXICO! Bạn đã hạ Trùm Sói Sombrero — bấm "Về Căn Cứ" để cường hóa súng & quay Gacha!');
          }
        }

        // Magnet Pickups
        for (let i = w.pickups.length - 1; i >= 0; i--) {
          const pk = w.pickups[i];
          pk.life -= dt;
          const d = Math.hypot(w.px - pk.x, w.py - pk.y);
          if (d < 130) {
            pk.x += ((w.px - pk.x) / (d || 1)) * 380 * dt;
            pk.y += ((w.py - pk.y) / (d || 1)) * 380 * dt;
          }
          if (d < 24) {
            soundFX.playLoot();
            if (pk.kind === 'gold') grantRewards({ gold: pk.amount });
            if (pk.kind === 'metal') grantRewards({ metal: pk.amount });
            if (pk.kind === 'plastic') grantRewards({ plastic: pk.amount });
            if (pk.kind === 'diamond') grantRewards({ diamonds: pk.amount });
            if (pk.kind === 'exp') grantRewards({ exp: pk.amount });
            w.pickups.splice(i, 1);
          } else if (pk.life <= 0) {
            w.pickups.splice(i, 1);
          }
        }

        // Base Hub nearest building detection
        let nearB: BuildingKind | null = null;
        if (modeRef.current === 'base') {
          for (const b of w.buildings) {
            const cx = b.x + b.w / 2;
            const cy = b.y + b.h / 2;
            if (Math.hypot(w.px - cx, w.py - cy) <= 135) {
              nearB = b.id;
              break;
            }
          }
        }
        w.nearestBuildingId = nearB;

        // Particles & float texts
        for (let i = w.particles.length - 1; i >= 0; i--) {
          const pt = w.particles[i];
          pt.x += pt.vx * dt;
          pt.y += pt.vy * dt;
          pt.life -= dt;
          if (pt.life <= 0) w.particles.splice(i, 1);
        }
        for (let i = w.floatTexts.length - 1; i >= 0; i--) {
          const ft = w.floatTexts[i];
          ft.y += ft.vy * dt;
          ft.life -= dt;
          if (ft.life <= 0) w.floatTexts.splice(i, 1);
        }

        // Smooth camera
        const lerp = 1 - Math.exp(-8 * dt);
        w.cameraX += (w.px - w.cameraX) * lerp;
        w.cameraY += (w.py - w.cameraY) * lerp;

        hudTick += dt;
        if (hudTick >= 0.08) {
          hudTick = 0;
          setHud({
            hp: Math.ceil(w.hp),
            maxHp: w.maxHp,
            skillCooldown: Number(w.skillCd.toFixed(1)),
            nearestBuildingId: w.nearestBuildingId,
            enemiesLeft: aliveCount,
            stageCleared: w.stageCleared,
          });
        }
      }

      // Render Canvas
      ctx.save();
      ctx.scale(dpr, dpr);
      const sx = w.shakeMag > 0.2 ? (Math.random() - 0.5) * w.shakeMag * 2 : 0;
      const sy = w.shakeMag > 0.2 ? (Math.random() - 0.5) * w.shakeMag * 2 : 0;
      renderSealWorld(ctx, cw, ch, {
        mode: modeRef.current,
        width: w.width,
        height: w.height,
        player: {
          x: w.px,
          y: w.py,
          angle: w.angle,
          hp: w.hp,
          maxHp: w.maxHp,
          walkCycle: w.walkCycle,
          hitFlash: w.hitFlash,
          dashTimer: w.dashTimer,
          muzzleFlash: w.muzzleFlash,
          weaponId: prof.equippedWeaponId,
        },
        blak: {
          x: w.blakX,
          y: w.blakY,
          angle: w.blakAngle,
          walkCycle: w.blakWalk,
          overdriveTimer: w.blakOverdrive,
          muzzleFlash: w.blakMuzzle,
        },
        obstacles: w.obstacles,
        buildings: w.buildings,
        nearestBuildingId: w.nearestBuildingId,
        nodes: w.nodes,
        enemies: w.enemies,
        pickups: w.pickups,
        bullets: w.bullets,
        particles: w.particles,
        floatTexts: w.floatTexts,
        getawayTruck: w.getawayTruck,
        alarmActive: modeRef.current === 'prison',
        cameraX: w.cameraX,
        cameraY: w.cameraY,
        shakeX: sx,
        shakeY: sy,
        time: now / 1000,
      });
      ctx.restore();

      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [grantRewards, switchMode, touchVisible]);

  // Building handlers
  const handleClaimAfk = (doubleWithAd: boolean) => {
    const mult = doubleWithAd ? 2 : 1;
    const g = profile.afkStoredGold * mult;
    const e = profile.afkStoredExp * mult;
    if (g <= 0 && e <= 0) return;
    soundFX.playExtractSuccess();
    grantRewards({ gold: g, exp: e });
    setProfile((prev) => ({ ...prev, afkStoredGold: 0, afkStoredExp: 0, afkLastTickMs: Date.now() }));
  };

  const handleSimulateAfk30m = () => {
    setProfile((prev) => ({
      ...prev,
      afkStoredGold: Math.min(1200, prev.afkStoredGold + 240),
      afkStoredExp: Math.min(600, prev.afkStoredExp + 150),
    }));
  };

  const handleUpgradeWeapon = () => {
    const id = profile.equippedWeaponId;
    const curLv = profile.weaponLevels[id] || 1;
    const costGold = 60 + curLv * 45;
    const costMetal = 4 + curLv * 3;
    const costPlastic = 3 + curLv * 2;
    if (profile.gold < costGold || profile.metal < costMetal || profile.plastic < costPlastic) return;
    soundFX.playExtractSuccess();
    setProfile((prev) => ({
      ...prev,
      gold: prev.gold - costGold,
      metal: prev.metal - costMetal,
      plastic: prev.plastic - costPlastic,
      weaponLevels: { ...prev.weaponLevels, [id]: curLv + 1 },
    }));
  };

  const handleRollGacha = () => {
    const cost = 50;
    if (profile.diamonds < cost) return;
    soundFX.playExtractSuccess();
    const pool = [
      { type: 'weapon', id: 'seal_smg', label: 'Tiểu Liên Vây Bạc (Hiếm)' },
      { type: 'weapon', id: 'seal_shotgun', label: 'Shotgun Sóng Ngầm (Sử Thi)' },
      { type: 'weapon', id: 'seal_laser', label: 'Súng Tia Cá Mập X9 (Huyền Thoại!)' },
      { type: 'skill', id: 'blak_overdrive', label: 'Skill: Bão Đạn Mèo Blak' },
      { type: 'skill', id: 'frost_dash', label: 'Skill: Sóng Lạnh Hải Cẩu' },
    ] as const;
    const pick = pool[Math.floor(Math.random() * pool.length)];

    setProfile((prev) => {
      if (pick.type === 'weapon') {
        const already = prev.ownedWeaponIds.includes(pick.id);
        return {
          ...prev,
          diamonds: prev.diamonds - cost,
          ownedWeaponIds: already ? prev.ownedWeaponIds : [...prev.ownedWeaponIds, pick.id],
          equippedWeaponId: pick.id,
          weaponLevels: {
            ...prev.weaponLevels,
            [pick.id]: (prev.weaponLevels[pick.id] || 1) + (already ? 1 : 0),
          },
        };
      }
      const alreadyS = prev.ownedSkillIds.includes(pick.id);
      return {
        ...prev,
        diamonds: prev.diamonds - cost,
        ownedSkillIds: alreadyS ? prev.ownedSkillIds : [...prev.ownedSkillIds, pick.id],
        equippedSkillId: pick.id,
      };
    });
    setGachaBanner(`Trúng thưởng: ${pick.label} — đã tự động trang bị!`);
  };

  // Virtual joystick handlers
  const STICK_R = 42;
  const updateMoveStick = (cx: number, cy: number) => {
    const dx = cx - moveOrigin.current.x;
    const dy = cy - moveOrigin.current.y;
    const d = Math.hypot(dx, dy);
    const cl = Math.min(d, STICK_R);
    const a = Math.atan2(dy, dx);
    const kx = d > 2 ? Math.cos(a) * cl : 0;
    const ky = d > 2 ? Math.sin(a) * cl : 0;
    setMoveKnob({ x: kx, y: ky, active: true });
    moveStickRef.current = { x: kx / STICK_R, y: ky / STICK_R, active: true };
  };

  const updateAimStick = (cx: number, cy: number) => {
    const dx = cx - aimOrigin.current.x;
    const dy = cy - aimOrigin.current.y;
    const d = Math.hypot(dx, dy);
    const cl = Math.min(d, STICK_R);
    const a = Math.atan2(dy, dx);
    const kx = d > 2 ? Math.cos(a) * cl : 0;
    const ky = d > 2 ? Math.sin(a) * cl : 0;
    const firing = d >= STICK_R * 0.4;
    setAimKnob({ x: kx, y: ky, active: true, firing });
    aimStickRef.current = { x: kx / STICK_R, y: ky / STICK_R, active: true, firing };
  };

  const curWeapon = SEAL_WEAPONS[profile.equippedWeaponId] || SEAL_WEAPONS.seal_pistol;
  const curWeaponLv = profile.weaponLevels[curWeapon.id] || 1;
  const curSkill = GACHA_SKILLS[profile.equippedSkillId] || GACHA_SKILLS.fish_barrage;
  const nextExp = expNeededForLevel(profile.level);

  return (
    <div className="relative w-screen h-[100dvh] overflow-hidden bg-[#0E1216] select-none touch-none">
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

      {/* Compact Top HUD */}
      <header className="pointer-events-none fixed top-0 left-0 right-0 z-20 p-2.5 sm:p-3 flex flex-wrap items-start justify-between gap-2">
        {/* Left: Back to Art + Seal HP/Level */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={onBackToArtBible}
            className="min-h-[42px] px-3 rounded-xl bg-[#14191F]/90 hover:bg-[#1E2630] border border-[#323E4A] text-xs font-semibold text-[#F4F7FA] flex items-center gap-1.5 shadow-lg whitespace-nowrap"
          >
            <ArrowLeft className="w-4 h-4 text-sky-400" />
            <span>Hồ Sơ Art</span>
          </button>

          <div className="bg-[#14191F]/90 border border-[#323E4A] rounded-xl px-3 py-1.5 min-w-[155px] shadow-lg">
            <div className="flex items-center justify-between text-[11px] font-mono-num">
              <span className="font-bold text-sky-300">Lv.{profile.level} Hải Cẩu</span>
              <span className="text-emerald-400 font-bold">
                {hud.hp}/{hud.maxHp}
              </span>
            </div>
            <div className="w-full h-1.5 bg-[#25303A] rounded-full overflow-hidden mt-1">
              <div
                style={{ width: `${Math.max(0, (hud.hp / hud.maxHp) * 100)}%` }}
                className="h-full bg-emerald-400"
              />
            </div>
            <div className="w-full h-1 bg-[#25303A] rounded-full overflow-hidden mt-1">
              <div
                style={{ width: `${Math.min(100, (profile.exp / nextExp) * 100)}%` }}
                className="h-full bg-sky-400"
              />
            </div>
          </div>
        </div>

        {/* Center: Resources Strip (Gold, Metal, Plastic, Diamonds) */}
        <div className="pointer-events-auto bg-[#14191F]/90 border border-[#323E4A] rounded-xl px-3 py-2 flex items-center gap-3 text-xs font-mono-num shadow-lg">
          <span className="text-amber-400 font-bold">Vàng {profile.gold}</span>
          <span className="text-[#94A3B8]">KL {profile.metal}</span>
          <span className="text-cyan-300">Nhựa {profile.plastic}</span>
          <span className="text-purple-300 font-bold flex items-center gap-1">
            <Diamond className="w-3.5 h-3.5" />
            {profile.diamonds}
          </span>
        </div>

        {/* Right: Quick Zone Switcher + Controls */}
        <div className="pointer-events-auto flex items-center gap-1.5">
          {mode !== 'base' && (
            <button
              type="button"
              onClick={() => switchMode('base')}
              className="min-h-[42px] px-3 rounded-xl bg-sky-500 text-[#0E1318] font-bold text-xs flex items-center gap-1.5 shadow-lg whitespace-nowrap"
            >
              <Home className="w-4 h-4" />
              <span>Về Căn Cứ</span>
            </button>
          )}
          <button
            type="button"
            onClick={() => setTouchVisible((v) => !v)}
            className={`min-w-[42px] min-h-[42px] rounded-xl border flex items-center justify-center shadow-lg ${
              touchVisible
                ? 'bg-amber-400/20 border-amber-400 text-amber-300'
                : 'bg-[#14191F]/90 border-[#323E4A] text-[#9AA8B5]'
            }`}
            aria-label="Bật tắt nút cảm ứng"
          >
            <Gamepad2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              soundFX.muted = !muted;
              setMuted(!muted);
            }}
            className="min-w-[42px] min-h-[42px] rounded-xl bg-[#14191F]/90 border border-[#323E4A] text-[#D5DEE6] flex items-center justify-center shadow-lg"
            aria-label="Âm thanh"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </header>

      {/* Story / Gameplay Guidance Strip */}
      <div className="pointer-events-none fixed top-16 left-1/2 -translate-x-1/2 z-20 max-w-[92vw] sm:max-w-xl bg-[#12171D]/85 border border-[#2D3844] rounded-xl px-3.5 py-1.5 text-center shadow">
        <p className="text-xs text-[#DDE6EE]">{storyTip}</p>
      </div>

      {/* Quick 5-Building Shortcut Bar inside Base Hub */}
      {mode === 'base' && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 bg-[#12171D]/92 border border-[#2F3B47] rounded-2xl p-1.5 shadow-2xl max-w-[96vw] overflow-x-auto">
          {(
            [
              { id: 'hq', label: 'Nhà Chính (AFK)', icon: Clock },
              { id: 'forge', label: 'Nhà Rèn', icon: Hammer },
              { id: 'gacha', label: 'Gacha', icon: Sparkles },
              { id: 'arena', label: 'Arena', icon: Swords },
              { id: 'garage', label: 'Nhà Xe (Mexico)', icon: Car },
            ] as const
          ).map((b) => {
            const Icon = b.icon;
            const highlight = hud.nearestBuildingId === b.id;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => setActiveBuildingModal(b.id)}
                className={`min-h-[42px] px-3 rounded-xl text-xs font-bold flex items-center gap-1.5 whitespace-nowrap shrink-0 transition ${
                  highlight || b.id === 'garage'
                    ? 'bg-amber-400 text-[#111519]'
                    : 'bg-[#1D252E] text-[#E3ECF3] hover:bg-[#27323E]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{b.label}</span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => switchMode('prison')}
            title="Chơi lại mở đầu Trại Giam"
            className="min-h-[42px] px-2.5 rounded-xl bg-[#1D252E] text-[#9AA8B5] hover:text-white text-xs flex items-center gap-1 whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Mở Đầu</span>
          </button>
        </div>
      )}

      {/* Desktop Controls Bar in Combat Modes */}
      {!touchVisible && mode !== 'base' && (
        <div className="pointer-events-none fixed bottom-4 left-1/2 -translate-x-1/2 z-20 bg-[#12171D]/85 border border-[#2F3B47] rounded-xl px-4 py-2 flex items-center gap-3 text-xs text-[#C6D2DC] whitespace-nowrap">
          <span>WASD Di chuyển</span>
          <span>·</span>
          <span>Chuột Bắn ({curWeapon.name} +{curWeaponLv})</span>
          <span>·</span>
          <span>Space Lướt</span>
          <span>·</span>
          <span className="text-sky-300 font-semibold">
            E Skill: {curSkill.name} {hud.skillCooldown > 0 ? `(${hud.skillCooldown}s)` : '(Sẵn sàng)'}
          </span>
        </div>
      )}

      {/* Mobile Twin-Stick Touch Controls */}
      {touchVisible && (
        <div className="pointer-events-none fixed inset-0 z-20 touch-none">
          {/* Left Move Stick */}
          <div
            onPointerDown={(e) => {
              if (movePid.current !== null) return;
              soundFX.unlock();
              e.currentTarget.setPointerCapture(e.pointerId);
              movePid.current = e.pointerId;
              const r = e.currentTarget.getBoundingClientRect();
              moveOrigin.current = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
              updateMoveStick(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (e.pointerId === movePid.current) updateMoveStick(e.clientX, e.clientY);
            }}
            onPointerUp={(e) => {
              if (e.pointerId !== movePid.current) return;
              movePid.current = null;
              setMoveKnob({ x: 0, y: 0, active: false });
              moveStickRef.current = { x: 0, y: 0, active: false };
            }}
            onPointerCancel={() => {
              movePid.current = null;
              setMoveKnob({ x: 0, y: 0, active: false });
              moveStickRef.current = { x: 0, y: 0, active: false };
            }}
            className="pointer-events-auto absolute bottom-20 left-5 w-28 h-28 rounded-full bg-[#11161C]/60 border-2 border-white/25 flex items-center justify-center touch-none"
          >
            <div
              style={{ transform: `translate3d(${moveKnob.x}px, ${moveKnob.y}px, 0)` }}
              className="w-12 h-12 rounded-full bg-sky-400/80 border-2 border-white"
            />
          </div>

          {/* Right Skill & Dash Buttons */}
          <div className="pointer-events-auto absolute bottom-52 right-5 flex items-center gap-2">
            <button
              type="button"
              onPointerDown={(e) => {
                e.stopPropagation();
                triggerDash();
              }}
              className="min-w-[48px] min-h-[48px] rounded-xl bg-[#151C24]/90 border border-sky-400/60 text-sky-300 flex flex-col items-center justify-center active:scale-95"
            >
              <Wind className="w-4 h-4" />
              <span className="text-[10px] font-bold">Lướt</span>
            </button>
            <button
              type="button"
              onPointerDown={(e) => {
                e.stopPropagation();
                triggerSkill();
              }}
              disabled={hud.skillCooldown > 0}
              className="min-w-[54px] min-h-[48px] px-2 rounded-xl bg-amber-400 text-[#111519] font-bold flex flex-col items-center justify-center active:scale-95 disabled:opacity-45"
            >
              <Zap className="w-4 h-4" />
              <span className="text-[10px] font-mono-num">
                {hud.skillCooldown > 0 ? `${hud.skillCooldown}s` : 'Skill'}
              </span>
            </button>
          </div>

          {/* Right Aim & Shoot Stick */}
          <div
            onPointerDown={(e) => {
              if (aimPid.current !== null) return;
              soundFX.unlock();
              e.currentTarget.setPointerCapture(e.pointerId);
              aimPid.current = e.pointerId;
              const r = e.currentTarget.getBoundingClientRect();
              aimOrigin.current = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
              updateAimStick(e.clientX, e.clientY);
            }}
            onPointerMove={(e) => {
              if (e.pointerId === aimPid.current) updateAimStick(e.clientX, e.clientY);
            }}
            onPointerUp={(e) => {
              if (e.pointerId !== aimPid.current) return;
              aimPid.current = null;
              setAimKnob({ x: 0, y: 0, active: false, firing: false });
              aimStickRef.current = { x: 0, y: 0, active: false, firing: false };
            }}
            onPointerCancel={() => {
              aimPid.current = null;
              setAimKnob({ x: 0, y: 0, active: false, firing: false });
              aimStickRef.current = { x: 0, y: 0, active: false, firing: false };
            }}
            className="pointer-events-auto absolute bottom-20 right-5 w-28 h-28 rounded-full bg-[#11161C]/60 border-2 border-amber-400/50 flex items-center justify-center touch-none"
          >
            <div
              style={{ transform: `translate3d(${aimKnob.x}px, ${aimKnob.y}px, 0)` }}
              className={`w-12 h-12 rounded-full border-2 flex items-center justify-center ${
                aimKnob.firing
                  ? 'bg-red-500 border-amber-200 text-white'
                  : 'bg-amber-400/80 border-white text-[#111519]'
              }`}
            >
              <Crosshair className="w-5 h-5" />
            </div>
          </div>
        </div>
      )}

      {/* === BASE HUB 5-BUILDING MODALS === */}
      {activeBuildingModal && (
        <div
          className="fixed inset-0 z-40 bg-black/75 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setActiveBuildingModal(null)}
        >
          <div
            className="w-full sm:max-w-lg bg-[#161C22] border-t sm:border border-[#313D49] rounded-t-3xl sm:rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-[#27313B] flex items-center justify-between">
              <h2 className="font-display text-2xl font-bold text-white">
                {activeBuildingModal === 'hq' && 'Nhà Chính · Hộp Tích Lũy AFK'}
                {activeBuildingModal === 'forge' && 'Nhà Rèn · Cường Hóa Vũ Khí'}
                {activeBuildingModal === 'gacha' && 'Nhà Gacha · Quay Súng & Skill'}
                {activeBuildingModal === 'arena' && 'Đấu Trường Arena'}
                {activeBuildingModal === 'garage' && 'Nhà Xe · Xuất Phát Tới Vùng Đất'}
              </h2>
              <button
                type="button"
                onClick={() => setActiveBuildingModal(null)}
                className="min-w-[38px] min-h-[38px] rounded-lg bg-[#242D37] text-white flex items-center justify-center"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4 text-sm">
              {activeBuildingModal === 'hq' && (
                <>
                  <p className="text-[#B8C5D1]">
                    Hộp tích lũy tự động thu thập Vàng & EXP ngay cả khi người chơi thoát game (AFK Hook giữ chân quay lại mỗi ngày).
                  </p>
                  <div className="grid grid-cols-2 gap-3 font-mono-num">
                    <div className="p-3.5 rounded-xl bg-[#101419] border border-[#28323C]">
                      <span className="text-xs text-[#8F9EAB] block">Vàng tích lũy</span>
                      <span className="text-xl font-bold text-amber-400">+{profile.afkStoredGold}</span>
                    </div>
                    <div className="p-3.5 rounded-xl bg-[#101419] border border-[#28323C]">
                      <span className="text-xs text-[#8F9EAB] block">EXP tích lũy</span>
                      <span className="text-xl font-bold text-emerald-400">+{profile.afkStoredExp}</span>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => handleClaimAfk(false)}
                      disabled={profile.afkStoredGold <= 0 && profile.afkStoredExp <= 0}
                      className="min-h-[44px] rounded-xl bg-sky-500 hover:bg-sky-400 disabled:opacity-40 text-[#0E1318] font-bold text-xs"
                    >
                      Nhận Thường
                    </button>
                    <button
                      type="button"
                      onClick={() => handleClaimAfk(true)}
                      disabled={profile.afkStoredGold <= 0 && profile.afkStoredExp <= 0}
                      className="min-h-[44px] rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-40 text-[#111519] font-bold text-xs"
                    >
                      Xem QC · Nhận X2
                    </button>
                  </div>
                  <div className="pt-2 border-t border-[#26303A] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={handleSimulateAfk30m}
                      className="min-h-[38px] px-3 rounded-lg bg-[#232C35] text-xs font-medium text-[#D5DEE6]"
                    >
                      Mô phỏng +30 phút Out Game
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const fresh = resetSealProfile();
                        setProfile(fresh);
                        switchMode('prison');
                      }}
                      className="text-xs text-red-400 hover:underline"
                    >
                      Reset bản test
                    </button>
                  </div>
                </>
              )}

              {activeBuildingModal === 'forge' && (
                <>
                  <div className="p-4 rounded-xl bg-[#101419] border border-[#28323C] space-y-1.5">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-white">
                        {curWeapon.name} · Cấp +{curWeaponLv}
                      </span>
                      <span className="font-mono-num text-xs text-sky-400">
                        ST {getWeaponDamage(curWeapon.id, curWeaponLv)} →{' '}
                        {getWeaponDamage(curWeapon.id, curWeaponLv + 1)}
                      </span>
                    </div>
                    <p className="text-xs text-[#9AA8B5]">{curWeapon.description}</p>
                  </div>

                  {/* Owned weapon selector */}
                  {profile.ownedWeaponIds.length > 1 && (
                    <div className="space-y-1.5">
                      <p className="text-xs text-[#9AA8B5]">Đổi vũ khí đã sở hữu:</p>
                      <div className="flex flex-wrap gap-2">
                        {profile.ownedWeaponIds.map((wid) => (
                          <button
                            key={wid}
                            type="button"
                            onClick={() =>
                              setProfile((prev) => ({ ...prev, equippedWeaponId: wid }))
                            }
                            className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold ${
                              profile.equippedWeaponId === wid
                                ? 'bg-sky-500 text-[#0E1318]'
                                : 'bg-[#222B34] text-[#D5DEE6]'
                            }`}
                          >
                            {SEAL_WEAPONS[wid].name} (+{profile.weaponLevels[wid] || 1})
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="text-xs font-mono-num text-[#C5D2DC]">
                    Chi phí cường hóa: {60 + curWeaponLv * 45} Vàng · {4 + curWeaponLv * 3} Kim Loại ·{' '}
                    {3 + curWeaponLv * 2} Nhựa
                  </div>
                  <button
                    type="button"
                    onClick={handleUpgradeWeapon}
                    disabled={
                      profile.gold < 60 + curWeaponLv * 45 ||
                      profile.metal < 4 + curWeaponLv * 3 ||
                      profile.plastic < 3 + curWeaponLv * 2
                    }
                    className="w-full min-h-[46px] rounded-xl bg-amber-400 hover:bg-amber-300 disabled:bg-[#252E37] disabled:text-[#788794] text-[#111519] font-bold text-sm"
                  >
                    Cường Hóa Lên +{curWeaponLv + 1}
                  </button>
                </>
              )}

              {activeBuildingModal === 'gacha' && (
                <>
                  <p className="text-[#B8C5D1]">
                    Dùng <strong className="text-purple-300">Kim Cương</strong> để quay Vũ Khí hiếm hoặc Kỹ Năng kích hoạt cho Hải Cẩu & Mèo Blak.
                  </p>
                  {gachaBanner && (
                    <div className="p-3 rounded-xl bg-purple-950/50 border border-purple-500/60 text-xs font-semibold text-purple-200">
                      {gachaBanner}
                    </div>
                  )}
                  <div className="space-y-1.5">
                    <p className="text-xs text-[#9AA8B5]">Kỹ năng đang trang bị (nhấn E hoặc nút Skill):</p>
                    <div className="flex flex-wrap gap-2">
                      {profile.ownedSkillIds.map((sid) => (
                        <button
                          key={sid}
                          type="button"
                          onClick={() =>
                            setProfile((prev) => ({ ...prev, equippedSkillId: sid }))
                          }
                          className={`min-h-[36px] px-3 rounded-lg text-xs font-semibold ${
                            profile.equippedSkillId === sid
                              ? 'bg-amber-400 text-[#111519]'
                              : 'bg-[#222B34] text-[#D5DEE6]'
                          }`}
                        >
                          {GACHA_SKILLS[sid].name}
                        </button>
                      ))}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleRollGacha}
                    disabled={profile.diamonds < 50}
                    className="w-full min-h-[48px] rounded-xl bg-purple-500 hover:bg-purple-400 disabled:bg-[#252E37] disabled:text-[#788794] text-white font-bold text-sm flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    <span>Quay Gacha 1 Lần · 50 Kim Cương</span>
                  </button>
                </>
              )}

              {activeBuildingModal === 'arena' && (
                <>
                  <p className="text-[#B8C5D1]">
                    Thách đấu <strong className="text-white">Trùm Sói Arena</strong> cùng 2 Cáo Hộ Vệ. Chiến thắng nhận ngay <strong className="text-purple-300">+90 Kim Cương</strong> quay Gacha!
                  </p>
                  <p className="text-xs font-mono-num text-[#9AA8B5]">
                    Số trận thắng Arena: {profile.arenaWins}
                  </p>
                  <button
                    type="button"
                    onClick={() => switchMode('arena')}
                    className="w-full min-h-[48px] rounded-xl bg-purple-500 hover:bg-purple-400 text-white font-bold text-sm"
                  >
                    Vào Sàn Đấu Arena Ngay
                  </button>
                </>
              )}

              {activeBuildingModal === 'garage' && (
                <>
                  <div className="p-4 rounded-xl bg-[#101419] border border-amber-500/50 space-y-1.5">
                    <p className="text-xs font-semibold text-amber-400">MÀN 1 · ĐÃ MỞ KHÓA</p>
                    <h3 className="font-display text-xl font-bold text-white">Khu Vực Sa Mạc Mexico</h3>
                    <p className="text-xs text-[#B8C5D1] leading-relaxed">
                      Chia 3 phân khu (Cổng Xương Rồng Lv.1–2 → Thị Trấn Adobe Lv.3–4 → Dinh Thự Trùm Sói Sombrero Lv.5). Có bãi phế liệu Kim Loại / Nhựa rải rác và luật Trần EXP đẩy tiến độ.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => switchMode('mexico')}
                    className="w-full min-h-[48px] rounded-xl bg-amber-400 hover:bg-amber-300 text-[#111519] font-bold text-sm flex items-center justify-center gap-2"
                  >
                    <Car className="w-4 h-4" />
                    <span>Lái Xe Tới Sa Mạc Mexico</span>
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
