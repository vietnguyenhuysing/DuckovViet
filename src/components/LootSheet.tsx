import React from 'react';
import { ArrowDownToLine, Lock, Trash2, X } from 'lucide-react';
import { formatRubles, getItemDef, RARITY_META } from '../game/items';
import { InventoryItem, LootCrate } from '../game/types';
import { ItemIcon } from './ItemIcon';

interface LootSheetProps {
  crate: LootCrate | null;
  backpack: InventoryItem[];
  backpackCapacity: number;
  safeBox: InventoryItem[];
  safeBoxCapacity: number;
  onTakeItem: (itemUid: string, toSafeBox: boolean) => void;
  onTakeAll: () => void;
  onMoveToSafeBox: (itemUid: string) => void;
  onMoveFromSafeBox: (itemUid: string) => void;
  onDropBackpackItem: (itemUid: string) => void;
  onClose: () => void;
}

export const LootSheet: React.FC<LootSheetProps> = ({
  crate,
  backpack,
  backpackCapacity,
  safeBox,
  safeBoxCapacity,
  onTakeItem,
  onTakeAll,
  onMoveToSafeBox,
  onMoveFromSafeBox,
  onDropBackpackItem,
  onClose,
}) => {
  const totalPackValue = [...backpack, ...safeBox].reduce(
    (sum, it) => sum + getItemDef(it.defId).value,
    0
  );

  return (
    <div
      className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-2xl max-h-[86dvh] bg-[#1A201B] border-t sm:border border-[#38443A] rounded-t-3xl sm:rounded-2xl flex flex-col overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile grab bar */}
        <div className="sm:hidden w-10 h-1.5 bg-[#3D4A3F] rounded-full mx-auto mt-2.5" />

        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-5 py-3.5 border-b border-[#2E3830]">
          <div className="min-w-0">
            <h2 className="font-display text-xl font-bold tracking-wide text-[#F3EFE6] truncate">
              {crate ? crate.label : 'Balo Chiến Dịch'}
            </h2>
            <p className="text-xs text-[#9BA899] font-mono-num">
              Balo {backpack.length}/{backpackCapacity} ô · Tổng giá trị {formatRubles(totalPackValue)}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {crate && crate.items.length > 0 && (
              <button
                type="button"
                onClick={onTakeAll}
                className="min-h-[40px] px-3.5 py-2 rounded-lg bg-amber-500 text-[#141815] font-bold text-xs flex items-center gap-1.5 hover:bg-amber-400 active:scale-95 transition whitespace-nowrap"
              >
                <ArrowDownToLine className="w-4 h-4" />
                <span>Lấy Hết</span>
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              className="min-w-[40px] min-h-[40px] rounded-lg bg-[#262F28] border border-[#38443A] text-[#F3EFE6] flex items-center justify-center hover:bg-[#313C33]"
              aria-label="Đóng"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-5">
          {/* Crate Contents */}
          {crate && (
            <section>
              <div className="flex items-center justify-between mb-2.5">
                <h3 className="text-xs font-semibold text-amber-400">
                  Vật phẩm trong hòm ({crate.items.length})
                </h3>
                <span className="text-xs text-[#8C998A]">Chạm để nhặt vào balo</span>
              </div>
              {crate.items.length === 0 ? (
                <div className="py-6 text-center text-sm text-[#8C998A] border border-dashed border-[#344036] rounded-xl">
                  Hòm đã trống.
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {crate.items.map((item) => {
                    const def = getItemDef(item.defId);
                    const rarity = RARITY_META[def.rarity];
                    const canFitPack = backpack.length < backpackCapacity;
                    const canFitSafe = safeBox.length < safeBoxCapacity;
                    return (
                      <div
                        key={item.uid}
                        className={`flex items-center gap-3 p-2.5 rounded-xl border ${rarity.border} ${rarity.bg}`}
                      >
                        <div className="w-11 h-11 rounded-lg bg-[#141815]/70 flex items-center justify-center shrink-0">
                          <ItemIcon iconKey={def.iconKey} className="w-8 h-8" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-[#F3EFE6] truncate">{def.name}</p>
                          <p className="text-xs font-mono-num text-[#A3B0A1]">
                            <span style={{ color: rarity.color }}>{rarity.label}</span>
                            {' · '}
                            {formatRubles(def.value)}
                          </p>
                        </div>
                        <div className="flex items-center gap-1.5 shrink-0">
                          {canFitSafe && (
                            <button
                              type="button"
                              onClick={() => onTakeItem(item.uid, true)}
                              title="Cất vào Hộp An Toàn"
                              className="min-w-[38px] min-h-[38px] rounded-lg bg-emerald-900/60 border border-emerald-600/60 text-emerald-300 flex items-center justify-center hover:bg-emerald-800/70"
                            >
                              <Lock className="w-4 h-4" />
                            </button>
                          )}
                          <button
                            type="button"
                            disabled={!canFitPack}
                            onClick={() => onTakeItem(item.uid, false)}
                            className="min-h-[38px] px-3 rounded-lg bg-amber-500 text-[#141815] font-bold text-xs disabled:opacity-40 hover:bg-amber-400"
                          >
                            Nhặt
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          )}

          {/* Safe Container (2 Protected Slots) */}
          <section>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-semibold text-emerald-400 flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5" />
                <span>Hộp An Toàn ({safeBox.length}/{safeBoxCapacity})</span>
              </h3>
              <span className="text-xs text-[#8C998A]">Giữ lại ngay cả khi gục ngã</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {Array.from({ length: safeBoxCapacity }).map((_, idx) => {
                const item = safeBox[idx];
                if (!item) {
                  return (
                    <div
                      key={`empty-safe-${idx}`}
                      className="h-16 rounded-xl border border-dashed border-emerald-800/60 bg-emerald-950/15 flex items-center justify-center text-xs text-emerald-600/80"
                    >
                      Ô an toàn trống
                    </div>
                  );
                }
                const def = getItemDef(item.defId);
                const rarity = RARITY_META[def.rarity];
                return (
                  <div
                    key={item.uid}
                    className={`flex items-center gap-2.5 p-2 rounded-xl border border-emerald-600/60 ${rarity.bg}`}
                  >
                    <ItemIcon iconKey={def.iconKey} className="w-8 h-8 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-[#F3EFE6] truncate">{def.shortName}</p>
                      <p className="text-[11px] font-mono-num text-amber-300">{formatRubles(def.value)}</p>
                    </div>
                    <button
                      type="button"
                      disabled={backpack.length >= backpackCapacity}
                      onClick={() => onMoveFromSafeBox(item.uid)}
                      className="min-h-[34px] px-2 rounded-lg bg-[#253027] text-xs text-[#CBD5C9] disabled:opacity-40"
                    >
                      Ra
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Raid Backpack */}
          <section>
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-xs font-semibold text-[#D6DDD3]">
                Balo Đang Mang ({backpack.length}/{backpackCapacity})
              </h3>
              <span className="text-xs text-[#8C998A]">Mất nếu không rút lui thành công</span>
            </div>
            {backpack.length === 0 ? (
              <div className="py-5 text-center text-xs text-[#8C998A] border border-dashed border-[#344036] rounded-xl">
                Balo trống. Hãy mở hòm tiếp tế hoặc lục balo vịt địch.
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {backpack.map((item) => {
                  const def = getItemDef(item.defId);
                  const rarity = RARITY_META[def.rarity];
                  return (
                    <div
                      key={item.uid}
                      className={`flex items-center gap-2.5 p-2 rounded-xl border ${rarity.border} ${rarity.bg}`}
                    >
                      <ItemIcon iconKey={def.iconKey} className="w-8 h-8 shrink-0" />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-[#F3EFE6] truncate">{def.name}</p>
                        <p className="text-[11px] font-mono-num text-[#9BA899]">
                          {formatRubles(def.value)}
                        </p>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        {safeBox.length < safeBoxCapacity && (
                          <button
                            type="button"
                            onClick={() => onMoveToSafeBox(item.uid)}
                            title="Chuyển vào Hộp An Toàn"
                            className="min-w-[34px] min-h-[34px] rounded-lg bg-emerald-900/50 text-emerald-300 flex items-center justify-center"
                          >
                            <Lock className="w-3.5 h-3.5" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => onDropBackpackItem(item.uid)}
                          title="Bỏ lại vật phẩm"
                          className="min-w-[34px] min-h-[34px] rounded-lg bg-red-950/60 text-red-300 flex items-center justify-center"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>

        {/* Bottom Close Action */}
        <div className="p-3.5 pb-safe border-t border-[#2E3830] bg-[#151A16]">
          <button
            type="button"
            onClick={onClose}
            className="w-full min-h-[46px] rounded-xl bg-[#273129] hover:bg-[#313D33] text-[#F3EFE6] font-semibold text-sm transition"
          >
            Tiếp Tục Chiến Đấu
          </button>
        </div>
      </div>
    </div>
  );
};
