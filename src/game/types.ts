export type ItemCategory =
  | 'weapon'
  | 'armor'
  | 'helmet'
  | 'backpack'
  | 'med'
  | 'grenade'
  | 'valuable';

export type ItemRarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';

export type WeaponSoundType = 'pistol' | 'smg' | 'shotgun' | 'rifle' | 'sniper';

export interface WeaponStats {
  damage: number;
  fireRate: number; // shots per second
  magSize: number;
  reloadTime: number; // seconds
  spread: number; // radians
  pellets: number;
  bulletSpeed: number;
  range: number;
  sound: WeaponSoundType;
  barrelLength: number;
  color: string;
}

export interface ItemDefinition {
  id: string;
  name: string;
  shortName: string;
  category: ItemCategory;
  rarity: ItemRarity;
  value: number; // sell value in Xu Vịt (₽)
  buyPrice?: number; // shop buy price if purchasable
  description: string;
  iconKey: string;
  weapon?: WeaponStats;
  armorDefense?: number; // flat damage reduction % (0..0.55)
  maxArmorHp?: number;
  helmetDefense?: number; // headshot/crit reduction + bonus hp
  backpackSlots?: number; // raid inventory capacity
  healAmount?: number;
  healTime?: number;
  grenadeDamage?: number;
  grenadeRadius?: number;
}

export interface InventoryItem {
  uid: string;
  defId: string;
}

export interface PlayerLoadout {
  weapon: InventoryItem | null;
  armor: InventoryItem | null;
  helmet: InventoryItem | null;
  backpack: InventoryItem | null;
  meds: InventoryItem[]; // up to 3 quick-meds carried into raid
  grenades: InventoryItem[]; // up to 2 grenades carried into raid
}

export interface PlayerStats {
  raidsPlayed: number;
  raidsExtracted: number;
  ducksEliminated: number;
  bossesEliminated: number;
  totalLootEarned: number;
}

export interface MissionProgress {
  id: string;
  title: string;
  description: string;
  target: number;
  current: number;
  rewardRubles: number;
  rewardItemDefId?: string;
  claimed: boolean;
  type: 'extract' | 'kills' | 'loot_value' | 'boss';
}

export interface PlayerProfile {
  callsign: string;
  rubles: number;
  stash: InventoryItem[];
  safeBox: InventoryItem[]; // 2 slots kept even on death
  loadout: PlayerLoadout;
  stats: PlayerStats;
  missions: MissionProgress[];
  muted: boolean;
  showTouchControls: 'auto' | 'always' | 'off';
}

export type MapId = 'farm' | 'warehouse' | 'bunker';

export interface MapConfig {
  id: MapId;
  name: string;
  subtitle: string;
  difficulty: 'Dễ' | 'Trung Bình' | 'Khó';
  durationSec: number;
  width: number;
  height: number;
  thumbUrl: string;
  groundColor: string;
  gridColor: string;
  accentTerrainColor: string;
  enemyCount: number;
  bossName?: string;
  lootQualityBoost: number; // 1.0, 1.35, 1.75
  recommendedGear: string;
}

export type ObstacleKind =
  | 'wall'
  | 'barn'
  | 'container_blue'
  | 'container_orange'
  | 'sandbag'
  | 'rock'
  | 'bush'
  | 'bunker_wall';

export interface MapObstacle {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  kind: ObstacleKind;
  blocksBullets: boolean;
  blocksMovement: boolean;
  blocksVision: boolean;
}

export type CrateKind = 'wood' | 'weapon' | 'med' | 'safe' | 'duck_bag';

export interface LootCrate {
  id: string;
  x: number;
  y: number;
  kind: CrateKind;
  label: string;
  items: InventoryItem[];
  opened: boolean;
}

export interface ExplodingBarrel {
  id: string;
  x: number;
  y: number;
  hp: number;
  exploded: boolean;
}

export interface ExtractionZone {
  id: string;
  name: string;
  x: number;
  y: number;
  radius: number;
}

export type EnemyArchetype = 'scav' | 'shotgunner' | 'commando' | 'sniper' | 'boss';

export interface EnemyDuck {
  id: string;
  name: string;
  archetype: EnemyArchetype;
  x: number;
  y: number;
  vx: number;
  vy: number;
  angle: number;
  hp: number;
  maxHp: number;
  speed: number;
  weaponDefId: string;
  fireCooldown: number;
  alertState: 'patrol' | 'suspicious' | 'combat';
  alertTimer: number;
  lastSeenX: number;
  lastSeenY: number;
  patrolPoints: { x: number; y: number }[];
  patrolIndex: number;
  strafeDir: number;
  strafeTimer: number;
  hitFlash: number;
  walkCycle: number;
  helmetColor: string;
  vestColor: string;
  featherColor: string;
  radius: number;
  quackCooldown: number;
}

export interface RaidSummary {
  outcome: 'extracted' | 'mia' | 'timeout';
  mapId: MapId;
  mapName: string;
  durationSec: number;
  kills: number;
  bossKilled: boolean;
  extractedItems: InventoryItem[];
  safeBoxItems: InventoryItem[];
  lostItemsCount: number;
  totalValue: number;
}

export type AppScreen = 'hideout' | 'raid' | 'summary';
export type HideoutTab = 'deploy' | 'loadout' | 'stash' | 'shop';
