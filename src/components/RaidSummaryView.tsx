import React from 'react';
import { ArrowRight, CheckCircle2, Lock, RotateCcw, Skull } from 'lucide-react';
import { formatRubles, getItemDef, RARITY_META } from '../game/items';
import { RaidSummary } from '../game/types';
import { ItemIcon } from './ItemIcon';

interface RaidSummaryViewProps {
  summary: RaidSummary;
  onReturnHideout: () => void;
  onQuickRedeploy: () => void;
}

export const RaidSummaryView: React.FC<RaidSummaryViewProps> = ({
  summary,
  onReturnHideout,
  onQuickRedeploy,
}) => {
  const isSuccess = summary.outcome === 'extracted';
  const mins = Math.floor(summary.durationSec / 60);
  const secs = summary.durationSec % 60;
  const durationLabel = `${mins}p ${String(secs).padStart(2, '0')}s`;

  const recoveredItems = [...summary.extractedItems, ...summary.safeBoxItems];

  return (
    <div className="min-h-[100dvh] bg-[#141815] text-[#F3EFE6] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-2xl bg-[#1B221D] border border-[#323E34] rounded-2xl overflow-hidden shadow-2xl">
        {/* Outcome Banner */}
        <div
          className={`p-6 border-b ${
            isSuccess
              ? 'bg-emerald-950/40 border-emerald-800/50'
              : 'bg-red-950/35 border-red-900/50'
          }`}
        >
          <div className="flex items-center gap-3">
            {isSuccess ? (
              <CheckCircle2 className="w-8 h-8 text-emerald-400 shrink-0" />
            ) : (
              <Skull className="w-8 h-8 text-red-400 shrink-0" />
            )}
            <div>
              <h1
                className={`font-display text-3xl sm:text-4xl font-extrabold tracking-wide ${
                  isSuccess ? 'text-emerald-300' : 'text-red-300'
                }`}
              >
                {isSuccess
                  ? 'RÚT LUI THÀNH CÔNG'
                  : summary.outcome === 'timeout'
                  ? 'HẾT THỜI GIAN CHIẾN DỊCH'
                  : 'ĐÃ GỤC NGÃ TRONG TRẬN'}
              </h1>
              <p className="text-sm text-[#B8C4B5] mt-0.5">
                {summary.mapName} · Thời gian {durationLabel}
                {summary.bossKilled ? ' · Đã tiêu diệt Boss!' : ''}
              </p>
            </div>
          </div>
        </div>

        {/* Metrics Row */}
        <div className="grid grid-cols-3 divide-x divide-[#2A342C] border-b border-[#2A342C] bg-[#171D18]">
          <div className="p-4 text-center">
            <p className="text-xs text-[#8D9A8B]">Vịt địch đã hạ</p>
            <p className="font-mono-num text-2xl font-bold text-[#F3EFE6] mt-1">{summary.kills}</p>
          </div>
          <div className="p-4 text-center">
            <p className="text-xs text-[#8D9A8B]">Giá trị mang về</p>
            <p className="font-mono-num text-2xl font-bold text-amber-400 mt-1">
              {formatRubles(summary.totalValue)}
            </p>
          </div>
          <div className="p-4 text-center">
            <p className="text-xs text-[#8D9A8B]">{isSuccess ? 'Vật phẩm giữ được' : 'Vật phẩm bị mất'}</p>
            <p
              className={`font-mono-num text-2xl font-bold mt-1 ${
                isSuccess ? 'text-emerald-400' : 'text-red-400'
              }`}
            >
              {isSuccess ? recoveredItems.length : summary.lostItemsCount}
            </p>
          </div>
        </div>

        {/* Loot List */}
        <div className="p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#F3EFE6]">
              {isSuccess
                ? 'Chiến lợi phẩm đã chuyển về Kho Căn Cứ'
                : 'Vật phẩm bảo toàn trong Hộp An Toàn'}
            </h2>
            {!isSuccess && (
              <span className="text-xs text-emerald-400 flex items-center gap-1">
                <Lock className="w-3.5 h-3.5" />
                <span>Hộp An Toàn</span>
              </span>
            )}
          </div>

          {recoveredItems.length === 0 ? (
            <div className="py-8 text-center text-sm text-[#8D9A8B] border border-dashed border-[#323E34] rounded-xl">
              {isSuccess
                ? 'Bạn đã rút lui an toàn nhưng chưa nhặt thêm vật phẩm nào.'
                : 'Không có vật phẩm nào trong Hộp An Toàn. Trang bị chính của bạn đã bị mất.'}
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-60 overflow-y-auto pr-1">
              {recoveredItems.map((item) => {
                const def = getItemDef(item.defId);
                const rarity = RARITY_META[def.rarity];
                return (
                  <div
                    key={item.uid}
                    className={`flex items-center gap-3 p-2.5 rounded-xl border ${rarity.border} ${rarity.bg}`}
                  >
                    <ItemIcon iconKey={def.iconKey} className="w-8 h-8 shrink-0" />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-[#F3EFE6] truncate">{def.name}</p>
                      <p className="text-[11px] font-mono-num text-amber-300">
                        {formatRubles(def.value)}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Action Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <button
              type="button"
              onClick={onReturnHideout}
              className="flex-1 min-h-[48px] px-5 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#141815] font-bold text-sm flex items-center justify-center gap-2 transition"
            >
              <span>Về Căn Cứ Vịt</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onQuickRedeploy}
              className="min-h-[48px] px-5 rounded-xl bg-[#263028] hover:bg-[#313E34] border border-[#3B493E] text-[#F3EFE6] font-semibold text-sm flex items-center justify-center gap-2 transition whitespace-nowrap"
            >
              <RotateCcw className="w-4 h-4" />
              <span>Xuất Kích Lại</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
