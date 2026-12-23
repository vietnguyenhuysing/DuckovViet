import { createInventoryItem } from './items';
import { MissionProgress, PlayerProfile } from './types';

const STORAGE_KEY = 'duckov_mobile_profile_v1';

export function createInitialMissions(): MissionProgress[] {
  return [
    {
      id: 'm_first_extract',
      title: 'Chuyến Săn Đầu Tiên',
      description: 'Rút lui an toàn 1 lần từ bất kỳ khu vực nào.',
      target: 1,
      current: 0,
      rewardRubles: 650,
      rewardItemDefId: 'wpn_smg',
      claimed: false,
      type: 'extract',
    },
    {
      id: 'm_scav_hunter',
      title: 'Dọn Dẹp Chiến Khu',
      description: 'Hạ gục 8 vịt địch trong các chuyến xuất kích.',
      target: 8,
      current: 0,
      rewardRubles: 1100,
      rewardItemDefId: 'arm_tac',
      claimed: false,
      type: 'kills',
    },
    {
      id: 'm_loot_baron',
      title: 'Trùm Săn Đồ Cổ',
      description: 'Mang về tổng giá trị chiến lợi phẩm 3.500 ₽.',
      target: 3500,
      current: 0,
      rewardRubles: 1500,
      rewardItemDefId: 'bag_tac',
      claimed: false,
      type: 'loot_value',
    },
    {
      id: 'm_boss_slayer',
      title: 'Hạ Gục Thủ Lĩnh Vịt',
      description: 'Tiêu diệt 1 Boss tại Kho Cảng hoặc Hầm Ngầm.',
      target: 1,
      current: 0,
      rewardRubles: 2800,
      rewardItemDefId: 'wpn_ak',
      claimed: false,
      type: 'boss',
    },
  ];
}

export function createDefaultProfile(): PlayerProfile {
  return {
    callsign: 'Đặc Nhiệm Vịt #07',
    rubles: 1200,
    stash: [
      createInventoryItem('wpn_smg'),
      createInventoryItem('med_bandage'),
      createInventoryItem('med_ifak'),
      createInventoryItem('grn_frag'),
      createInventoryItem('val_watch'),
    ],
    safeBox: [],
    loadout: {
      weapon: createInventoryItem('wpn_pm'),
      armor: createInventoryItem('arm_light'),
      helmet: createInventoryItem('hlm_cap'),
      backpack: createInventoryItem('bag_cloth'),
      meds: [createInventoryItem('med_bandage'), createInventoryItem('med_bandage')],
      grenades: [createInventoryItem('grn_frag')],
    },
    stats: {
      raidsPlayed: 0,
      raidsExtracted: 0,
      ducksEliminated: 0,
      bossesEliminated: 0,
      totalLootEarned: 0,
    },
    missions: createInitialMissions(),
    muted: false,
    showTouchControls: 'auto',
  };
}

export function loadProfile(): PlayerProfile {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultProfile();
    const parsed = JSON.parse(raw) as Partial<PlayerProfile>;
    const fallback = createDefaultProfile();
    return {
      ...fallback,
      ...parsed,
      loadout: {
        ...fallback.loadout,
        ...(parsed.loadout || {}),
      },
      stats: {
        ...fallback.stats,
        ...(parsed.stats || {}),
      },
      missions:
        Array.isArray(parsed.missions) && parsed.missions.length > 0
          ? parsed.missions
          : fallback.missions,
    };
  } catch {
    return createDefaultProfile();
  }
}

export function saveProfile(profile: PlayerProfile): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));
  } catch {
    // ignore storage quota error
  }
}

export function resetProfile(): PlayerProfile {
  const fresh = createDefaultProfile();
  saveProfile(fresh);
  return fresh;
}
