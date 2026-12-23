export type TestZoneMode = 'prison' | 'base' | 'mexico' | 'arena';

export type BuildingKind = 'hq' | 'forge' | 'gacha' | 'arena' | 'garage';

export interface SealWeaponDef {
  id: string;
  name: string;
  rarity: 'Thường' | 'Hiếm' | 'Sử Thi' | 'Huyền Thoại';
  baseDamage: number;
  fireRate: number;
  pellets: number;
  spread: number;
  bulletSpeed: number;
  range: number;
  color: string;
  sound: 'pistol' | 'smg' | 'shotgun' | 'rifle' | 'sniper';
  description: string;
}

export interface GachaSkillDef {
  id: string;
  name: string;
  cooldown: number;
  color: string;
  description: string;
}

export const SEAL_WEAPONS: Record<string, SealWeaponDef> = {
  seal_pistol: {
    id: 'seal_pistol',
    name: 'Lục Hải Cẩu M1',
    rarity: 'Thường',
    baseDamage: 20,
    fireRate: 3.6,
    pellets: 1,
    spread: 0.05,
    bulletSpeed: 740,
    range: 460,
    color: '#FACC15',
    sound: 'pistol',
    description: 'Khẩu súng lục đầu tiên Mèo Blak trao trong trại giam Mafia.',
  },
  seal_smg: {
    id: 'seal_smg',
    name: 'Tiểu Liên Vây Bạc',
    rarity: 'Hiếm',
    baseDamage: 15,
    fireRate: 8.5,
    pellets: 1,
    spread: 0.1,
    bulletSpeed: 790,
    range: 470,
    color: '#38BDF8',
    sound: 'smg',
    description: 'Xả đạn cực nhanh, dọn sạch bầy Chồn Mafia ở Sa mạc Mexico.',
  },
  seal_shotgun: {
    id: 'seal_shotgun',
    name: 'Shotgun Sóng Ngầm',
    rarity: 'Sử Thi',
    baseDamage: 16,
    fireRate: 1.7,
    pellets: 5,
    spread: 0.25,
    bulletSpeed: 680,
    range: 340,
    color: '#FB923C',
    sound: 'shotgun',
    description: 'Bắn 5 tia đạn tỏa rộng, thổi bay Sói Mafia áp sát.',
  },
  seal_laser: {
    id: 'seal_laser',
    name: 'Súng Tia Cá Mập X9',
    rarity: 'Huyền Thoại',
    baseDamage: 42,
    fireRate: 5.0,
    pellets: 2,
    spread: 0.04,
    bulletSpeed: 980,
    range: 620,
    color: '#C084FC',
    sound: 'rifle',
    description: 'Bắn chùm tia năng lượng kép xuyên phá cực mạnh từ Nhà Gacha.',
  },
};

export const GACHA_SKILLS: Record<string, GachaSkillDef> = {
  fish_barrage: {
    id: 'fish_barrage',
    name: 'Mưa Cá Đóng Hộp',
    cooldown: 7,
    color: '#38BDF8',
    description: 'Bắn 10 viên đạn vòng tròn quanh Hải Cẩu, gây sát thương lớn và đẩy lùi Mafia.',
  },
  blak_overdrive: {
    id: 'blak_overdrive',
    name: 'Bão Đạn Mèo Blak',
    cooldown: 8,
    color: '#FACC15',
    description: 'Mèo đen Blak kích hoạt bắn liên thanh 4 giây và hồi +35 HP cho Hải Cẩu.',
  },
  frost_dash: {
    id: 'frost_dash',
    name: 'Sóng Lạnh Hải Cẩu',
    cooldown: 6,
    color: '#A78BFA',
    description: 'Kích nổ sóng xung kích lớn gây 95 sát thương diện rộng và làm choáng Mafia.',
  },
};

export interface SealProfileState {
  level: number;
  exp: number;
  gold: number;
  metal: number;
  plastic: number;
  diamonds: number;
  equippedWeaponId: string;
  ownedWeaponIds: string[];
  weaponLevels: Record<string, number>;
  equippedSkillId: string;
  ownedSkillIds: string[];
  prisonEscaped: boolean;
  afkLastTickMs: number;
  afkStoredGold: number;
  afkStoredExp: number;
  arenaWins: number;
}

export function expNeededForLevel(level: number): number {
  return 60 + (level - 1) * 45;
}

export function getWeaponDamage(weaponId: string, level: number): number {
  const def = SEAL_WEAPONS[weaponId] || SEAL_WEAPONS.seal_pistol;
  return Math.round(def.baseDamage * (1 + (level - 1) * 0.22));
}

export function createInitialSealProfile(): SealProfileState {
  return {
    level: 1,
    exp: 0,
    gold: 180,
    metal: 12,
    plastic: 10,
    diamonds: 120, // Enough for 1-2 Gacha rolls right away in testbed
    equippedWeaponId: 'seal_pistol',
    ownedWeaponIds: ['seal_pistol'],
    weaponLevels: { seal_pistol: 1 },
    equippedSkillId: 'fish_barrage',
    ownedSkillIds: ['fish_barrage'],
    prisonEscaped: false,
    afkLastTickMs: Date.now(),
    afkStoredGold: 95,
    afkStoredExp: 45,
    arenaWins: 0,
  };
}

const SEAL_STORAGE_KEY = 'sealov_gameplay_testbed_v1';

export function loadSealProfile(): SealProfileState {
  try {
    const raw = localStorage.getItem(SEAL_STORAGE_KEY);
    if (!raw) return createInitialSealProfile();
    const parsed = JSON.parse(raw) as Partial<SealProfileState>;
    const base = createInitialSealProfile();
    const merged: SealProfileState = {
      ...base,
      ...parsed,
      weaponLevels: { ...base.weaponLevels, ...(parsed.weaponLevels || {}) },
    };
    // Accumulate real elapsed AFK rewards while away
    const elapsedMin = Math.min(240, Math.max(0, (Date.now() - merged.afkLastTickMs) / 60000));
    if (elapsedMin >= 0.5) {
      merged.afkStoredGold = Math.min(1200, Math.round(merged.afkStoredGold + elapsedMin * 8));
      merged.afkStoredExp = Math.min(600, Math.round(merged.afkStoredExp + elapsedMin * 5));
      merged.afkLastTickMs = Date.now();
    }
    return merged;
  } catch {
    return createInitialSealProfile();
  }
}

export function saveSealProfile(state: SealProfileState): void {
  try {
    localStorage.setItem(SEAL_STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota
  }
}

export function resetSealProfile(): SealProfileState {
  const fresh = createInitialSealProfile();
  saveSealProfile(fresh);
  return fresh;
}
