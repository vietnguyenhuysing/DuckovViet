import { rollLootItems } from './items';
import {
  CrateKind,
  EnemyArchetype,
  EnemyDuck,
  ExplodingBarrel,
  ExtractionZone,
  LootCrate,
  MapConfig,
  MapId,
  MapObstacle,
} from './types';

export const HERO_BANNER_URL = '/src/assets/images/duckov_hero_banner_1798040824673.jpg';
export const OPERATOR_AVATAR_URL = '/src/assets/images/duck_operator_avatar_1798040823745.jpg';

export const MAP_CONFIGS: Record<MapId, MapConfig> = {
  farm: {
    id: 'farm',
    name: 'Nông Trại Vịt',
    subtitle: 'Trại lương thực bỏ hoang, nhiều hòm gỗ và vịt trinh sát.',
    difficulty: 'Dễ',
    durationSec: 240,
    width: 2000,
    height: 1500,
    thumbUrl: '/src/assets/images/map_farm_thumb_1798040826184.jpg',
    groundColor: '#5C6F47',
    gridColor: 'rgba(30, 42, 22, 0.14)',
    accentTerrainColor: '#8B7355',
    enemyCount: 7,
    lootQualityBoost: 1.0,
    recommendedGear: 'Súng lục hoặc Tiểu liên · Giáp cấp 1',
  },
  warehouse: {
    id: 'warehouse',
    name: 'Kho Cảng Container',
    subtitle: 'Bãi container chật hẹp, thùng xăng dễ nổ và Thủ Lĩnh Vịt Kho.',
    difficulty: 'Trung Bình',
    durationSec: 300,
    width: 2200,
    height: 1650,
    thumbUrl: '/src/assets/images/map_warehouse_thumb_1798040826514.jpg',
    groundColor: '#565955',
    gridColor: 'rgba(20, 24, 22, 0.18)',
    accentTerrainColor: '#6B6E68',
    enemyCount: 9,
    bossName: 'Đội Trưởng Vịt Cảng',
    lootQualityBoost: 1.4,
    recommendedGear: 'Tiểu liên / Shotgun · Giáp cấp 3',
  },
  bunker: {
    id: 'bunker',
    name: 'Hầm Ngầm Duckov',
    subtitle: 'Pháo đài quân sự đầy vịt đặc nhiệm và Két Sắt Vịt Vàng.',
    difficulty: 'Khó',
    durationSec: 360,
    width: 2300,
    height: 1750,
    thumbUrl: '/src/assets/images/map_bunker_thumb_1798040839131.jpg',
    groundColor: '#414944',
    gridColor: 'rgba(15, 20, 18, 0.24)',
    accentTerrainColor: '#535B55',
    enemyCount: 11,
    bossName: 'Đại Tướng Vịt Sắt',
    lootQualityBoost: 1.85,
    recommendedGear: 'AK-Duckov / M24 · Giáp Titan',
  },
};

export interface BuiltRaidMap {
  config: MapConfig;
  playerSpawn: { x: number; y: number };
  obstacles: MapObstacle[];
  crates: LootCrate[];
  barrels: ExplodingBarrel[];
  extractions: ExtractionZone[];
  enemies: EnemyDuck[];
  roads: { x: number; y: number; w: number; h: number }[];
}

function makeEnemy(
  id: string,
  archetype: EnemyArchetype,
  x: number,
  y: number,
  patrolOffset: { dx: number; dy: number },
  customName?: string
): EnemyDuck {
  const templates: Record<
    EnemyArchetype,
    {
      name: string;
      hp: number;
      speed: number;
      weaponDefId: string;
      helmetColor: string;
      vestColor: string;
      featherColor: string;
      radius: number;
    }
  > = {
    scav: {
      name: 'Vịt Trinh Sát',
      hp: 65,
      speed: 122,
      weaponDefId: 'wpn_pm',
      helmetColor: '#5C6B50',
      vestColor: '#6B5B45',
      featherColor: '#E5DFC5',
      radius: 17,
    },
    shotgunner: {
      name: 'Vịt Cận Chiến',
      hp: 95,
      speed: 132,
      weaponDefId: 'wpn_shotgun',
      helmetColor: '#7F1D1D',
      vestColor: '#3F3F46',
      featherColor: '#D6C7A9',
      radius: 18,
    },
    commando: {
      name: 'Vịt Đặc Nhiệm',
      hp: 115,
      speed: 142,
      weaponDefId: 'wpn_smg',
      helmetColor: '#27352B',
      vestColor: '#1F2937',
      featherColor: '#CBD5C0',
      radius: 18,
    },
    sniper: {
      name: 'Vịt Bắn Tỉa',
      hp: 85,
      speed: 112,
      weaponDefId: 'wpn_ak',
      helmetColor: '#365314',
      vestColor: '#3F4E3B',
      featherColor: '#DDD6B8',
      radius: 17,
    },
    boss: {
      name: customName || 'Thủ Lĩnh Vịt',
      hp: 290,
      speed: 148,
      weaponDefId: 'wpn_ak',
      helmetColor: '#D97706',
      vestColor: '#18181B',
      featherColor: '#FDE047',
      radius: 23,
    },
  };

  const t = templates[archetype];
  return {
    id,
    name: customName || t.name,
    archetype,
    x,
    y,
    vx: 0,
    vy: 0,
    angle: Math.random() * Math.PI * 2,
    hp: t.hp,
    maxHp: t.hp,
    speed: t.speed,
    weaponDefId: t.weaponDefId,
    fireCooldown: 0.6 + Math.random() * 0.5,
    alertState: 'patrol',
    alertTimer: 0,
    lastSeenX: x,
    lastSeenY: y,
    patrolPoints: [
      { x, y },
      { x: x + patrolOffset.dx, y: y + patrolOffset.dy },
    ],
    patrolIndex: 1,
    strafeDir: Math.random() < 0.5 ? 1 : -1,
    strafeTimer: 1.5,
    hitFlash: 0,
    walkCycle: Math.random() * 6,
    helmetColor: t.helmetColor,
    vestColor: t.vestColor,
    featherColor: t.featherColor,
    radius: t.radius,
    quackCooldown: 0,
  };
}

function makeCrate(
  id: string,
  x: number,
  y: number,
  kind: CrateKind,
  qualityBoost: number
): LootCrate {
  const labels: Record<CrateKind, string> = {
    wood: 'Hòm Gỗ Tiếp Tế',
    weapon: 'Hòm Vũ Khí Quân Dụng',
    med: 'Túi Y Tế Dã Chiến',
    safe: 'Két Sắt Vịt Vàng',
    duck_bag: 'Balo Vịt Địch',
  };
  return {
    id,
    x,
    y,
    kind,
    label: labels[kind],
    items: rollLootItems(kind, qualityBoost),
    opened: false,
  };
}

export function buildRaidMap(mapId: MapId): BuiltRaidMap {
  const config = MAP_CONFIGS[mapId];
  const q = config.lootQualityBoost;

  if (mapId === 'farm') {
    const obstacles: MapObstacle[] = [
      // Barns & structures
      { id: 'b1', x: 520, y: 260, w: 220, h: 150, kind: 'barn', blocksBullets: true, blocksMovement: true, blocksVision: true },
      { id: 'b2', x: 1180, y: 240, w: 210, h: 140, kind: 'barn', blocksBullets: true, blocksMovement: true, blocksVision: true },
      { id: 'b3', x: 860, y: 690, w: 260, h: 140, kind: 'barn', blocksBullets: true, blocksMovement: true, blocksVision: true },
      { id: 'b4', x: 430, y: 980, w: 190, h: 130, kind: 'barn', blocksBullets: true, blocksMovement: true, blocksVision: true },
      { id: 'b5', x: 1360, y: 940, w: 210, h: 145, kind: 'barn', blocksBullets: true, blocksMovement: true, blocksVision: true },
      // Sandbag barricades
      { id: 's1', x: 350, y: 540, w: 120, h: 28, kind: 'sandbag', blocksBullets: true, blocksMovement: true, blocksVision: false },
      { id: 's2', x: 790, y: 490, w: 130, h: 28, kind: 'sandbag', blocksBullets: true, blocksMovement: true, blocksVision: false },
      { id: 's3', x: 1120, y: 580, w: 28, h: 120, kind: 'sandbag', blocksBullets: true, blocksMovement: true, blocksVision: false },
      { id: 's4', x: 760, y: 1080, w: 140, h: 28, kind: 'sandbag', blocksBullets: true, blocksMovement: true, blocksVision: false },
      { id: 's5', x: 1520, y: 560, w: 120, h: 28, kind: 'sandbag', blocksBullets: true, blocksMovement: true, blocksVision: false },
      { id: 's6', x: 1220, y: 1220, w: 120, h: 28, kind: 'sandbag', blocksBullets: true, blocksMovement: true, blocksVision: false },
      // Rocks
      { id: 'r1', x: 260, y: 280, w: 72, h: 58, kind: 'rock', blocksBullets: true, blocksMovement: true, blocksVision: true },
      { id: 'r2', x: 1650, y: 310, w: 80, h: 66, kind: 'rock', blocksBullets: true, blocksMovement: true, blocksVision: true },
      { id: 'r3', x: 1020, y: 1240, w: 74, h: 62, kind: 'rock', blocksBullets: true, blocksMovement: true, blocksVision: true },
      // Bushes (passable visual foliage)
      { id: 'f1', x: 340, y: 740, w: 96, h: 96, kind: 'bush', blocksBullets: false, blocksMovement: false, blocksVision: false },
      { id: 'f2', x: 960, y: 340, w: 110, h: 90, kind: 'bush', blocksBullets: false, blocksMovement: false, blocksVision: false },
      { id: 'f3', x: 1420, y: 740, w: 105, h: 95, kind: 'bush', blocksBullets: false, blocksMovement: false, blocksVision: false },
      { id: 'f4', x: 660, y: 1260, w: 98, h: 92, kind: 'bush', blocksBullets: false, blocksMovement: false, blocksVision: false },
    ];

    const crates: LootCrate[] = [
      makeCrate('c1', 470, 440, 'wood', q),
      makeCrate('c2', 775, 290, 'med', q),
      makeCrate('c3', 980, 645, 'weapon', q),
      makeCrate('c4', 1270, 415, 'wood', q),
      makeCrate('c5', 1430, 310, 'safe', q),
      makeCrate('c6', 650, 1020, 'wood', q),
      makeCrate('c7', 1150, 860, 'med', q),
      makeCrate('c8', 1595, 990, 'weapon', q),
      makeCrate('c9', 960, 875, 'safe', q),
      makeCrate('c10', 310, 1140, 'wood', q),
    ];

    const barrels: ExplodingBarrel[] = [
      { id: 'br1', x: 755, y: 540, hp: 30, exploded: false },
      { id: 'br2', x: 1155, y: 740, hp: 30, exploded: false },
      { id: 'br3', x: 1320, y: 985, hp: 30, exploded: false },
      { id: 'br4', x: 580, y: 890, hp: 30, exploded: false },
    ];

    const enemies: EnemyDuck[] = [
      makeEnemy('e1', 'scav', 620, 560, { dx: 140, dy: 40 }),
      makeEnemy('e2', 'scav', 940, 310, { dx: 120, dy: 90 }),
      makeEnemy('e3', 'shotgunner', 1020, 910, { dx: -140, dy: 60 }),
      makeEnemy('e4', 'scav', 1320, 510, { dx: 150, dy: -40 }),
      makeEnemy('e5', 'commando', 1510, 820, { dx: -120, dy: 110 }),
      makeEnemy('e6', 'scav', 680, 1160, { dx: 160, dy: -30 }),
      makeEnemy('e7', 'shotgunner', 1640, 1180, { dx: -140, dy: -80 }),
    ];

    return {
      config,
      playerSpawn: { x: 200, y: 760 },
      obstacles,
      crates,
      barrels,
      extractions: [
        { id: 'ex1', name: 'Bãi Đáp Trực Thăng Đông', x: 1810, y: 310, radius: 78 },
        { id: 'ex2', name: 'Cổng Đường Đất Nam', x: 1790, y: 1270, radius: 78 },
      ],
      enemies,
      roads: [
        { x: 0, y: 710, w: 2000, h: 110 },
        { x: 960, y: 0, w: 105, h: 1500 },
      ],
    };
  }

  if (mapId === 'warehouse') {
    const obstacles: MapObstacle[] = [
      // Shipping containers
      { id: 'w1', x: 420, y: 240, w: 220, h: 74, kind: 'container_blue', blocksBullets: true, blocksMovement: true, blocksVision: true },
      { id: 'w2', x: 420, y: 330, w: 220, h: 74, kind: 'container_orange', blocksBullets: true, blocksMovement: true, blocksVision: true },
      { id: 'w3', x: 860, y: 260, w: 78, h: 230, kind: 'container_orange', blocksBullets: true, blocksMovement: true, blocksVision: true },
      { id: 'w4', x: 1140, y: 220, w: 240, h: 76, kind: 'container_blue', blocksBullets: true, blocksMovement: true, blocksVision: true },
      { id: 'w5', x: 640, y: 690, w: 240, h: 76, kind: 'container_blue', blocksBullets: true, blocksMovement: true, blocksVision: true },
      { id: 'w6', x: 1040, y: 740, w: 240, h: 76, kind: 'container_orange', blocksBullets: true, blocksMovement: true, blocksVision: true },
      { id: 'w7', x: 1520, y: 460, w: 80, h: 240, kind: 'container_blue', blocksBullets: true, blocksMovement: true, blocksVision: true },
      { id: 'w8', x: 460, y: 1120, w: 240, h: 76, kind: 'container_orange', blocksBullets: true, blocksMovement: true, blocksVision: true },
      { id: 'w9', x: 980, y: 1140, w: 240, h: 76, kind: 'container_blue', blocksBullets: true, blocksMovement: true, blocksVision: true },
      { id: 'w10', x: 1480, y: 1040, w: 240, h: 150, kind: 'bunker_wall', blocksBullets: true, blocksMovement: true, blocksVision: true },
      // Sandbags
      { id: 'ws1', x: 350, y: 740, w: 120, h: 28, kind: 'sandbag', blocksBullets: true, blocksMovement: true, blocksVision: false },
      { id: 'ws2', x: 930, y: 590, w: 130, h: 28, kind: 'sandbag', blocksBullets: true, blocksMovement: true, blocksVision: false },
      { id: 'ws3', x: 1350, y: 860, w: 28, h: 130, kind: 'sandbag', blocksBullets: true, blocksMovement: true, blocksVision: false },
      { id: 'ws4', x: 1760, y: 720, w: 120, h: 28, kind: 'sandbag', blocksBullets: true, blocksMovement: true, blocksVision: false },
    ];

    const crates: LootCrate[] = [
      makeCrate('wc1', 680, 310, 'wood', q),
      makeCrate('wc2', 975, 340, 'weapon', q),
      makeCrate('wc3', 1390, 260, 'safe', q),
      makeCrate('wc4', 760, 800, 'med', q),
      makeCrate('wc5', 1160, 695, 'weapon', q),
      makeCrate('wc6', 1640, 560, 'safe', q),
      makeCrate('wc7', 580, 1230, 'wood', q),
      makeCrate('wc8', 1120, 1255, 'weapon', q),
      makeCrate('wc9', 1420, 1130, 'med', q),
      makeCrate('wc10', 1755, 1120, 'safe', q),
      makeCrate('wc11', 360, 960, 'wood', q),
    ];

    const barrels: ExplodingBarrel[] = [
      { id: 'wbr1', x: 660, y: 415, hp: 30, exploded: false },
      { id: 'wbr2', x: 965, y: 690, hp: 30, exploded: false },
      { id: 'wbr3', x: 1310, y: 760, hp: 30, exploded: false },
      { id: 'wbr4', x: 1470, y: 620, hp: 30, exploded: false },
      { id: 'wbr5', x: 930, y: 1160, hp: 30, exploded: false },
      { id: 'wbr6', x: 1620, y: 985, hp: 30, exploded: false },
    ];

    const enemies: EnemyDuck[] = [
      makeEnemy('we1', 'scav', 620, 530, { dx: 150, dy: 40 }),
      makeEnemy('we2', 'shotgunner', 1020, 440, { dx: 130, dy: 90 }),
      makeEnemy('we3', 'commando', 1340, 420, { dx: 110, dy: 120 }),
      makeEnemy('we4', 'scav', 690, 960, { dx: 180, dy: -40 }),
      makeEnemy('we5', 'shotgunner', 1180, 950, { dx: 120, dy: 60 }),
      makeEnemy('we6', 'commando', 1720, 560, { dx: -60, dy: 160 }),
      makeEnemy('we7', 'sniper', 1840, 920, { dx: -110, dy: -90 }),
      makeEnemy('we8', 'commando', 830, 1340, { dx: 180, dy: 30 }),
      makeEnemy('wboss', 'boss', 1580, 860, { dx: 120, dy: -110 }, config.bossName),
    ];

    return {
      config,
      playerSpawn: { x: 210, y: 840 },
      obstacles,
      crates,
      barrels,
      extractions: [
        { id: 'wex1', name: 'Bến Xuồng Phía Bắc', x: 1960, y: 240, radius: 80 },
        { id: 'wex2', name: 'Cổng Xe Tải Đông Nam', x: 1990, y: 1410, radius: 80 },
      ],
      enemies,
      roads: [
        { x: 0, y: 820, w: 2200, h: 120 },
        { x: 1320, y: 0, w: 120, h: 1650 },
      ],
    };
  }

  // Bunker map (Hard)
  const obstacles: MapObstacle[] = [
    { id: 'k1', x: 460, y: 240, w: 260, h: 140, kind: 'bunker_wall', blocksBullets: true, blocksMovement: true, blocksVision: true },
    { id: 'k2', x: 960, y: 210, w: 280, h: 140, kind: 'bunker_wall', blocksBullets: true, blocksMovement: true, blocksVision: true },
    { id: 'k3', x: 1520, y: 250, w: 260, h: 150, kind: 'bunker_wall', blocksBullets: true, blocksMovement: true, blocksVision: true },
    { id: 'k4', x: 740, y: 690, w: 320, h: 160, kind: 'bunker_wall', blocksBullets: true, blocksMovement: true, blocksVision: true },
    { id: 'k5', x: 1340, y: 700, w: 280, h: 155, kind: 'bunker_wall', blocksBullets: true, blocksMovement: true, blocksVision: true },
    { id: 'k6', x: 470, y: 1180, w: 260, h: 145, kind: 'bunker_wall', blocksBullets: true, blocksMovement: true, blocksVision: true },
    { id: 'k7', x: 1020, y: 1210, w: 270, h: 145, kind: 'bunker_wall', blocksBullets: true, blocksMovement: true, blocksVision: true },
    { id: 'k8', x: 1590, y: 1160, w: 260, h: 150, kind: 'bunker_wall', blocksBullets: true, blocksMovement: true, blocksVision: true },
    // Trench sandbags
    { id: 'ks1', x: 380, y: 640, w: 140, h: 28, kind: 'sandbag', blocksBullets: true, blocksMovement: true, blocksVision: false },
    { id: 'ks2', x: 1120, y: 540, w: 140, h: 28, kind: 'sandbag', blocksBullets: true, blocksMovement: true, blocksVision: false },
    { id: 'ks3', x: 1160, y: 980, w: 140, h: 28, kind: 'sandbag', blocksBullets: true, blocksMovement: true, blocksVision: false },
    { id: 'ks4', x: 1860, y: 660, w: 28, h: 140, kind: 'sandbag', blocksBullets: true, blocksMovement: true, blocksVision: false },
    { id: 'ks5', x: 720, y: 1040, w: 28, h: 120, kind: 'sandbag', blocksBullets: true, blocksMovement: true, blocksVision: false },
  ];

  const crates: LootCrate[] = [
    makeCrate('kc1', 760, 320, 'weapon', q),
    makeCrate('kc2', 1280, 290, 'safe', q),
    makeCrate('kc3', 1820, 320, 'weapon', q),
    makeCrate('kc4', 900, 645, 'safe', q),
    makeCrate('kc5', 1120, 775, 'med', q),
    makeCrate('kc6', 1480, 650, 'safe', q),
    makeCrate('kc7', 1660, 790, 'weapon', q),
    makeCrate('kc8', 775, 1260, 'med', q),
    makeCrate('kc9', 1330, 1280, 'safe', q),
    makeCrate('kc10', 1890, 1240, 'weapon', q),
    makeCrate('kc11', 390, 1060, 'wood', q),
    makeCrate('kc12', 1200, 910, 'safe', q),
  ];

  const barrels: ExplodingBarrel[] = [
    { id: 'kbr1', x: 690, y: 560, hp: 30, exploded: false },
    { id: 'kbr2', x: 1240, y: 640, hp: 30, exploded: false },
    { id: 'kbr3', x: 1655, y: 635, hp: 30, exploded: false },
    { id: 'kbr4', x: 960, y: 1060, hp: 30, exploded: false },
    { id: 'kbr5', x: 1520, y: 1080, hp: 30, exploded: false },
  ];

  const enemies: EnemyDuck[] = [
    makeEnemy('ke1', 'commando', 620, 520, { dx: 160, dy: 40 }),
    makeEnemy('ke2', 'shotgunner', 880, 460, { dx: 140, dy: -60 }),
    makeEnemy('ke3', 'sniper', 1360, 440, { dx: 120, dy: 70 }),
    makeEnemy('ke4', 'commando', 1760, 520, { dx: -80, dy: 140 }),
    makeEnemy('ke5', 'shotgunner', 620, 980, { dx: 180, dy: 40 }),
    makeEnemy('ke6', 'commando', 1140, 1080, { dx: 140, dy: -40 }),
    makeEnemy('ke7', 'sniper', 1780, 980, { dx: -120, dy: 60 }),
    makeEnemy('ke8', 'commando', 920, 1480, { dx: 190, dy: -40 }),
    makeEnemy('ke9', 'shotgunner', 1480, 1460, { dx: 140, dy: -60 }),
    makeEnemy('ke10', 'sniper', 1980, 740, { dx: -60, dy: 180 }),
    makeEnemy('kboss', 'boss', 1200, 790, { dx: 110, dy: 140 }, config.bossName),
  ];

  return {
    config,
    playerSpawn: { x: 210, y: 880 },
    obstacles,
    crates,
    barrels,
    extractions: [
      { id: 'kex1', name: 'Sân Đáp Trực Thăng Bọc Thép', x: 2070, y: 270, radius: 82 },
      { id: 'kex2', name: 'Cửa Thoát Hầm Đông Nam', x: 2080, y: 1490, radius: 82 },
    ],
    enemies,
    roads: [
      { x: 0, y: 880, w: 2300, h: 115 },
      { x: 1190, y: 0, w: 115, h: 1750 },
    ],
  };
}
