import { InventoryItem, ItemDefinition, ItemRarity } from './types';

export const ITEM_CATALOG: Record<string, ItemDefinition> = {
  // === WEAPONS ===
  wpn_pm: {
    id: 'wpn_pm',
    name: 'Súng Lục PM-Quack',
    shortName: 'PM-Quack',
    category: 'weapon',
    rarity: 'common',
    value: 180,
    buyPrice: 320,
    description: 'Súng lục tiêu chuẩn của tân binh vịt. Gọn nhẹ, nạp đạn nhanh.',
    iconKey: 'pistol',
    weapon: {
      damage: 22,
      fireRate: 3.4,
      magSize: 10,
      reloadTime: 1.2,
      spread: 0.06,
      pellets: 1,
      bulletSpeed: 760,
      range: 460,
      sound: 'pistol',
      barrelLength: 20,
      color: '#4B5563',
    },
  },
  wpn_smg: {
    id: 'wpn_smg',
    name: 'Tiểu Liên MP-Vịt',
    shortName: 'MP-Vịt',
    category: 'weapon',
    rarity: 'uncommon',
    value: 520,
    buyPrice: 950,
    description: 'Tốc độ bắn cực nhanh, lý tưởng cho cận chiến trong nhà kho.',
    iconKey: 'smg',
    weapon: {
      damage: 16,
      fireRate: 9.2,
      magSize: 28,
      reloadTime: 1.55,
      spread: 0.11,
      pellets: 1,
      bulletSpeed: 780,
      range: 440,
      sound: 'smg',
      barrelLength: 24,
      color: '#374151',
    },
  },
  wpn_shotgun: {
    id: 'wpn_shotgun',
    name: 'Shotgun M870 Lông Thép',
    shortName: 'M870',
    category: 'weapon',
    rarity: 'rare',
    value: 820,
    buyPrice: 1450,
    description: 'Bắn 5 viên đạn ghém mỗi phát. Hạ gục vịt địch ở tầm gần.',
    iconKey: 'shotgun',
    weapon: {
      damage: 15,
      fireRate: 1.35,
      magSize: 6,
      reloadTime: 2.0,
      spread: 0.24,
      pellets: 5,
      bulletSpeed: 680,
      range: 330,
      sound: 'shotgun',
      barrelLength: 28,
      color: '#7C4A2D',
    },
  },
  wpn_ak: {
    id: 'wpn_ak',
    name: 'Súng Trường AK-Duckov',
    shortName: 'AK-Duckov',
    category: 'weapon',
    rarity: 'epic',
    value: 1450,
    buyPrice: 2600,
    description: 'Huyền thoại chiến trường Duckov. Sát thương cao, tầm bắn xa.',
    iconKey: 'rifle',
    weapon: {
      damage: 29,
      fireRate: 6.2,
      magSize: 30,
      reloadTime: 1.85,
      spread: 0.07,
      pellets: 1,
      bulletSpeed: 880,
      range: 620,
      sound: 'rifle',
      barrelLength: 31,
      color: '#92400E',
    },
  },
  wpn_sniper: {
    id: 'wpn_sniper',
    name: 'Bắn Tỉa M24 Cánh Bạc',
    shortName: 'M24-Tỉa',
    category: 'weapon',
    rarity: 'legendary',
    value: 2400,
    buyPrice: 4200,
    description: 'Xuyên giáp hạng nặng với độ chính xác gần như tuyệt đối.',
    iconKey: 'sniper',
    weapon: {
      damage: 78,
      fireRate: 1.05,
      magSize: 5,
      reloadTime: 2.2,
      spread: 0.015,
      pellets: 1,
      bulletSpeed: 1180,
      range: 820,
      sound: 'sniper',
      barrelLength: 36,
      color: '#4D7C0F',
    },
  },

  // === ARMOR ===
  arm_light: {
    id: 'arm_light',
    name: 'Áo Giáp Lông Vịt Cấp 1',
    shortName: 'Giáp Cấp 1',
    category: 'armor',
    rarity: 'common',
    value: 220,
    buyPrice: 400,
    description: 'Giảm 20% sát thương nhận vào. Độ bền giáp 45.',
    iconKey: 'armor',
    armorDefense: 0.2,
    maxArmorHp: 45,
  },
  arm_tac: {
    id: 'arm_tac',
    name: 'Giáp Chiến Thuật Cấp 3',
    shortName: 'Giáp Cấp 3',
    category: 'armor',
    rarity: 'rare',
    value: 760,
    buyPrice: 1350,
    description: 'Giảm 35% sát thương nhận vào. Độ bền giáp 85.',
    iconKey: 'armor',
    armorDefense: 0.35,
    maxArmorHp: 85,
  },
  arm_titan: {
    id: 'arm_titan',
    name: 'Giáp Titan Vịt Sắt Cấp 5',
    shortName: 'Giáp Titan',
    category: 'armor',
    rarity: 'legendary',
    value: 1950,
    buyPrice: 3400,
    description: 'Giảm 50% sát thương nhận vào. Độ bền giáp 140.',
    iconKey: 'armor',
    armorDefense: 0.5,
    maxArmorHp: 140,
  },

  // === HELMETS ===
  hlm_cap: {
    id: 'hlm_cap',
    name: 'Mũ Vải Trinh Sát',
    shortName: 'Mũ Vải',
    category: 'helmet',
    rarity: 'common',
    value: 140,
    buyPrice: 260,
    description: 'Tăng +12 máu tối đa trong trận.',
    iconKey: 'helmet',
    helmetDefense: 12,
  },
  hlm_steel: {
    id: 'hlm_steel',
    name: 'Mũ Sắt Đột Kích',
    shortName: 'Mũ Sắt',
    category: 'helmet',
    rarity: 'uncommon',
    value: 460,
    buyPrice: 820,
    description: 'Tăng +28 máu tối đa, bảo vệ đầu trước đạn lạc.',
    iconKey: 'helmet',
    helmetDefense: 28,
  },
  hlm_ops: {
    id: 'hlm_ops',
    name: 'Mũ Đặc Nhiệm Kính Đêm',
    shortName: 'Mũ Đặc Nhiệm',
    category: 'helmet',
    rarity: 'epic',
    value: 1250,
    buyPrice: 2200,
    description: 'Tăng +48 máu tối đa và mở rộng tầm quan sát.',
    iconKey: 'helmet',
    helmetDefense: 48,
  },

  // === BACKPACKS ===
  bag_cloth: {
    id: 'bag_cloth',
    name: 'Balo Vải Tân Binh',
    shortName: 'Balo 6 Ô',
    category: 'backpack',
    rarity: 'common',
    value: 160,
    buyPrice: 300,
    description: 'Sức chứa 6 ô chiến lợi phẩm.',
    iconKey: 'backpack',
    backpackSlots: 6,
  },
  bag_tac: {
    id: 'bag_tac',
    name: 'Balo Chiến Thuật 9 Ô',
    shortName: 'Balo 9 Ô',
    category: 'backpack',
    rarity: 'rare',
    value: 620,
    buyPrice: 1100,
    description: 'Sức chứa 9 ô chiến lợi phẩm cho chuyến săn dài.',
    iconKey: 'backpack',
    backpackSlots: 9,
  },
  bag_heavy: {
    id: 'bag_heavy',
    name: 'Balo Đột Kích 12 Ô',
    shortName: 'Balo 12 Ô',
    category: 'backpack',
    rarity: 'epic',
    value: 1400,
    buyPrice: 2450,
    description: 'Sức chứa tối đa 12 ô để gom sạch hầm ngầm.',
    iconKey: 'backpack',
    backpackSlots: 12,
  },

  // === MEDS ===
  med_bandage: {
    id: 'med_bandage',
    name: 'Băng Gạc Dã Chiến',
    shortName: 'Băng Gạc',
    category: 'med',
    rarity: 'common',
    value: 90,
    buyPrice: 160,
    description: 'Hồi nhanh +35 HP trong 1.2 giây.',
    iconKey: 'bandage',
    healAmount: 35,
    healTime: 1.2,
  },
  med_ifak: {
    id: 'med_ifak',
    name: 'Túi Cứu Thương IFAK',
    shortName: 'Túi IFAK',
    category: 'med',
    rarity: 'rare',
    value: 260,
    buyPrice: 460,
    description: 'Hồi +75 HP và phục hồi nhẹ độ bền giáp.',
    iconKey: 'medkit',
    healAmount: 75,
    healTime: 1.8,
  },

  // === GRENADE ===
  grn_frag: {
    id: 'grn_frag',
    name: 'Lựu Đạn Mảnh V-67',
    shortName: 'Lựu Đạn',
    category: 'grenade',
    rarity: 'uncommon',
    value: 210,
    buyPrice: 380,
    description: 'Nổ diện rộng gây 110 sát thương và kích nổ thùng xăng.',
    iconKey: 'grenade',
    grenadeDamage: 110,
    grenadeRadius: 125,
  },

  // === VALUABLES (LOOT TO SELL) ===
  val_beans: {
    id: 'val_beans',
    name: 'Lon Đậu Chiến Thuật',
    shortName: 'Lon Đậu',
    category: 'valuable',
    rarity: 'common',
    value: 140,
    description: 'Món ăn yêu thích của các chú vịt lính.',
    iconKey: 'can',
  },
  val_tape: {
    id: 'val_tape',
    name: 'Cuộn Băng Keo Quân Dụng',
    shortName: 'Băng Keo',
    category: 'valuable',
    rarity: 'common',
    value: 190,
    description: 'Vật tư sửa chữa luôn được săn đón ở chợ đen.',
    iconKey: 'tape',
  },
  val_bolts: {
    id: 'val_bolts',
    name: 'Hộp Ốc Vít & Linh Kiện',
    shortName: 'Linh Kiện',
    category: 'valuable',
    rarity: 'uncommon',
    value: 320,
    description: 'Dùng để nâng cấp vũ khí và căn cứ.',
    iconKey: 'bolts',
  },
  val_watch: {
    id: 'val_watch',
    name: 'Đồng Hồ Quả Quýt Vàng',
    shortName: 'Đồng Hồ Cổ',
    category: 'valuable',
    rarity: 'rare',
    value: 680,
    description: 'Cổ vật hiếm tìm thấy trong két sắt nông trại.',
    iconKey: 'watch',
  },
  val_radio: {
    id: 'val_radio',
    name: 'Máy Bộ Đàm Mã Hóa',
    shortName: 'Bộ Đàm',
    category: 'valuable',
    rarity: 'rare',
    value: 840,
    description: 'Thiết bị liên lạc quân sự còn nguyên niêm phong.',
    iconKey: 'radio',
  },
  val_gpu: {
    id: 'val_gpu',
    name: 'Card Đồ Họa Khai Thác',
    shortName: 'Card GPU',
    category: 'valuable',
    rarity: 'epic',
    value: 1650,
    description: 'Cực kỳ giá trị tại Căn Cứ Vịt. Nên cất vào Hộp An Toàn!',
    iconKey: 'gpu',
  },
  val_keycard: {
    id: 'val_keycard',
    name: 'Thẻ Từ Hầm Duckov',
    shortName: 'Thẻ Từ Đỏ',
    category: 'valuable',
    rarity: 'epic',
    value: 2100,
    description: 'Thẻ truy cập cấp cao của Bộ Chỉ Huy Vịt.',
    iconKey: 'keycard',
  },
  val_gold_duck: {
    id: 'val_gold_duck',
    name: 'Tượng Vịt Vàng 24K',
    shortName: 'Vịt Vàng 24K',
    category: 'valuable',
    rarity: 'legendary',
    value: 3600,
    description: 'Báu vật huyền thoại của Duckov! Giá trị khổng lồ.',
    iconKey: 'gold_duck',
  },
};

export const RARITY_META: Record<
  ItemRarity,
  { label: string; color: string; border: string; bg: string }
> = {
  common: {
    label: 'Thường',
    color: '#CBD5E1',
    border: 'border-[#3E4940]',
    bg: 'bg-[#222923]',
  },
  uncommon: {
    label: 'Khá',
    color: '#4ADE80',
    border: 'border-emerald-700/70',
    bg: 'bg-emerald-950/35',
  },
  rare: {
    label: 'Hiếm',
    color: '#60A5FA',
    border: 'border-sky-600/70',
    bg: 'bg-sky-950/35',
  },
  epic: {
    label: 'Sử Thi',
    color: '#C084FC',
    border: 'border-purple-500/70',
    bg: 'bg-purple-950/35',
  },
  legendary: {
    label: 'Huyền Thoại',
    color: '#FBBF24',
    border: 'border-amber-500/80',
    bg: 'bg-amber-950/40',
  },
};

export const SHOP_ITEM_IDS: string[] = [
  'wpn_pm',
  'wpn_smg',
  'wpn_shotgun',
  'wpn_ak',
  'wpn_sniper',
  'arm_light',
  'arm_tac',
  'arm_titan',
  'hlm_cap',
  'hlm_steel',
  'hlm_ops',
  'bag_cloth',
  'bag_tac',
  'bag_heavy',
  'med_bandage',
  'med_ifak',
  'grn_frag',
];

let uidCounter = 1;
export function createInventoryItem(defId: string): InventoryItem {
  uidCounter += 1;
  return {
    uid: `itm_${Date.now().toString(36)}_${uidCounter}_${Math.random().toString(36).slice(2, 6)}`,
    defId,
  };
}

export function getItemDef(defId: string): ItemDefinition {
  return ITEM_CATALOG[defId] || ITEM_CATALOG.val_beans;
}

export function formatRubles(amount: number): string {
  return `${Math.round(amount).toLocaleString('vi-VN')} ₽`;
}

export function rollLootItems(
  crateKind: 'wood' | 'weapon' | 'med' | 'safe' | 'duck_bag',
  qualityBoost: number
): InventoryItem[] {
  const count =
    crateKind === 'safe'
      ? 2 + (Math.random() < 0.6 ? 1 : 0)
      : crateKind === 'duck_bag'
      ? 1 + (Math.random() < 0.7 ? 1 : 0)
      : 2 + (Math.random() < 0.45 ? 1 : 0);

  const pools: Record<typeof crateKind, { id: string; weight: number }[]> = {
    wood: [
      { id: 'val_beans', weight: 32 },
      { id: 'val_tape', weight: 28 },
      { id: 'val_bolts', weight: 22 },
      { id: 'med_bandage', weight: 16 },
      { id: 'grn_frag', weight: 10 },
      { id: 'val_watch', weight: 9 * qualityBoost },
      { id: 'val_radio', weight: 6 * qualityBoost },
      { id: 'bag_tac', weight: 4 * qualityBoost },
    ],
    weapon: [
      { id: 'wpn_smg', weight: 26 },
      { id: 'wpn_shotgun', weight: 22 },
      { id: 'grn_frag', weight: 20 },
      { id: 'wpn_ak', weight: 14 * qualityBoost },
      { id: 'arm_tac', weight: 12 * qualityBoost },
      { id: 'hlm_steel', weight: 14 },
      { id: 'wpn_sniper', weight: 5 * qualityBoost },
      { id: 'val_radio', weight: 10 },
    ],
    med: [
      { id: 'med_bandage', weight: 45 },
      { id: 'med_ifak', weight: 28 * qualityBoost },
      { id: 'val_beans', weight: 16 },
      { id: 'hlm_cap', weight: 10 },
    ],
    safe: [
      { id: 'val_watch', weight: 28 },
      { id: 'val_radio', weight: 24 },
      { id: 'val_gpu', weight: 18 * qualityBoost },
      { id: 'val_keycard', weight: 13 * qualityBoost },
      { id: 'val_gold_duck', weight: 8 * qualityBoost },
      { id: 'arm_titan', weight: 5 * qualityBoost },
      { id: 'hlm_ops', weight: 7 * qualityBoost },
    ],
    duck_bag: [
      { id: 'val_beans', weight: 20 },
      { id: 'med_bandage', weight: 22 },
      { id: 'val_bolts', weight: 18 },
      { id: 'grn_frag', weight: 14 },
      { id: 'val_watch', weight: 12 * qualityBoost },
      { id: 'med_ifak', weight: 10 * qualityBoost },
      { id: 'val_gpu', weight: 6 * qualityBoost },
      { id: 'val_gold_duck', weight: 3 * qualityBoost },
    ],
  };

  const pool = pools[crateKind];
  const totalWeight = pool.reduce((sum, p) => sum + p.weight, 0);
  const result: InventoryItem[] = [];

  for (let i = 0; i < count; i++) {
    let r = Math.random() * totalWeight;
    for (const entry of pool) {
      r -= entry.weight;
      if (r <= 0) {
        result.push(createInventoryItem(entry.id));
        break;
      }
    }
  }
  return result;
}
