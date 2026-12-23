import React, { useMemo, useState } from 'react';
import {
  Backpack,
  Check,
  Compass,
  Crosshair,
  Lock,
  RotateCcw,
  Shield,
  ShoppingBag,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { formatRubles, getItemDef, RARITY_META, SHOP_ITEM_IDS } from '../game/items';
import { HERO_BANNER_URL, MAP_CONFIGS, OPERATOR_AVATAR_URL } from '../game/maps';
import { HideoutTab, InventoryItem, ItemCategory, MapId, PlayerProfile } from '../game/types';
import { ItemIcon } from './ItemIcon';

interface HideoutViewProps {
  profile: PlayerProfile;
  selectedMap: MapId;
  activeTab: HideoutTab;
  toastMessage: string | null;
  onSelectMap: (id: MapId) => void;
  onChangeTab: (tab: HideoutTab) => void;
  onStartRaid: () => void;
  onEquipFromStash: (itemUid: string) => void;
  onUnequipSlot: (slot: 'weapon' | 'armor' | 'helmet' | 'backpack') => void;
  onUnequipConsumable: (type: 'med' | 'grenade', itemUid: string) => void;
  onMoveStashToSafeBox: (itemUid: string) => void;
  onMoveSafeBoxToStash: (itemUid: string) => void;
  onSellStashItem: (itemUid: string) => void;
  onSellAllValuables: () => void;
  onBuyItem: (defId: string) => void;
  onClaimMission: (missionId: string) => void;
  onClaimStarterKit: () => void;
  onToggleMute: () => void;
  onResetSave: () => void;
}

const NAV_TABS: { id: HideoutTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'deploy', label: 'Xuất Kích', icon: Compass },
  { id: 'loadout', label: 'Trang Bị', icon: Shield },
  { id: 'stash', label: 'Kho Đồ', icon: Backpack },
  { id: 'shop', label: 'Chợ Đen', icon: ShoppingBag },
];

export const HideoutView: React.FC<HideoutViewProps> = ({
  profile,
  selectedMap,
  activeTab,
  toastMessage,
  onSelectMap,
  onChangeTab,
  onStartRaid,
  onEquipFromStash,
  onUnequipSlot,
  onUnequipConsumable,
  onMoveStashToSafeBox,
  onMoveSafeBoxToStash,
  onSellStashItem,
  onSellAllValuables,
  onBuyItem,
  onClaimMission,
  onClaimStarterKit,
  onToggleMute,
  onResetSave,
}) => {
  const [stashFilter, setStashFilter] = useState<'all' | 'weapon' | 'gear' | 'consumable' | 'valuable'>('all');
  const [shopFilter, setShopFilter] = useState<'all' | 'weapon' | 'gear' | 'consumable'>('all');
  const [confirmReset, setConfirmReset] = useState(false);

  const currentMap = MAP_CONFIGS[selectedMap];
  const equippedWeapon = profile.loadout.weapon ? getItemDef(profile.loadout.weapon.defId) : null;
  const equippedArmor = profile.loadout.armor ? getItemDef(profile.loadout.armor.defId) : null;
  const equippedHelmet = profile.loadout.helmet ? getItemDef(profile.loadout.helmet.defId) : null;
  const equippedBackpack = profile.loadout.backpack ? getItemDef(profile.loadout.backpack.defId) : null;

  const totalMaxHp = 100 + (equippedHelmet?.helmetDefense ?? 0);
  const armorPct = Math.round((equippedArmor?.armorDefense ?? 0) * 100);
  const packSlots = equippedBackpack?.backpackSlots ?? 5;

  const valuablesInStash = useMemo(
    () => profile.stash.filter((it) => getItemDef(it.defId).category === 'valuable'),
    [profile.stash]
  );
  const valuablesTotal = useMemo(
    () => valuablesInStash.reduce((s, it) => s + getItemDef(it.defId).value, 0),
    [valuablesInStash]
  );

  const filteredStash = useMemo(() => {
    return profile.stash.filter((it) => {
      const cat = getItemDef(it.defId).category;
      if (stashFilter === 'all') return true;
      if (stashFilter === 'weapon') return cat === 'weapon';
      if (stashFilter === 'gear') return cat === 'armor' || cat === 'helmet' || cat === 'backpack';
      if (stashFilter === 'consumable') return cat === 'med' || cat === 'grenade';
      return cat === 'valuable';
    });
  }, [profile.stash, stashFilter]);

  const filteredShop = useMemo(() => {
    return SHOP_ITEM_IDS.map((id) => getItemDef(id)).filter((def) => {
      const cat: ItemCategory = def.category;
      if (shopFilter === 'all') return true;
      if (shopFilter === 'weapon') return cat === 'weapon';
      if (shopFilter === 'gear') return cat === 'armor' || cat === 'helmet' || cat === 'backpack';
      return cat === 'med' || cat === 'grenade';
    });
  }, [shopFilter]);

  const needsStarterKit =
    !profile.loadout.weapon &&
    !profile.stash.some((i) => getItemDef(i.defId).category === 'weapon') &&
    profile.rubles < 320;

  return (
    <div className="min-h-[100dvh] bg-[#141815] text-[#F3EFE6] pb-24 md:pb-12">
      {/* Top Bar: Strict 3-zone desktop contract, compact mobile top bar */}
      <header className="sticky top-0 z-30 h-14 bg-[#141815]/95 backdrop-blur-md border-b border-[#29322B]">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Brand Wordmark (single line, no attached pills or subtitles) */}
          <button
            type="button"
            onClick={() => onChangeTab('deploy')}
            className="font-display text-2xl font-extrabold tracking-wide text-[#F3EFE6] whitespace-nowrap shrink-0"
          >
            DUCKOV
          </button>

          {/* Zone 2: 4 single-line text nav links on desktop */}
          <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
            {NAV_TABS.map((t) => {
              const active = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onChangeTab(t.id)}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                    active
                      ? 'text-amber-400 border-amber-400 font-semibold'
                      : 'text-[#A5B2A3] border-transparent hover:text-[#F3EFE6]'
                  }`}
                >
                  {t.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action on desktop / Compact currency on mobile */}
          <div className="flex items-center gap-4 shrink-0">
            <span className="md:hidden font-mono-num text-sm font-bold text-amber-400 whitespace-nowrap">
              {formatRubles(profile.rubles)}
            </span>
            <button
              type="button"
              onClick={onStartRaid}
              className="hidden md:inline-flex items-center justify-center min-h-[38px] px-5 py-2 rounded-lg bg-amber-500 hover:bg-amber-400 text-[#141815] font-bold text-sm transition-colors whitespace-nowrap shrink-0"
            >
              Xuất Kích Ngay
            </button>
          </div>
        </div>
      </header>

      {/* Toast Feedback */}
      {toastMessage && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 px-4 py-2 rounded-xl bg-[#232D25] border border-amber-500/60 text-sm font-medium text-amber-200 shadow-xl whitespace-nowrap">
          {toastMessage}
        </div>
      )}

      {/* Main Content Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-5 sm:pt-7 space-y-8">
        {/* Compact Account Strip below header (keeps header clean & gives zero-latency rubles/audio access) */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#262F28]">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl overflow-hidden bg-[#242D25] border border-[#38443A] shrink-0">
              <img
                src={OPERATOR_AVATAR_URL}
                alt="Đặc nhiệm vịt"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[#F3EFE6] truncate">{profile.callsign}</p>
              <p className="text-xs text-[#9BA899] font-mono-num">
                Rút lui {profile.stats.raidsExtracted}/{profile.stats.raidsPlayed} · Hạ {profile.stats.ducksEliminated} vịt địch
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <div className="hidden md:block text-right">
              <p className="text-xs text-[#8D9A8B]">Ngân quỹ căn cứ</p>
              <p className="font-mono-num text-base font-bold text-amber-400">
                {formatRubles(profile.rubles)}
              </p>
            </div>
            <button
              type="button"
              onClick={onToggleMute}
              className="min-w-[40px] min-h-[40px] rounded-lg bg-[#1F2620] border border-[#323D34] text-[#CBD5C9] hover:text-white flex items-center justify-center"
              aria-label={profile.muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
            >
              {profile.muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Starter Welfare Banner if player ran out of gear & rubles */}
        {needsStarterKit && (
          <div className="p-4 rounded-xl bg-amber-950/35 border border-amber-600/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-amber-200">Hết vũ khí và ngân quỹ?</p>
              <p className="text-xs text-amber-100/75 mt-0.5">
                Bộ Chỉ Huy Căn Cứ Vịt cấp miễn phí 1 khẩu Súng Lục PM-Quack và 2 Băng Gạc để tiếp tục chiến đấu.
              </p>
            </div>
            <button
              type="button"
              onClick={onClaimStarterKit}
              className="min-h-[42px] px-4 py-2 rounded-lg bg-amber-500 text-[#141815] font-bold text-xs whitespace-nowrap shrink-0"
            >
              Nhận Viện Trợ Tân Binh
            </button>
          </div>
        )}

        {/* === TAB 1: DEPLOY / XUẤT KÍCH === */}
        {activeTab === 'deploy' && (
          <div className="space-y-9">
            {/* Hero Split / Banner */}
            <section className="relative rounded-2xl overflow-hidden border border-[#313C33] bg-[#1B221D]">
              <div className="relative h-[260px] sm:h-[320px] lg:h-[360px] w-full">
                <img
                  src={HERO_BANNER_URL}
                  alt="Chiến sĩ vịt tại căn cứ Duckov"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#121613] via-[#121613]/55 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-[#121613]/90 via-[#121613]/45 to-transparent" />

                <div className="absolute inset-0 p-5 sm:p-8 flex flex-col justify-end max-w-2xl">
                  <p className="text-xs font-medium text-amber-400">
                    Khu vực đang chọn · {currentMap.name} · {currentMap.difficulty}
                  </p>
                  <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#F3EFE6] mt-1 leading-[1.05] text-balance">
                    Săn Chiến Lợi Phẩm. Rút Lui An Toàn.
                  </h1>
                  <p className="text-sm text-[#CDD6CA] mt-2.5 max-w-xl leading-relaxed">
                    Xâm nhập chiến khu Duckov, hạ gục vịt địch, mở hòm đồ giá trị và tiến tới vùng khói xanh trước khi hết giờ. Gục ngã sẽ mất toàn bộ đồ trong balo.
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={onStartRaid}
                      className="min-h-[48px] px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 active:scale-[0.98] text-[#141815] font-bold text-sm flex items-center gap-2 transition whitespace-nowrap"
                    >
                      <Crosshair className="w-4 h-4" />
                      <span>Xuất Kích — {currentMap.name}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onChangeTab('loadout')}
                      className="min-h-[48px] px-4 py-2.5 rounded-xl bg-[#1D241E]/90 hover:bg-[#273129] border border-[#3A473C] text-[#F3EFE6] font-medium text-sm transition whitespace-nowrap"
                    >
                      Kiểm Tra Trang Bị
                    </button>
                  </div>
                </div>
              </div>

              {/* Clean Unboxed Loadout Readiness Strip */}
              <div className="px-5 sm:px-8 py-3.5 bg-[#191F1A] border-t border-[#2B342D] grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                <div>
                  <span className="text-[#8D9A8B] block">Vũ khí chính</span>
                  <span className="font-semibold text-[#F3EFE6] truncate block mt-0.5">
                    {equippedWeapon ? equippedWeapon.name : 'Súng lục dự phòng'}
                  </span>
                </div>
                <div>
                  <span className="text-[#8D9A8B] block">Phòng hộ</span>
                  <span className="font-semibold text-[#F3EFE6] font-mono-num block mt-0.5">
                    HP {totalMaxHp} · Giáp {armorPct}%
                  </span>
                </div>
                <div>
                  <span className="text-[#8D9A8B] block">Sức chứa balo</span>
                  <span className="font-semibold text-[#F3EFE6] font-mono-num block mt-0.5">
                    {packSlots} ô · Hộp an toàn {profile.safeBox.length}/2
                  </span>
                </div>
                <div>
                  <span className="text-[#8D9A8B] block">Tiêu hao mang theo</span>
                  <span className="font-semibold text-[#F3EFE6] font-mono-num block mt-0.5">
                    {profile.loadout.meds.length} Y tế · {profile.loadout.grenades.length} Lựu đạn
                  </span>
                </div>
              </div>
            </section>

            {/* Map Selection Grid */}
            <section className="space-y-4">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <h2 className="font-display text-2xl font-bold text-[#F3EFE6]">Chọn Khu Vực Xuất Kích</h2>
                  <p className="text-sm text-[#9BA899]">
                    Khu vực càng nguy hiểm, tỷ lệ rơi Tượng Vịt Vàng và vũ khí cao cấp càng lớn.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {(Object.keys(MAP_CONFIGS) as MapId[]).map((mId) => {
                  const cfg = MAP_CONFIGS[mId];
                  const isSelected = selectedMap === mId;
                  return (
                    <button
                      key={mId}
                      type="button"
                      onClick={() => onSelectMap(mId)}
                      className={`text-left rounded-2xl overflow-hidden border transition-all flex flex-col bg-[#1B221D] ${
                        isSelected
                          ? 'border-amber-500 ring-1 ring-amber-500/50'
                          : 'border-[#2E3830] hover:border-[#445347]'
                      }`}
                    >
                      <div className="relative aspect-[4/3] w-full bg-[#242D26] overflow-hidden">
                        <img
                          src={cfg.thumbUrl}
                          alt={cfg.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#161B17] via-transparent to-transparent" />
                        {isSelected && (
                          <div className="absolute top-3 right-3 w-7 h-7 rounded-lg bg-amber-500 text-[#141815] flex items-center justify-center shadow">
                            <Check className="w-4 h-4 stroke-[3]" />
                          </div>
                        )}
                      </div>
                      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <h3 className="font-display text-xl font-bold text-[#F3EFE6]">{cfg.name}</h3>
                            <span
                              className={`text-xs font-semibold ${
                                cfg.difficulty === 'Dễ'
                                  ? 'text-emerald-400'
                                  : cfg.difficulty === 'Trung Bình'
                                  ? 'text-amber-400'
                                  : 'text-red-400'
                              }`}
                            >
                              {cfg.difficulty}
                            </span>
                          </div>
                          <p className="text-xs text-[#9BA899] font-mono-num mt-1">
                            {Math.round(cfg.durationSec / 60)} phút · {cfg.enemyCount} vịt địch
                            {cfg.bossName ? ` · Boss: ${cfg.bossName}` : ''}
                          </p>
                          <p className="text-xs text-[#C4CFC1] mt-2 leading-relaxed">{cfg.subtitle}</p>
                        </div>
                        <p className="text-[11px] text-[#8D9A8B] pt-2 border-t border-[#29322B]">
                          Gợi ý: {cfg.recommendedGear}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Missions / Bounties */}
            <section className="space-y-4">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#F3EFE6]">Nhiệm Vụ Căn Cứ</h2>
                <p className="text-sm text-[#9BA899]">
                  Hoàn thành mục tiêu để nhận Xu Vịt và trang bị cấp cao.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {profile.missions.map((m) => {
                  const pct = Math.min(100, Math.round((m.current / m.target) * 100));
                  const ready = m.current >= m.target && !m.claimed;
                  const rewardDef = m.rewardItemDefId ? getItemDef(m.rewardItemDefId) : null;
                  return (
                    <div
                      key={m.id}
                      className="p-4 rounded-xl bg-[#1B221D] border border-[#2D372F] flex flex-col justify-between gap-3"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h3 className="text-sm font-semibold text-[#F3EFE6]">{m.title}</h3>
                          <p className="text-xs text-[#9BA899] mt-0.5">{m.description}</p>
                        </div>
                        <span className="font-mono-num text-xs font-semibold text-amber-400 whitespace-nowrap">
                          +{formatRubles(m.rewardRubles)}
                        </span>
                      </div>
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-xs font-mono-num text-[#9BA899]">
                          <span>
                            Tiến độ {Math.min(m.current, m.target).toLocaleString('vi-VN')}/{m.target.toLocaleString('vi-VN')}
                          </span>
                          {rewardDef && <span className="text-[#CBD5C9]">Thưởng thêm: {rewardDef.shortName}</span>}
                        </div>
                        <div className="w-full h-1.5 bg-[#29332B] rounded-full overflow-hidden">
                          <div
                            style={{ width: `${pct}%` }}
                            className={`h-full ${m.claimed ? 'bg-emerald-500' : 'bg-amber-500'}`}
                          />
                        </div>
                      </div>
                      {ready && (
                        <button
                          type="button"
                          onClick={() => onClaimMission(m.id)}
                          className="w-full min-h-[40px] rounded-lg bg-emerald-500 hover:bg-emerald-400 text-[#141815] font-bold text-xs transition"
                        >
                          Nhận Thưởng Nhiệm Vụ
                        </button>
                      )}
                      {m.claimed && (
                        <p className="text-xs font-medium text-emerald-400">Đã nhận thưởng</p>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        )}

        {/* === TAB 2: LOADOUT / TRANG BỊ === */}
        {activeTab === 'loadout' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Column: Operator Card + Equipped Gear Slots */}
            <div className="lg:col-span-7 space-y-5">
              <div className="p-5 rounded-2xl bg-[#1B221D] border border-[#2E3830] flex flex-col sm:flex-row items-center gap-5">
                <div className="w-28 h-28 rounded-2xl overflow-hidden border border-[#3B483D] bg-[#242D26] shrink-0">
                  <img
                    src={OPERATOR_AVATAR_URL}
                    alt="Chân dung Đặc Nhiệm Vịt"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 w-full space-y-3">
                  <div>
                    <h2 className="font-display text-2xl font-bold text-[#F3EFE6]">{profile.callsign}</h2>
                    <p className="text-xs text-[#9BA899]">
                      Sẵn sàng xuất kích · Chạm trang bị bên cạnh để thay nhanh
                    </p>
                  </div>
                  <div className="grid grid-cols-3 gap-3 pt-2 border-t border-[#2A342C] text-xs font-mono-num">
                    <div>
                      <span className="text-[#8D9A8B] block">Máu tối đa</span>
                      <span className="text-base font-bold text-emerald-400">{totalMaxHp} HP</span>
                    </div>
                    <div>
                      <span className="text-[#8D9A8B] block">Giảm sát thương</span>
                      <span className="text-base font-bold text-sky-400">{armorPct}%</span>
                    </div>
                    <div>
                      <span className="text-[#8D9A8B] block">Sức chứa balo</span>
                      <span className="text-base font-bold text-amber-400">{packSlots} ô</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Primary Equipment Slots */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {(
                  [
                    { key: 'weapon', label: 'Vũ Khí Chính', item: profile.loadout.weapon },
                    { key: 'armor', label: 'Áo Giáp', item: profile.loadout.armor },
                    { key: 'helmet', label: 'Mũ Bảo Hộ', item: profile.loadout.helmet },
                    { key: 'backpack', label: 'Balo Mang Theo', item: profile.loadout.backpack },
                  ] as const
                ).map(({ key, label, item }) => {
                  const def = item ? getItemDef(item.defId) : null;
                  const rarity = def ? RARITY_META[def.rarity] : null;
                  return (
                    <div
                      key={key}
                      className={`p-3.5 rounded-xl border flex items-center gap-3 ${
                        rarity ? `${rarity.border} ${rarity.bg}` : 'border-dashed border-[#344036] bg-[#181E1A]'
                      }`}
                    >
                      <div className="w-12 h-12 rounded-lg bg-[#141815]/80 flex items-center justify-center shrink-0">
                        {def ? (
                          <ItemIcon iconKey={def.iconKey} className="w-9 h-9" />
                        ) : (
                          <span className="text-xs text-[#6B786A]">Trống</span>
                        )}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[11px] text-[#8D9A8B]">{label}</p>
                        <p className="text-sm font-semibold text-[#F3EFE6] truncate">
                          {def ? def.name : 'Chưa trang bị'}
                        </p>
                        {def && (
                          <p className="text-[11px] text-[#A4B1A2] truncate">{def.description}</p>
                        )}
                      </div>
                      {item && (
                        <button
                          type="button"
                          onClick={() => onUnequipSlot(key)}
                          className="min-h-[36px] px-2.5 rounded-lg bg-[#273129] hover:bg-[#323F34] text-xs text-[#D6DDD3] shrink-0"
                        >
                          Tháo
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Tactical Pocket (Meds & Grenades) + Safe Container */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#1B221D] border border-[#2E3830] space-y-3">
                  <h3 className="text-sm font-semibold text-[#F3EFE6]">
                    Túi Nhanh · {profile.loadout.meds.length}/3 Y tế · {profile.loadout.grenades.length}/2 Lựu đạn
                  </h3>
                  <div className="space-y-2">
                    {[...profile.loadout.meds, ...profile.loadout.grenades].length === 0 ? (
                      <p className="text-xs text-[#8D9A8B]">Chưa mang vật phẩm tiêu hao. Chọn từ kho bên cạnh.</p>
                    ) : (
                      [
                        ...profile.loadout.meds.map((m) => ({ item: m, type: 'med' as const })),
                        ...profile.loadout.grenades.map((g) => ({ item: g, type: 'grenade' as const })),
                      ].map(({ item, type }) => {
                        const def = getItemDef(item.defId);
                        return (
                          <div
                            key={item.uid}
                            className="flex items-center justify-between gap-2 p-2 rounded-lg bg-[#151A16] border border-[#2B352D]"
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <ItemIcon iconKey={def.iconKey} className="w-6 h-6 shrink-0" />
                              <span className="text-xs font-medium truncate">{def.name}</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => onUnequipConsumable(type, item.uid)}
                              className="min-h-[32px] px-2.5 rounded bg-[#273129] text-xs text-[#CBD5C9]"
                            >
                              Cất
                            </button>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-[#1B221D] border border-emerald-800/60 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-emerald-300 flex items-center gap-1.5">
                      <Lock className="w-4 h-4" />
                      <span>Hộp An Toàn ({profile.safeBox.length}/2)</span>
                    </h3>
                  </div>
                  <p className="text-xs text-[#9BA899]">
                    Vật phẩm trong hộp này không bao giờ bị mất khi gục ngã trong trận.
                  </p>
                  <div className="space-y-2">
                    {profile.safeBox.length === 0 ? (
                      <p className="text-xs text-[#7D8C7C]">Trống — bạn có thể cất báu vật vào đây ngay trong trận.</p>
                    ) : (
                      profile.safeBox.map((item) => {
                        const def = getItemDef(item.defId);
                        return (
                          <div
                            key={item.uid}
                            className="flex items-center justify-between gap-2 p-2 rounded-lg bg-[#151A16] border border-emerald-900/60"
                          >
                            <div className="flex items-center gap-2 min-w-0">
                              <ItemIcon iconKey={def.iconKey} className="w-6 h-6 shrink-0" />
                              <span className="text-xs font-medium truncate">{def.name}</span>
                            </div>
                            <button
                              type="button"
                              onClick={() => onMoveSafeBoxToStash(item.uid)}
                              className="min-h-[32px] px-2.5 rounded bg-[#273129] text-xs text-[#CBD5C9]"
                            >
                              Về kho
                            </button>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Equippable Gear from Stash */}
            <div className="lg:col-span-5 p-4 sm:p-5 rounded-2xl bg-[#1B221D] border border-[#2E3830] space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-xl font-bold text-[#F3EFE6]">Trang Bị Có Sẵn Trong Kho</h3>
                <button
                  type="button"
                  onClick={() => onChangeTab('shop')}
                  className="text-xs font-semibold text-amber-400 hover:underline"
                >
                  Mua thêm ở Chợ Đen
                </button>
              </div>
              <div className="space-y-2 max-h-[480px] overflow-y-auto pr-1">
                {profile.stash.filter((it) => getItemDef(it.defId).category !== 'valuable').length === 0 ? (
                  <p className="py-8 text-center text-xs text-[#8D9A8B]">
                    Chưa có trang bị dự phòng trong kho. Hãy ghé Chợ Đen hoặc săn thêm trong trận.
                  </p>
                ) : (
                  profile.stash
                    .filter((it) => getItemDef(it.defId).category !== 'valuable')
                    .map((item) => {
                      const def = getItemDef(item.defId);
                      const rarity = RARITY_META[def.rarity];
                      return (
                        <div
                          key={item.uid}
                          className={`flex items-center gap-3 p-2.5 rounded-xl border ${rarity.border} ${rarity.bg}`}
                        >
                          <div className="w-10 h-10 rounded-lg bg-[#141815]/70 flex items-center justify-center shrink-0">
                            <ItemIcon iconKey={def.iconKey} className="w-7 h-7" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-semibold text-[#F3EFE6] truncate">{def.name}</p>
                            <p className="text-[11px] text-[#9BA899] truncate">{def.description}</p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onEquipFromStash(item.uid)}
                            className="min-h-[38px] px-3 rounded-lg bg-amber-500 hover:bg-amber-400 text-[#141815] font-bold text-xs shrink-0"
                          >
                            Đeo
                          </button>
                        </div>
                      );
                    })
                )}
              </div>
            </div>
          </div>
        )}

        {/* === TAB 3: STASH / KHO ĐỒ === */}
        {activeTab === 'stash' && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#F3EFE6]">
                  Kho Đồ Căn Cứ ({profile.stash.length} vật phẩm)
                </h2>
                <p className="text-sm text-[#9BA899]">
                  Trang bị chiến lợi phẩm hoặc bán cổ vật để lấy Xu Vịt.
                </p>
              </div>
              {valuablesInStash.length > 0 && (
                <button
                  type="button"
                  onClick={onSellAllValuables}
                  className="min-h-[44px] px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#141815] font-bold text-xs whitespace-nowrap shrink-0"
                >
                  Bán Hết Vật Phẩm Giá Trị (+{formatRubles(valuablesTotal)})
                </button>
              )}
            </div>

            {/* Segmented Filter Control */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {(
                [
                  { id: 'all', label: 'Tất Cả' },
                  { id: 'weapon', label: 'Vũ Khí' },
                  { id: 'gear', label: 'Giáp & Balo' },
                  { id: 'consumable', label: 'Y Tế & Lựu Đạn' },
                  { id: 'valuable', label: 'Vật Phẩm Giá Trị' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setStashFilter(f.id)}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition ${
                    stashFilter === f.id
                      ? 'bg-[#2C372E] text-amber-300 border border-amber-500/40'
                      : 'bg-[#1B221D] text-[#9BA899] border border-[#2B352D] hover:text-[#F3EFE6]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            {filteredStash.length === 0 ? (
              <div className="py-12 text-center rounded-2xl border border-dashed border-[#333F35] text-sm text-[#8D9A8B]">
                Không có vật phẩm nào trong danh mục này.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {filteredStash.map((item: InventoryItem) => {
                  const def = getItemDef(item.defId);
                  const rarity = RARITY_META[def.rarity];
                  const isEquippable = def.category !== 'valuable';
                  return (
                    <div
                      key={item.uid}
                      className={`p-3.5 rounded-xl border flex flex-col justify-between gap-3 ${rarity.border} ${rarity.bg}`}
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-12 h-12 rounded-lg bg-[#141815]/75 flex items-center justify-center shrink-0">
                          <ItemIcon iconKey={def.iconKey} className="w-9 h-9" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-[#F3EFE6] truncate">{def.name}</p>
                          <p className="text-xs font-mono-num text-[#A3B0A1] mt-0.5">
                            <span style={{ color: rarity.color }}>{rarity.label}</span>
                            {' · '}
                            {formatRubles(def.value)}
                          </p>
                          <p className="text-xs text-[#9AA798] mt-1 line-clamp-2">{def.description}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 pt-2 border-t border-white/5">
                        {isEquippable && (
                          <button
                            type="button"
                            onClick={() => onEquipFromStash(item.uid)}
                            className="flex-1 min-h-[38px] rounded-lg bg-amber-500 hover:bg-amber-400 text-[#141815] font-bold text-xs"
                          >
                            Trang Bị
                          </button>
                        )}
                        {profile.safeBox.length < 2 && (
                          <button
                            type="button"
                            onClick={() => onMoveStashToSafeBox(item.uid)}
                            title="Cất vào Hộp An Toàn"
                            className="min-h-[38px] px-3 rounded-lg bg-emerald-950/60 border border-emerald-700/60 text-emerald-300 text-xs font-medium"
                          >
                            Hộp An Toàn
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onSellStashItem(item.uid)}
                          className="min-h-[38px] px-3 rounded-lg bg-[#263028] hover:bg-[#324035] text-[#F3EFE6] text-xs font-semibold font-mono-num"
                        >
                          Bán {formatRubles(def.value)}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Subtle Reset Profile Control at bottom of Stash */}
            <div className="pt-6 border-t border-[#252E27] flex items-center justify-between gap-4 text-xs text-[#8D9A8B]">
              <span>Dữ liệu được lưu tự động trên thiết bị này.</span>
              {!confirmReset ? (
                <button
                  type="button"
                  onClick={() => setConfirmReset(true)}
                  className="flex items-center gap-1.5 text-[#9BA899] hover:text-red-400 transition"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Đặt lại dữ liệu</span>
                </button>
              ) : (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmReset(false);
                      onResetSave();
                    }}
                    className="px-3 py-1.5 rounded-lg bg-red-600 text-white font-semibold"
                  >
                    Xác nhận xóa
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmReset(false)}
                    className="px-3 py-1.5 rounded-lg bg-[#263028] text-[#F3EFE6]"
                  >
                    Hủy
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* === TAB 4: SHOP / CHỢ ĐEN === */}
        {activeTab === 'shop' && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-2xl font-bold text-[#F3EFE6]">Chợ Đen Thương Gia Vịt</h2>
                <p className="text-sm text-[#9BA899]">
                  Nâng cấp hỏa lực, áo giáp và balo trước khi tiến vào Hầm Ngầm Duckov.
                </p>
              </div>
              <div className="font-mono-num text-sm font-bold text-amber-400">
                Hiện có: {formatRubles(profile.rubles)}
              </div>
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
              {(
                [
                  { id: 'all', label: 'Tất Cả' },
                  { id: 'weapon', label: 'Vũ Khí' },
                  { id: 'gear', label: 'Giáp & Balo' },
                  { id: 'consumable', label: 'Y Tế & Lựu Đạn' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setShopFilter(f.id)}
                  className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 transition ${
                    shopFilter === f.id
                      ? 'bg-[#2C372E] text-amber-300 border border-amber-500/40'
                      : 'bg-[#1B221D] text-[#9BA899] border border-[#2B352D] hover:text-[#F3EFE6]'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {filteredShop.map((def) => {
                const rarity = RARITY_META[def.rarity];
                const price = def.buyPrice ?? def.value * 2;
                const canAfford = profile.rubles >= price;
                return (
                  <div
                    key={def.id}
                    className={`p-4 rounded-xl border flex flex-col justify-between gap-3 ${rarity.border} ${rarity.bg}`}
                  >
                    <div className="flex items-start gap-3">
                      <div className="w-12 h-12 rounded-lg bg-[#141815]/75 flex items-center justify-center shrink-0">
                        <ItemIcon iconKey={def.iconKey} className="w-9 h-9" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-sm font-semibold text-[#F3EFE6] truncate">{def.name}</p>
                        <p className="text-xs mt-0.5" style={{ color: rarity.color }}>
                          {rarity.label}
                          {def.weapon ? ` · ST ${def.weapon.damage}${def.weapon.pellets > 1 ? `×${def.weapon.pellets}` : ''} · Băng ${def.weapon.magSize}` : ''}
                        </p>
                        <p className="text-xs text-[#A4B1A2] mt-1">{def.description}</p>
                      </div>
                    </div>
                    <button
                      type="button"
                      disabled={!canAfford}
                      onClick={() => onBuyItem(def.id)}
                      className="w-full min-h-[42px] rounded-lg bg-amber-500 hover:bg-amber-400 disabled:bg-[#273029] disabled:text-[#707E70] text-[#141815] font-bold text-xs font-mono-num transition"
                    >
                      {canAfford ? `Mua Ngay · ${formatRubles(price)}` : `Không đủ tiền · ${formatRubles(price)}`}
                    </button>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </main>

      {/* Mobile Fixed Bottom Tab Navigation Bar (Ergonomic Thumb Zone) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#141815]/95 backdrop-blur-md border-t border-[#2A342C] pb-safe">
        <div className="grid grid-cols-4 h-14 items-center">
          {NAV_TABS.map((t) => {
            const Icon = t.icon;
            const active = activeTab === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onChangeTab(t.id)}
                className={`h-full flex flex-col items-center justify-center gap-0.5 transition-colors ${
                  active ? 'text-amber-400' : 'text-[#8D9A8B]'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] font-semibold tracking-tight whitespace-nowrap">
                  {t.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
