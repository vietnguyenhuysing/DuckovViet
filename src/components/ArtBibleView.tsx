import React, { useState } from 'react';
import {
  Download,
  Eye,
  FileText,
  Layers,
  Maximize2,
  Smartphone,
  X,
} from 'lucide-react';
import {
  ANIMO_REFERENCE_URL,
  ANIMO_TRANSLATION_RULES,
  buildArtBibleMarkdown,
  CharacterFaction,
  COLOR_PALETTE_SPEC,
  ConceptBoard,
  CORE_STYLE_PROMPT,
  DIRECTION_A_SPECS,
  ENV_ASSET_BOARDS,
  EnvZoneId,
  FORBIDDEN_PROMPT_TERMS,
  MAP_ASSEMBLY_LAYERS,
  MASTER_DIRECTION_A_BOARD,
  RETENTION_PILLARS,
  TURNAROUND_BOARDS,
  TURNAROUND_TEMPLATE_URL,
  WEAPON_BOARDS,
  WeaponClassId,
  WORLD_BOARDS,
} from '../art/artData';
import { TileSlicerPanel } from './TileSlicerPanel';

export type ArtSection = 'weapons' | 'turnarounds' | 'assets' | 'worlds' | 'overview';
type QaMode = 'normal' | 'scale140' | 'silhouette';
type TurnaroundFilter = 'all' | CharacterFaction;
type EnvFilter = 'all' | EnvZoneId;
type WeaponFilter = 'all' | WeaponClassId;

interface ArtBibleViewProps {
  activeSection: ArtSection;
  onChangeSection: (s: ArtSection) => void;
}

export const ArtBibleView: React.FC<ArtBibleViewProps> = ({
  activeSection,
  onChangeSection,
}) => {
  const [qaModes, setQaModes] = useState<Record<string, QaMode>>({});
  const [lightboxBoard, setLightboxBoard] = useState<ConceptBoard | null>(null);
  const [expandedPromptId, setExpandedPromptId] = useState<string | null>(null);
  const [turnaroundFilter, setTurnaroundFilter] = useState<TurnaroundFilter>('all');
  const [envFilter, setEnvFilter] = useState<EnvFilter>('all');
  const [weaponFilter, setWeaponFilter] = useState<WeaponFilter>('all');
  const [showTemplateCompare, setShowTemplateCompare] = useState(false);
  const [showMapGuide, setShowMapGuide] = useState(true);

  const getQaMode = (id: string): QaMode => qaModes[id] || 'normal';
  const setQaMode = (id: string, mode: QaMode) =>
    setQaModes((prev) => ({ ...prev, [id]: mode }));

  const allyCount = TURNAROUND_BOARDS.filter((b) => b.faction === 'ally').length;
  const enemyCount = TURNAROUND_BOARDS.filter((b) => b.faction === 'enemy').length;
  const prisonCount = ENV_ASSET_BOARDS.filter((b) => b.envZone === 'prison').length;
  const baseCount = ENV_ASSET_BOARDS.filter((b) => b.envZone === 'base').length;
  const mexicoCount = ENV_ASSET_BOARDS.filter((b) => b.envZone === 'mexico').length;
  const totalBoardCount =
    1 +
    TURNAROUND_BOARDS.length +
    WEAPON_BOARDS.length +
    ENV_ASSET_BOARDS.length +
    WORLD_BOARDS.length;

  const filteredTurnarounds = TURNAROUND_BOARDS.filter((board) =>
    turnaroundFilter === 'all' ? true : board.faction === turnaroundFilter
  );

  const filteredEnvKits = ENV_ASSET_BOARDS.filter((board) =>
    envFilter === 'all' ? true : board.envZone === envFilter
  );

  const filteredWeapons = WEAPON_BOARDS.filter((board) =>
    weaponFilter === 'all' ? true : board.weaponClass === weaponFilter
  );

  const handleDownloadReport = () => {
    const md = buildArtBibleMarkdown();
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'BAO_CAO_ART_HUONG_A_HAI_CAU_DUCKOV.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadBoardPng = async (board: ConceptBoard) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = board.imageUrl;
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject();
    }).catch(() => {});

    const targetW =
      board.aspect === '1:1' ? 2048 : board.aspect === '9:16' ? 1080 : 2048;
    const targetH =
      board.aspect === '1:1' ? 2048 : board.aspect === '9:16' ? 1920 : 1152;

    const canvas = document.createElement('canvas');
    canvas.width = targetW;
    canvas.height = targetH;
    const ctx = canvas.getContext('2d');
    if (ctx && img.naturalWidth > 0) {
      ctx.drawImage(img, 0, 0, targetW, targetH);
      const url = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      a.href = url;
      a.download = `${board.id}_${targetW}x${targetH}.png`;
      a.click();
    }
  };

  const renderBoardCard = (board: ConceptBoard) => {
    const mode = getQaMode(board.id);
    const isPromptOpen = expandedPromptId === board.id;
    const isSquareSheet = board.aspect === '1:1';
    const isVerticalWorld = board.aspect === '9:16';
    const isWhiteCanvasSheet =
      isSquareSheet || board.category === 'env_kit' || board.category === 'weapon';

    return (
      <article
        key={board.id}
        className="rounded-2xl overflow-hidden border border-[#2A333D] bg-[#181E24] flex flex-col"
      >
        {/* Interactive QA Toolbar */}
        <div className="px-4 py-3 border-b border-[#252E37] flex flex-wrap items-center justify-between gap-2 bg-[#14191F]">
          <div className="min-w-0">
            <p
              className={`text-xs font-medium ${
                board.faction === 'enemy'
                  ? 'text-rose-400'
                  : board.envZone === 'mexico' || board.weaponClass === 'shotgun'
                    ? 'text-amber-400'
                    : board.envZone === 'base' || board.weaponClass === 'rifle'
                      ? 'text-emerald-400'
                      : 'text-sky-400'
              }`}
            >
              {board.code}
            </p>
            <h3 className="font-display text-xl font-bold text-[#F4F7FA] truncate">
              {board.title}
            </h3>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#0E1216] border border-[#242D36]">
            {(
              [
                { id: 'normal', label: 'Chuẩn', icon: Eye },
                { id: 'scale140', label: '140px', icon: Smartphone },
                { id: 'silhouette', label: 'Bóng đen', icon: Eye },
              ] as const
            ).map((btn) => {
              const active = mode === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  onClick={() => setQaMode(board.id, btn.id)}
                  className={`min-h-[32px] px-2.5 rounded-md text-xs font-medium transition whitespace-nowrap ${
                    active
                      ? 'bg-sky-400 text-[#0D1115] font-bold'
                      : 'text-[#9BA8B5] hover:text-white'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Visual Preview Stage */}
        <div
          className={`relative w-full overflow-hidden flex items-center justify-center ${
            mode === 'silhouette'
              ? 'bg-[#D3D8DC]'
              : isWhiteCanvasSheet && mode === 'normal'
                ? 'bg-white'
                : 'bg-[#101418]'
          } ${
            isSquareSheet
              ? 'aspect-square'
              : isVerticalWorld
                ? 'min-h-[380px] sm:min-h-[480px]'
                : 'aspect-video'
          }`}
        >
          {mode === 'scale140' ? (
            <div className="p-5 flex flex-col items-center justify-center gap-3 w-full">
              <div className="w-[320px] max-w-full rounded-2xl border-2 border-[#394552] bg-[#1C232A] p-3 shadow-xl">
                <p className="text-[11px] text-[#9BA8B5] text-center mb-2 font-mono-num">
                  Kiểm thử độ rõ ở cỡ ~140px trên màn hình điện thoại
                </p>
                <div
                  className={`flex items-center justify-center rounded-xl p-2 overflow-hidden ${
                    isWhiteCanvasSheet ? 'bg-white' : 'bg-[#262E36]'
                  }`}
                >
                  <img
                    src={board.imageUrl}
                    alt={`${board.title} cỡ 140px`}
                    referrerPolicy="no-referrer"
                    className={
                      isVerticalWorld
                        ? 'h-[320px] w-auto object-contain rounded'
                        : isSquareSheet
                          ? 'h-[210px] w-auto object-contain rounded'
                          : 'h-[155px] w-auto object-contain rounded'
                    }
                  />
                </div>
              </div>
              <p className="text-xs text-[#9BA8B5] text-center max-w-md">
                Ở kích thước chơi thực tế (~140px), mảng màu lì + dáng khối rõ ràng giúp đọc hình tức thì không bị rối.
              </p>
            </div>
          ) : (
            <img
              src={board.imageUrl}
              alt={board.title}
              referrerPolicy="no-referrer"
              style={
                mode === 'silhouette'
                  ? { filter: 'grayscale(1) contrast(6) brightness(0.18)' }
                  : undefined
              }
              className={
                isWhiteCanvasSheet
                  ? 'w-full h-full object-contain'
                  : isVerticalWorld
                    ? 'max-h-[480px] w-auto object-contain mx-auto'
                    : 'w-full h-full object-cover'
              }
            />
          )}

          <button
            type="button"
            onClick={() => setLightboxBoard(board)}
            className="absolute bottom-3 right-3 min-w-[38px] min-h-[38px] rounded-lg bg-[#0D1115]/85 hover:bg-[#0D1115] border border-white/15 text-white flex items-center justify-center"
            aria-label="Phóng to ảnh"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>

        {/* Art Director Critique & Honest QA */}
        <div className="p-5 flex-1 flex flex-col justify-between gap-4">
          <div className="space-y-3.5">
            {board.roleTag && (
              <p className="text-xs font-semibold text-[#9BA8B5]">
                {board.roleTag} · {board.targetSize}
              </p>
            )}
            <p className="text-sm text-[#D6DFE7] leading-relaxed">{board.summary}</p>

            {board.assetItems && board.assetItems.length > 0 && (
              <div className="p-3.5 rounded-xl bg-[#12171C] border border-[#242E38] space-y-2">
                <p className="text-xs font-semibold text-sky-400">
                  {board.category === 'weapon'
                    ? `Danh sách mẫu súng Duckov (${board.assetItems.length} mẫu)`
                    : `Danh mục Prefab 3D trong bộ (${board.assetItems.length} vật thể)`}
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1 text-xs text-[#C6D2DC]">
                  {board.assetItems.map((item, idx) => (
                    <p key={idx} className="leading-relaxed">
                      · {item}
                    </p>
                  ))}
                </div>
              </div>
            )}

            {board.tileSliceSpec && (
              <TileSlicerPanel
                imageUrl={board.imageUrl}
                spec={board.tileSliceSpec}
              />
            )}

            {board.rigNote && (
              <p className="text-xs text-sky-300 font-medium leading-relaxed">
                Kỹ thuật 3D & Rig: {board.rigNote}
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#26303A] text-xs">
              <div className="space-y-1.5">
                <p className="font-semibold text-emerald-400">Điểm đạt chuẩn</p>
                <ul className="space-y-1.5 text-[#C3CFD9] leading-relaxed">
                  {board.pros.map((p, idx) => (
                    <li key={idx}>• {p}</li>
                  ))}
                </ul>
              </div>
              <div className="space-y-1.5">
                <p className="font-semibold text-amber-400">Soi lỗi trung thực cần chỉnh</p>
                <ul className="space-y-1.5 text-[#C3CFD9] leading-relaxed">
                  {board.honestFlaws.map((f, idx) => (
                    <li key={idx}>• {f}</li>
                  ))}
                </ul>
              </div>
            </div>

            {isPromptOpen && (
              <div className="p-3 rounded-xl bg-[#0F1317] border border-[#27313B] text-xs font-mono-num text-[#A8B6C2] leading-relaxed">
                {board.promptUsed}
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-[#26303A] flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setExpandedPromptId(isPromptOpen ? null : board.id)}
                className="min-h-[38px] px-3 rounded-lg bg-[#222B33] hover:bg-[#2B3640] text-xs font-medium text-[#D6DFE7]"
              >
                {isPromptOpen ? 'Ẩn Prompt' : 'Xem Prompt Gốc'}
              </button>
              <button
                type="button"
                onClick={() => handleDownloadBoardPng(board)}
                className="min-h-[38px] px-3 rounded-lg bg-[#222B33] hover:bg-[#2B3640] text-xs font-medium text-[#D6DFE7] flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Tải PNG ({board.targetSize.split(' ')[0]})</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => setLightboxBoard(board)}
              className="min-h-[38px] px-3.5 rounded-lg bg-[#1F2A35] hover:bg-[#283644] text-xs font-semibold text-sky-300"
            >
              Soi Toàn Màn Hình
            </button>
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="min-h-[100dvh] bg-[#0F1317] text-[#F4F7FA] pb-16">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 h-15 bg-[#0F1317]/95 backdrop-blur-md border-b border-[#232C35]">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => onChangeSection('weapons')}
            className="font-display text-2xl font-extrabold tracking-wide text-[#F4F7FA] whitespace-nowrap shrink-0"
          >
            SEALOV ART · HƯỚNG A
          </button>

          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium">
            {(
              [
                { id: 'weapons', label: `Kho Súng (${WEAPON_BOARDS.length})` },
                { id: 'turnarounds', label: `5 Góc 3D (${TURNAROUND_BOARDS.length})` },
                { id: 'assets', label: `Môi Trường (${ENV_ASSET_BOARDS.length})` },
                { id: 'worlds', label: 'Top-Down Duckov' },
                { id: 'overview', label: 'Tổng Quan & Màu' },
              ] as const
            ).map((link) => {
              const active = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => onChangeSection(link.id)}
                  className={`py-1 border-b-2 transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'text-sky-400 border-sky-400 font-semibold'
                      : 'text-[#9DAAB7] border-transparent hover:text-white'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={handleDownloadReport}
            className="min-h-[40px] px-4 py-2 rounded-lg bg-sky-400 hover:bg-sky-300 text-[#0D1115] font-bold text-xs sm:text-sm flex items-center gap-2 transition whitespace-nowrap shrink-0"
          >
            <FileText className="w-4 h-4 shrink-0" />
            <span>Tải Báo Cáo Hướng A</span>
          </button>
        </div>
      </header>

      {/* Mobile & Tablet Compact Section Tabs */}
      <div className="lg:hidden sticky top-15 z-20 bg-[#13181E]/95 backdrop-blur-md border-b border-[#232C35] px-3 py-2 flex items-center gap-1.5 overflow-x-auto">
        {(
          [
            { id: 'weapons', label: `Kho Súng (${WEAPON_BOARDS.length})` },
            { id: 'turnarounds', label: `5 Góc 3D (${TURNAROUND_BOARDS.length})` },
            { id: 'assets', label: `Môi Trường (${ENV_ASSET_BOARDS.length})` },
            { id: 'worlds', label: 'Top-Down' },
            { id: 'overview', label: 'Tổng Quan & Màu' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChangeSection(tab.id)}
            className={`min-h-[38px] px-3.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 ${
              activeSection === tab.id
                ? 'bg-sky-400 text-[#0D1115]'
                : 'bg-[#1C232B] text-[#A4B1BD]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-7 sm:pt-10 space-y-12">
        {/* === TAB 0 (DEFAULT): DUCKOV-INSPIRED WEAPON ARSENAL (DIRECTION A) === */}
        {activeSection === 'weapons' && (
          <section className="space-y-7">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-5 border-b border-[#202932]">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-medium text-sky-400">
                  Kho Vũ Khí Hướng A · Tham Khảo Trực Tiếp Các Dòng Súng Kinh Điển Của Escape from Duckov
                </p>
                <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.06] text-[#F4F7FA]">
                  48 Mẫu Súng &amp; Vũ Khí Độc Lạ Chuẩn 3D (Kèm 30 Vũ Khí Las Vegas &amp; Điện)
                </h1>
                <p className="text-sm sm:text-base text-[#B6C3CE] leading-relaxed">
                  Phủ đủ lộ trình từ khẩu <strong className="text-white">PM khởi đầu</strong> trong trại giam, cường hóa tại Nhà Rèn lên <strong className="text-white">AK-103 / MP-155 ULTIMA / DT MDR-556</strong>, đến <strong className="text-white">30 vũ khí độc lạ Las Vegas &amp; hệ Điện</strong> (Súng Điện Tesla · Sòng Bạc · Ảo Thuật · Đại Lộ Neon · Hồ Bơi · Cận Chiến Dị).
                </p>
              </div>

              <div className="flex items-center gap-1 p-1 rounded-xl bg-[#14191F] border border-[#26303A] overflow-x-auto max-w-full">
                {(
                  [
                    { id: 'all', label: `Tất cả (${WEAPON_BOARDS.length})` },
                    { id: 'vegas_exotic', label: 'Las Vegas & Điện (5)' },
                    { id: 'pistol_smg', label: 'Lục & SMG' },
                    { id: 'shotgun', label: 'Shotgun' },
                    { id: 'rifle', label: 'Súng Trường' },
                    { id: 'sniper_special', label: 'Bắn Tỉa & Gacha' },
                  ] as const
                ).map((f) => {
                  const active = weaponFilter === f.id;
                  return (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setWeaponFilter(f.id)}
                      className={`min-h-[38px] px-3.5 rounded-lg text-xs font-semibold transition whitespace-nowrap shrink-0 ${
                        active
                          ? 'bg-sky-400 text-[#0D1115]'
                          : 'text-[#A4B1BD] hover:text-white'
                      }`}
                    >
                      {f.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-7">
              {filteredWeapons.map((board) => renderBoardCard(board))}
            </div>
          </section>
        )}

        {/* === TAB 1: ENVIRONMENT ASSET KITS (PRISON -> BASE -> MEXICO) === */}
        {activeSection === 'assets' && (
          <section className="space-y-7">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-5 border-b border-[#202932]">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-medium text-sky-400">
                  Bộ Asset Môi Trường Modular Hướng A · Nhà Ngục → Cổng Ngoài · Khu Căn Cứ · Vùng 1 Mexico
                </p>
                <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.06] text-[#F4F7FA]">
                  {ENV_ASSET_BOARDS.length} Bộ Asset Môi Trường, Xe Cộ & Trang Trí Dựng 3D
                </h1>
                <p className="text-sm sm:text-base text-[#B6C3CE] leading-relaxed">
                  Tất cả vật thể được tách rời trên nền trắng chuẩn studio, giữ đồng bộ <strong className="text-white">cel-shading lì + viền tối mảnh Hướng A</strong> — từ Nhà Ngục, Căn Cứ đến Trạm Xăng, Container, Xe Cộ và Trang Trí Vùng 1 Mexico.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1 p-1 rounded-xl bg-[#14191F] border border-[#26303A] overflow-x-auto max-w-full">
                  {(
                    [
                      { id: 'all', label: `Tất cả (${ENV_ASSET_BOARDS.length})` },
                      { id: 'mexico', label: `Vùng 1 Mexico (${mexicoCount})` },
                      { id: 'prison', label: `Nhà Ngục (${prisonCount})` },
                      { id: 'base', label: `Căn Cứ (${baseCount})` },
                    ] as const
                  ).map((f) => {
                    const active = envFilter === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setEnvFilter(f.id)}
                        className={`min-h-[38px] px-3.5 rounded-lg text-xs font-semibold transition whitespace-nowrap shrink-0 ${
                          active
                            ? 'bg-sky-400 text-[#0D1115]'
                            : 'text-[#A4B1BD] hover:text-white'
                        }`}
                      >
                        {f.label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setShowMapGuide((prev) => !prev)}
                  className={`min-h-[46px] px-4 rounded-xl text-xs font-semibold border flex items-center gap-2 transition whitespace-nowrap ${
                    showMapGuide
                      ? 'bg-sky-500/15 border-sky-400 text-sky-300'
                      : 'bg-[#161C22] border-[#2B3540] text-[#C5D1DC] hover:text-white'
                  }`}
                >
                  <Layers className="w-4 h-4 shrink-0" />
                  <span>{showMapGuide ? 'Ẩn Checklist 8 Lớp Ghép Map' : 'Xem Checklist 8 Lớp Ghép Map'}</span>
                </button>
              </div>
            </div>

            {/* 8-Layer Complete Top-Down Map Assembly Blueprint for Devs */}
            {showMapGuide && (
              <div className="p-5 rounded-2xl bg-[#14191F] border border-[#293542] space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                  <div>
                    <p className="text-xs font-semibold text-sky-400">
                      Cẩm Nang Ghép Bản Đồ Hoàn Chỉnh Cho Dev (Unity / Godot / Top-Down 65°)
                    </p>
                    <h2 className="font-display text-2xl font-bold text-[#F4F7FA] mt-0.5">
                      8 Lớp Môi Trường Bắt Buộc Để Lắp Ra 1 Map Chơi Được Hoàn Chỉnh
                    </h2>
                  </div>
                  <p className="text-xs text-[#9AA8B5]">
                    Tất cả 8 lớp đều đã có bộ Asset tách rời sẵn sàng tải bên dưới.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                  {MAP_ASSEMBLY_LAYERS.map((item, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-[#192027] border border-[#26313D] space-y-1.5"
                    >
                      <p className="font-mono-num text-[11px] font-bold text-amber-400">
                        {item.kitRef}
                      </p>
                      <h3 className="text-xs font-bold text-[#F4F7FA] leading-snug">
                        {item.layer}
                      </h3>
                      <p className="text-xs text-[#A9B7C4] leading-relaxed">
                        {item.whyNeeded}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="grid grid-cols-1 gap-7">
              {filteredEnvKits.map((board) => renderBoardCard(board))}
            </div>
          </section>
        )}

        {/* === TAB 1: 5-VIEW ORTHOGRAPHIC CHARACTER SHEETS (DIRECTION A LOCKED) === */}
        {activeSection === 'turnarounds' && (
          <section className="space-y-7">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 pb-5 border-b border-[#202932]">
              <div className="space-y-2 max-w-2xl">
                <p className="text-xs font-medium text-sky-400">
                  Đã Chốt Duy Nhất Hướng A · Bảng Kỹ Thuật 5 Góc Dựng 3D (FRONT · BACK · SIDE · TOP · 3/4 VIEW)
                </p>
                <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight leading-[1.06] text-[#F4F7FA]">
                  Chi Tiết {TURNAROUND_BOARDS.length} Nhân Vật Hướng A Chuẩn 5 Góc
                </h1>
                <p className="text-sm sm:text-base text-[#B6C3CE] leading-relaxed">
                  Toàn bộ dự án tập trung 100% vào <strong className="text-white">Hướng A (Thú Khối Aniimo × Duckov)</strong>. Mỗi nhân vật đều được xuất đủ 5 góc chuẩn chỉnh theo bố cục mẫu, kèm góc nhìn <strong className="text-white">TOP</strong> từ trên xuống phục vụ camera game gốc Duckov.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1 p-1 rounded-xl bg-[#14191F] border border-[#26303A]">
                  {(
                    [
                      { id: 'all', label: `Tất cả (${TURNAROUND_BOARDS.length})` },
                      { id: 'ally', label: `Phe Mình (${allyCount})` },
                      { id: 'enemy', label: `Mafia Địch (${enemyCount})` },
                    ] as const
                  ).map((f) => {
                    const active = turnaroundFilter === f.id;
                    return (
                      <button
                        key={f.id}
                        type="button"
                        onClick={() => setTurnaroundFilter(f.id)}
                        className={`min-h-[38px] px-3.5 rounded-lg text-xs font-semibold transition whitespace-nowrap ${
                          active
                            ? 'bg-sky-400 text-[#0D1115]'
                            : 'text-[#A4B1BD] hover:text-white'
                        }`}
                      >
                        {f.label}
                      </button>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={() => setShowTemplateCompare((prev) => !prev)}
                  className={`min-h-[46px] px-4 rounded-xl text-xs font-semibold border flex items-center gap-2 transition whitespace-nowrap ${
                    showTemplateCompare
                      ? 'bg-sky-500/15 border-sky-400 text-sky-300'
                      : 'bg-[#161C22] border-[#2B3540] text-[#C5D1DC] hover:text-white'
                  }`}
                >
                  <Layers className="w-4 h-4 shrink-0" />
                  <span>{showTemplateCompare ? 'Ẩn So Sánh Bố Cục Mẫu' : 'Đối Chiếu Hình Mẫu 5 Góc'}</span>
                </button>
              </div>
            </div>

            {/* Optional Side-by-Side Comparison with User's Layout Reference */}
            {showTemplateCompare && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 p-5 rounded-2xl bg-[#14191F] border border-sky-500/40">
                <div className="space-y-2.5">
                  <p className="text-xs font-semibold text-[#9BA8B5]">
                    01. Bố Cục Mẫu Bạn Gửi (5 Khung Chuẩn 3D)
                  </p>
                  <div className="aspect-square rounded-xl overflow-hidden bg-white border border-[#2A333D]">
                    <img
                      src={TURNAROUND_TEMPLATE_URL}
                      alt="Bố cục 5 góc tham chiếu SR-19"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
                <div className="space-y-2.5">
                  <p className="text-xs font-semibold text-sky-400">
                    02. Bản Áp Dụng Hướng A (SL-01 / WHITE SEAL)
                  </p>
                  <div className="aspect-square rounded-xl overflow-hidden bg-white border border-sky-400/60">
                    <img
                      src={TURNAROUND_BOARDS[0].imageUrl}
                      alt="Bảng 5 góc Hải Cẩu Trắng Hướng A"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* 5 Turnaround Sheets Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
              {filteredTurnarounds.map((board) => renderBoardCard(board))}
            </div>
          </section>
        )}

        {/* === TAB 2: OVERVIEW & DIRECTION A DNA === */}
        {activeSection === 'overview' && (
          <>
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-5 flex flex-col justify-center space-y-5">
                <p className="text-xs font-medium text-sky-400">
                  Art Direction Bible Chính Thức · Khóa 100% Hướng A (Aniimo × Duckov)
                </p>
                <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.04] text-[#F4F7FA] text-balance">
                  Chuẩn Tạo Hình Hướng A Cho Toàn Dự Án
                </h1>
                <p className="text-base text-[#C2CED8] leading-relaxed">
                  Đã loại bỏ các phương án phụ và khóa chặt toàn bộ dây chuyền sản xuất theo <strong className="text-white">Hướng A</strong>: giữ trọn nét bầu bĩnh đáng yêu của <strong className="text-white">Aniimo</strong> (thân bông trắng, tai chóp xanh tím, đuôi cuộn xanh trời) trên trục đứng 2 chân gọn gàng, tối ưu cho góc nhìn từ trên xuống 65° giống Duckov.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => onChangeSection('turnarounds')}
                    className="min-h-[46px] px-5 rounded-xl bg-sky-400 hover:bg-sky-300 text-[#0D1115] font-bold text-sm transition whitespace-nowrap"
                  >
                    Xem {TURNAROUND_BOARDS.length} Bảng Chi Tiết 5 Góc
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeSection('worlds')}
                    className="min-h-[46px] px-5 rounded-xl bg-[#1C232B] hover:bg-[#252F3A] border border-[#303C49] text-[#F4F7FA] font-semibold text-sm transition whitespace-nowrap"
                  >
                    Xem 3 Bối Cảnh Top-Down
                  </button>
                </div>
              </div>

              {/* Side-by-side Reference Aniimo -> Direction A Master Lineup */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
                <div className="rounded-2xl overflow-hidden border border-[#2B3540] bg-[#161C22] flex flex-col">
                  <div className="px-4 py-2.5 border-b border-[#242D36] text-xs font-semibold text-[#A4B1BD]">
                    01. Ảnh Tham Chiếu Gốc (Aniimo)
                  </div>
                  <div className="flex-1 bg-[#0E1216] min-h-[210px]">
                    <img
                      src={ANIMO_REFERENCE_URL}
                      alt="Ảnh tham chiếu hải cẩu trắng Aniimo"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-3.5 text-xs text-[#B6C3CE] leading-relaxed">
                    Thân tròn trắng bông · Tai tròn chóp xanh tím · Đuôi cuộn phồng chóp xanh trời · Chân ngắn dễ thương.
                  </div>
                </div>

                <div className="rounded-2xl overflow-hidden border border-sky-500/60 bg-[#161C22] flex flex-col">
                  <div className="px-4 py-2.5 border-b border-[#242D36] text-xs font-semibold text-sky-400">
                    02. Bảng Chốt Hướng A Chính Thức
                  </div>
                  <div className="flex-1 bg-[#0E1216] min-h-[210px]">
                    <img
                      src={MASTER_DIRECTION_A_BOARD.imageUrl}
                      alt="Dàn nhân vật chuẩn Hướng A Aniimo Duckov"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-3.5 text-xs text-[#D3DDE6] leading-relaxed">
                    Khóa tỷ lệ 2 chân ngắn đồng bộ · Viền tối mảnh · 2–3 tông cel-shading lì · Phân biệt phe trong 0.2 giây.
                  </div>
                </div>
              </div>
            </section>

            {/* Official Direction A Master Board with Full QA Controls */}
            <section className="space-y-4 pt-2 border-t border-[#202932]">
              <div>
                <h2 className="font-display text-3xl font-bold text-[#F4F7FA]">
                  Bảng Lineup Tổng Thể — Hướng A
                </h2>
                <p className="text-sm text-[#99A7B4] mt-1">
                  Dùng làm chuẩn so sánh tỷ lệ và màu sắc chung cho mọi nhân vật, trợ thủ Gacha và quái Mafia bổ sung về sau.
                </p>
              </div>
              {renderBoardCard(MASTER_DIRECTION_A_BOARD)}
            </section>

            {/* 3 Locked Direction A Technical Specs + 3 Top-Down Translation Rules */}
            <section className="space-y-5 pt-2 border-t border-[#202932]">
              <div>
                <h2 className="font-display text-3xl font-bold text-[#F4F7FA]">
                  Quy Chuẩn Kỹ Thuật Hướng A & Góc Nhìn Top-Down 65°
                </h2>
                <p className="text-sm text-[#99A7B4] mt-1">
                  Camera game gốc Duckov nhìn chéo gắt từ trên xuống — mọi chi tiết Hướng A đều được tối ưu cho đỉnh đầu, lưng và đuôi.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {DIRECTION_A_SPECS.map((spec, i) => (
                  <div
                    key={i}
                    className="p-5 rounded-2xl bg-[#161C22] border border-sky-500/30 space-y-2"
                  >
                    <p className="font-mono-num text-xs font-bold text-sky-400">
                      {spec.label}
                    </p>
                    <h3 className="text-base font-bold text-[#F4F7FA]">{spec.value}</h3>
                    <p className="text-sm text-[#B8C5D0] leading-relaxed">{spec.note}</p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {ANIMO_TRANSLATION_RULES.map((rule, i) => (
                  <div
                    key={i}
                    className="p-5 rounded-2xl bg-[#161C22] border border-[#26303A] space-y-2.5"
                  >
                    <p className="font-mono-num text-xs font-bold text-amber-400">
                      0{i + 1}. Chuyển ngữ Top-Down
                    </p>
                    <h3 className="text-base font-bold text-[#F4F7FA]">{rule.trait}</h3>
                    <p className="text-sm text-[#B8C5D0] leading-relaxed">{rule.topDownFix}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Full Preview Strip of All Official Direction A Boards */}
            <section className="space-y-5 pt-2 border-t border-[#202932]">
              <div>
                <h2 className="font-display text-3xl font-bold text-[#F4F7FA]">
                  Trọn Bộ {totalBoardCount} Bảng Art Hướng A Đã Hoàn Thiện
                </h2>
                <p className="text-sm text-[#99A7B4] mt-1">
                  Bao gồm 1 Lineup Tổng · {TURNAROUND_BOARDS.length} Bảng 5 Góc Nhân Vật · {WEAPON_BOARDS.length} Bộ Kho Súng Duckov · {ENV_ASSET_BOARDS.length} Bộ Asset Môi Trường · {WORLD_BOARDS.length} Bối Cảnh Top-Down.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  MASTER_DIRECTION_A_BOARD,
                  ...TURNAROUND_BOARDS,
                  ...WEAPON_BOARDS,
                  ...ENV_ASSET_BOARDS,
                  ...WORLD_BOARDS,
                ].map((b) => {
                  const isWhiteThumb =
                    b.aspect === '1:1' || b.category === 'env_kit' || b.category === 'weapon';
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => setLightboxBoard(b)}
                      className="text-left group rounded-2xl overflow-hidden border border-[#28323C] hover:border-sky-400/70 bg-[#161C22] transition flex flex-col"
                    >
                      <div
                        className={`aspect-video w-full overflow-hidden flex items-center justify-center ${
                          isWhiteThumb ? 'bg-white' : 'bg-[#0E1216]'
                        }`}
                      >
                        <img
                          src={b.imageUrl}
                          alt={b.title}
                          referrerPolicy="no-referrer"
                          className={`w-full h-full group-hover:scale-[1.02] transition-transform duration-200 ${
                            isWhiteThumb ? 'object-contain' : 'object-cover'
                          }`}
                        />
                      </div>
                      <div className="p-4 space-y-1">
                        <p
                          className={`text-[11px] font-semibold ${
                            b.faction === 'enemy'
                              ? 'text-rose-400'
                              : b.envZone === 'mexico' || b.weaponClass === 'shotgun'
                                ? 'text-amber-400'
                                : b.envZone === 'base' || b.weaponClass === 'rifle'
                                  ? 'text-emerald-400'
                                  : 'text-sky-400'
                          }`}
                        >
                          {b.code}
                        </p>
                        <h3 className="font-display text-lg font-bold text-white truncate">
                          {b.title}
                        </h3>
                        <p className="text-xs text-[#9AA8B5] line-clamp-2">{b.subtitle}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* Palette, Prompts & Retention Pillars */}
            <section className="space-y-5 pt-4 border-t border-[#202932]">
              <div>
                <h2 className="font-display text-3xl font-bold text-[#F4F7FA]">
                  Hệ Thống Màu Sắc & Quy Chuẩn Sản Xuất Hướng A
                </h2>
                <p className="text-sm text-[#99A7B4] mt-1">
                  Quy tắc 60-30-10 cho góc nhìn Top-Down: Nền trung tính ấm (60%) · Công trình & vật cản (30%) · Nhân vật & đạn/vàng (10%).
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {COLOR_PALETTE_SPEC.map((swatch) => (
                  <div
                    key={swatch.hex}
                    className="p-4 rounded-xl bg-[#161C22] border border-[#26303A] flex items-start gap-3.5"
                  >
                    <div
                      style={{ backgroundColor: swatch.hex }}
                      className="w-12 h-12 rounded-xl border border-black/30 shrink-0 shadow-inner"
                    />
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#F4F7FA]">{swatch.role}</p>
                      <p className="font-mono-num text-xs text-sky-400 mt-0.5">{swatch.hex}</p>
                      <p className="text-xs text-[#A9B6C2] mt-1 leading-relaxed">{swatch.usage}</p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-[#161C22] border border-[#26303A] space-y-2">
                  <h3 className="text-sm font-bold text-emerald-400">
                    Prompt Nền Tảng Hướng A (Dùng Chung Cho Mọi Asset Sau Này)
                  </h3>
                  <p className="font-mono-num text-xs text-[#C7D3DD] leading-relaxed">
                    {CORE_STYLE_PROMPT}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#161C22] border border-[#26303A] space-y-2">
                  <h3 className="text-sm font-bold text-red-400">
                    Danh Sách Từ Khóa Cấm (Chống Mùi "Nhựa AI")
                  </h3>
                  <p className="font-mono-num text-xs text-[#B3BFC9] leading-relaxed">
                    {FORBIDDEN_PROMPT_TERMS.join(' · ')}
                  </p>
                </div>
              </div>
            </section>

            <section className="space-y-5 pt-4 border-t border-[#202932]">
              <div>
                <h2 className="font-display text-3xl font-bold text-[#F4F7FA]">
                  Cách Art Hỗ Trợ Giữ Chân Người Chơi & Điểm Nạp / Quảng Cáo
                </h2>
                <p className="text-sm text-[#99A7B4] mt-1">
                  Tối ưu trực quan cho vòng lặp Vượt ải → Cường hóa (Kim Loại/Nhựa) → Gacha (Kim Cương) → Rương AFK.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {RETENTION_PILLARS.map((item) => (
                  <div
                    key={item.number}
                    className="p-5 rounded-2xl bg-[#161C22] border border-[#26303A] space-y-2.5"
                  >
                    <p className="font-mono-num text-xs font-bold text-amber-400">
                      {item.number}. Trụ cột thiết kế
                    </p>
                    <h3 className="text-base font-bold text-[#F4F7FA]">{item.title}</h3>
                    <p className="text-sm text-[#B8C5D0] leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {/* === TAB 3: TOP-DOWN DUCKOV WORLDS (DIRECTION A) === */}
        {activeSection === 'worlds' && (
          <section className="space-y-6">
            <div>
              <p className="text-xs font-medium text-amber-400">
                Góc Máy Chuẩn Duckov (Top-Down ~65°) · Áp Dụng Nhân Vật Hướng A
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#F4F7FA] mt-1">
                3 Bối Cảnh & Mockup In-Game Nhìn Từ Trên Xuống
              </h1>
              <p className="text-sm text-[#A4B1BD] mt-1 max-w-2xl">
                Kiểm chứng khả năng đọc hình thực tế của Hải Cẩu Trắng & Mèo Blak (Hướng A) trên từng khu vực cốt lõi: Trại Giam → Căn Cứ 5 Công Trình → Màn 1 Sa Mạc Mexico.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
              <div className="space-y-6">
                {renderBoardCard(WORLD_BOARDS[0])}
                {renderBoardCard(WORLD_BOARDS[1])}
              </div>
              <div>{renderBoardCard(WORLD_BOARDS[2])}</div>
            </div>
          </section>
        )}
      </main>

      {/* Lightbox Modal */}
      {lightboxBoard && (
        <div
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxBoard(null)}
        >
          <div
            className="max-w-5xl w-full bg-[#14191F] border border-[#2C3743] rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-[#252E37] flex items-center justify-between gap-4">
              <div className="min-w-0">
                <p className="text-xs text-sky-400 font-medium">{lightboxBoard.code}</p>
                <h3 className="font-display text-xl font-bold text-white truncate">
                  {lightboxBoard.title}
                </h3>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleDownloadBoardPng(lightboxBoard)}
                  className="min-h-[38px] px-3.5 rounded-lg bg-sky-400 text-[#0D1115] font-bold text-xs flex items-center gap-1.5"
                >
                  <Download className="w-4 h-4" />
                  <span>Tải PNG ({lightboxBoard.targetSize.split(' ')[0]})</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxBoard(null)}
                  className="min-w-[38px] min-h-[38px] rounded-lg bg-[#232C35] text-white flex items-center justify-center"
                  aria-label="Đóng"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div
              className={`p-4 flex items-center justify-center max-h-[80dvh] overflow-auto ${
                lightboxBoard.aspect === '1:1' ||
                lightboxBoard.category === 'env_kit' ||
                lightboxBoard.category === 'weapon'
                  ? 'bg-white'
                  : 'bg-[#0C1014]'
              }`}
            >
              <img
                src={lightboxBoard.imageUrl}
                alt={lightboxBoard.title}
                referrerPolicy="no-referrer"
                className="max-h-[74dvh] w-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
