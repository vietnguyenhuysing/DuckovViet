import React, { useState } from 'react';
import {
  Check,
  Download,
  Eye,
  FileText,
  Gamepad2,
  Maximize2,
  Smartphone,
  X,
} from 'lucide-react';
import {
  buildArtBibleMarkdown,
  COLOR_PALETTE_SPEC,
  ConceptBoard,
  ConceptDirectionId,
  CORE_STYLE_PROMPT,
  DIRECTION_BOARDS,
  FORBIDDEN_PROMPT_TERMS,
  RETENTION_PILLARS,
  WORLD_BOARDS,
} from '../art/artData';

export type ArtSection = 'overview' | 'directions' | 'worlds';
type QaMode = 'normal' | 'scale140' | 'silhouette';

interface ArtBibleViewProps {
  activeSection: ArtSection;
  selectedDirection: ConceptDirectionId;
  onChangeSection: (s: ArtSection) => void;
  onSelectDirection: (d: ConceptDirectionId) => void;
  onOpenTestbed: () => void;
}

export const ArtBibleView: React.FC<ArtBibleViewProps> = ({
  activeSection,
  selectedDirection,
  onChangeSection,
  onSelectDirection,
  onOpenTestbed,
}) => {
  const [qaModes, setQaModes] = useState<Record<string, QaMode>>({});
  const [lightboxBoard, setLightboxBoard] = useState<ConceptBoard | null>(null);
  const [expandedPromptId, setExpandedPromptId] = useState<string | null>(null);

  const getQaMode = (id: string): QaMode => qaModes[id] || 'normal';
  const setQaMode = (id: string, mode: QaMode) =>
    setQaModes((prev) => ({ ...prev, [id]: mode }));

  const handleDownloadReport = () => {
    const md = buildArtBibleMarkdown(selectedDirection);
    const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'BAO_CAO_ART_HAI_CAU_DUCKOV.md';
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
    const targetW = board.aspect === '9:16' ? 1080 : 2048;
    const targetH = board.aspect === '9:16' ? 1920 : 1152;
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

  const renderBoardCard = (board: ConceptBoard, isDirection: boolean) => {
    const mode = getQaMode(board.id);
    const isChosen = isDirection && board.directionId === selectedDirection;
    const isPromptOpen = expandedPromptId === board.id;

    return (
      <article
        key={board.id}
        className={`rounded-2xl overflow-hidden border transition-colors bg-[#1B2126] flex flex-col ${
          isChosen ? 'border-sky-400 ring-1 ring-sky-400/40' : 'border-[#2D363F]'
        }`}
      >
        {/* Interactive QA Toolbar */}
        <div className="px-4 py-3 border-b border-[#29323B] flex flex-wrap items-center justify-between gap-2 bg-[#161B20]">
          <div className="min-w-0">
            <p className="text-xs font-medium text-sky-400">{board.code}</p>
            <h3 className="font-display text-xl font-bold text-[#F4F7FA] truncate">
              {board.title}
            </h3>
          </div>

          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#0F1317] border border-[#262F38]">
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
                      ? 'bg-sky-500 text-[#0E1318] font-bold'
                      : 'text-[#9BA8B4] hover:text-white'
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
            mode === 'silhouette' ? 'bg-[#D3D8DC]' : 'bg-[#111519]'
          } ${board.aspect === '9:16' ? 'min-h-[380px] sm:min-h-[460px]' : 'aspect-video'}`}
        >
          {mode === 'scale140' ? (
            <div className="p-5 flex flex-col items-center justify-center gap-3 w-full">
              <div className="w-[320px] max-w-full rounded-2xl border-2 border-[#3A4652] bg-[#1E252C] p-3 shadow-xl">
                <p className="text-[11px] text-[#9BA8B4] text-center mb-2 font-mono-num">
                  Mô phỏng cỡ nhân vật ~140px trên màn điện thoại
                </p>
                <div className="flex items-center justify-center bg-[#2A3138] rounded-xl p-2 overflow-hidden">
                  <img
                    src={board.imageUrl}
                    alt={`${board.title} cỡ 140px`}
                    referrerPolicy="no-referrer"
                    className={
                      board.aspect === '9:16'
                        ? 'h-[310px] w-auto object-contain rounded'
                        : 'h-[155px] w-auto object-contain rounded'
                    }
                  />
                </div>
              </div>
              <p className="text-xs text-[#9BA8B4] text-center max-w-md">
                Kiểm tra đọc hình trong 1 giây: vẫn phân biệt ngay Hải cẩu trắng, Mèo Blak vàng-đen và băng Mafia đỏ-tím.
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
                board.aspect === '9:16'
                  ? 'max-h-[460px] w-auto object-contain mx-auto'
                  : 'w-full h-full object-cover'
              }
            />
          )}

          {/* Subtle Lightbox Expand Button */}
          <button
            type="button"
            onClick={() => setLightboxBoard(board)}
            className="absolute bottom-3 right-3 min-w-[38px] min-h-[38px] rounded-lg bg-[#0F1317]/80 hover:bg-[#0F1317] border border-white/15 text-white flex items-center justify-center"
            aria-label="Phóng to ảnh"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
        </div>

        {/* Art Director Critique & Honest QA */}
        <div className="p-5 flex-1 flex flex-col justify-between gap-4">
          <div className="space-y-3.5">
            <p className="text-sm text-[#D5DEE6] leading-relaxed">{board.summary}</p>

            {board.rigNote && (
              <p className="text-xs text-sky-300/90 font-medium">
                Ghi chú Rig 3D: {board.rigNote}
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-[#29323B] text-xs">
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
              <div className="p-3 rounded-xl bg-[#111519] border border-[#2A333C] text-xs font-mono-num text-[#A8B6C2] leading-relaxed">
                {board.promptUsed}
              </div>
            )}
          </div>

          <div className="pt-3 border-t border-[#29323B] flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setExpandedPromptId(isPromptOpen ? null : board.id)}
                className="min-h-[38px] px-3 rounded-lg bg-[#232B33] hover:bg-[#2C3640] text-xs font-medium text-[#D5DEE6]"
              >
                {isPromptOpen ? 'Ẩn Prompt' : 'Xem Prompt Gốc'}
              </button>
              <button
                type="button"
                onClick={() => handleDownloadBoardPng(board)}
                className="min-h-[38px] px-3 rounded-lg bg-[#232B33] hover:bg-[#2C3640] text-xs font-medium text-[#D5DEE6] flex items-center gap-1.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Tải PNG ({board.targetSize.split(' ')[0]})</span>
              </button>
            </div>

            {isDirection && board.directionId && (
              <button
                type="button"
                onClick={() => onSelectDirection(board.directionId!)}
                className={`min-h-[40px] px-4 rounded-lg text-xs font-bold flex items-center gap-1.5 transition whitespace-nowrap ${
                  isChosen
                    ? 'bg-sky-500 text-[#0E1318]'
                    : 'bg-[#26313B] hover:bg-sky-500/20 text-sky-300 border border-sky-500/40'
                }`}
              >
                {isChosen && <Check className="w-4 h-4 stroke-[3]" />}
                <span>{isChosen ? 'Đã Chọn Hướng Này' : 'Chọn Hướng Này'}</span>
              </button>
            )}
          </div>
        </div>
      </article>
    );
  };

  return (
    <div className="min-h-[100dvh] bg-[#101418] text-[#F4F7FA] pb-16">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 h-15 bg-[#101418]/95 backdrop-blur-md border-b border-[#252E37]">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => onChangeSection('overview')}
            className="font-display text-2xl font-extrabold tracking-wide text-[#F4F7FA] whitespace-nowrap shrink-0"
          >
            SEALOV STUDIO
          </button>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium">
            {(
              [
                { id: 'overview', label: 'Định Hướng Art' },
                { id: 'directions', label: '3 Hướng Nhân Vật' },
                { id: 'worlds', label: 'Bối Cảnh & Màn 1' },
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
                      : 'text-[#9EABB7] border-transparent hover:text-white'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={onOpenTestbed}
              className="py-1 text-amber-400 hover:text-amber-300 border-b-2 border-transparent transition-colors whitespace-nowrap shrink-0 font-semibold"
            >
              Test Gameplay
            </button>
          </nav>

          <button
            type="button"
            onClick={onOpenTestbed}
            className="min-h-[40px] px-4 py-2 rounded-lg bg-amber-400 hover:bg-amber-300 text-[#111519] font-bold text-xs sm:text-sm flex items-center gap-2 transition whitespace-nowrap shrink-0"
          >
            <Gamepad2 className="w-4 h-4 shrink-0" />
            <span>Mở Web Test Gameplay</span>
          </button>
        </div>
      </header>

      {/* Mobile Compact Section Tabs */}
      <div className="md:hidden sticky top-15 z-20 bg-[#14191F]/95 backdrop-blur-md border-b border-[#252E37] px-3 py-2 flex items-center gap-1.5 overflow-x-auto">
        {(
          [
            { id: 'overview', label: 'Định Hướng' },
            { id: 'directions', label: '3 Hướng Nhân Vật' },
            { id: 'worlds', label: 'Bối Cảnh & Màn 1' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChangeSection(tab.id)}
            className={`min-h-[38px] px-3.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 ${
              activeSection === tab.id
                ? 'bg-sky-500 text-[#0E1318]'
                : 'bg-[#1D242C] text-[#A4B1BD]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-7 sm:pt-10 space-y-12">
        {/* === HERO OVERVIEW SECTION === */}
        {activeSection === 'overview' && (
          <>
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
              <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
                <p className="text-xs font-medium text-sky-400">
                  Hồ Sơ Art Direction · 3D Low-Poly Cel-Shaded · Hải Cẩu Trắng & Mèo Đen Blak
                </p>
                <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-[1.04] text-[#F4F7FA] text-balance">
                  Concept Art & Bản Test Gameplay Thực Tế
                </h1>
                <p className="text-base text-[#C2CED8] leading-relaxed">
                  Thiết kế trọn bộ định hướng hình ảnh theo tinh thần <strong className="text-white">Duckov × Supercent/Habby</strong>: khối trơn dễ đọc ở 140px, màu sắc tương phản mạnh giữa Hải cẩu trắng (phe mình xanh-vàng) và băng đảng Mafia đỏ-tím, kèm trang web test riêng đầy đủ mạch Trại Giam → Căn Cứ 5 công trình → Sa mạc Mexico.
                </p>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => onChangeSection('directions')}
                    className="min-h-[46px] px-5 rounded-xl bg-sky-500 hover:bg-sky-400 text-[#0E1318] font-bold text-sm transition whitespace-nowrap"
                  >
                    So Sánh 3 Hướng Nhân Vật
                  </button>
                  <button
                    type="button"
                    onClick={handleDownloadReport}
                    className="min-h-[46px] px-4 rounded-xl bg-[#1D242C] hover:bg-[#27313C] border border-[#323E4B] text-[#E8EFF5] font-medium text-sm flex items-center gap-2 transition whitespace-nowrap"
                  >
                    <FileText className="w-4 h-4 text-sky-400" />
                    <span>Tải Báo Cáo Art (.md)</span>
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-[#2D3741] bg-[#181E24] relative min-h-[280px]">
                <img
                  src={DIRECTION_BOARDS[0].imageUrl}
                  alt="Concept Hải Cẩu Trắng và Mèo Đen Blak hướng A"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-x-0 bottom-0 p-4 bg-gradient-to-t from-[#0D1115]/95 via-[#0D1115]/60 to-transparent flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs text-sky-400 font-semibold">Đề xuất nổi bật · Hướng A</p>
                    <p className="text-sm font-semibold text-white">
                      Hải Cẩu Trắng + Mèo Đen Blak đối đầu Mafia Chồn, Cáo, Sói
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setLightboxBoard(DIRECTION_BOARDS[0])}
                    className="min-h-[36px] px-3 rounded-lg bg-white/15 hover:bg-white/25 text-xs font-semibold text-white whitespace-nowrap"
                  >
                    Soi chi tiết
                  </button>
                </div>
              </div>
            </section>

            {/* 3 Strategic Retention & Monetization Pillars */}
            <section className="space-y-5 pt-2 border-t border-[#222B33]">
              <div className="max-w-2xl">
                <h2 className="font-display text-3xl font-bold text-[#F4F7FA]">
                  Trả Lời Bài Toán Giữ Chân & Thiết Kế Art Thu Hút
                </h2>
                <p className="text-sm text-[#9AA8B5] mt-1">
                  Mọi quyết định tạo hình và màu sắc đều gắn trực tiếp vào 3 mục tiêu: vượt ải, nâng cấp và điểm nạp/quảng cáo tự nhiên.
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {RETENTION_PILLARS.map((item) => (
                  <div
                    key={item.number}
                    className="p-5 rounded-2xl bg-[#171C22] border border-[#28313A] space-y-2.5"
                  >
                    <p className="font-mono-num text-xs font-bold text-amber-400">
                      {item.number}. Chiến lược cốt lõi
                    </p>
                    <h3 className="text-base font-bold text-[#F4F7FA]">{item.title}</h3>
                    <p className="text-sm text-[#B8C5D0] leading-relaxed">{item.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Color System & Anti-AI-Slop Spec */}
            <section className="space-y-5 pt-2 border-t border-[#222B33]">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
                <div>
                  <h2 className="font-display text-3xl font-bold text-[#F4F7FA]">
                    Hệ Thống Màu Sắc & Quy Chuẩn 3D Low-Poly
                  </h2>
                  <p className="text-sm text-[#9AA8B5] mt-1">
                    Quy tắc phân phe trong 0.2 giây: Phe mình Xanh Dương – Trắng – Vàng · Mafia Đỏ – Tím.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {COLOR_PALETTE_SPEC.map((swatch) => (
                  <div
                    key={swatch.hex}
                    className="p-4 rounded-xl bg-[#171C22] border border-[#28313A] flex items-start gap-3.5"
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
                <div className="p-4 rounded-xl bg-[#171C22] border border-[#28313A] space-y-2">
                  <h3 className="text-sm font-bold text-emerald-400">
                    Công thức Prompt chuẩn cùng một nét tay
                  </h3>
                  <p className="font-mono-num text-xs text-[#C7D3DD] leading-relaxed">
                    {CORE_STYLE_PROMPT}
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#171C22] border border-[#28313A] space-y-2">
                  <h3 className="text-sm font-bold text-red-400">
                    Từ khóa cấm (Chống cảm giác "nhựa AI")
                  </h3>
                  <p className="font-mono-num text-xs text-[#B3BFC9] leading-relaxed">
                    {FORBIDDEN_PROMPT_TERMS.join(' · ')}
                  </p>
                </div>
              </div>
            </section>

            {/* Quick Teaser to Directions & Worlds */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2 border-t border-[#222B33]">
              <button
                type="button"
                onClick={() => onChangeSection('directions')}
                className="text-left p-6 rounded-2xl bg-[#171C22] hover:bg-[#1C232A] border border-[#2A343E] transition space-y-2"
              >
                <p className="text-xs font-semibold text-sky-400">01 · Character Lineup</p>
                <h3 className="font-display text-2xl font-bold text-white">
                  Xem 3 Hướng Tạo Hình (A · B · C) + Test 140px & Bóng Đen
                </h3>
                <p className="text-sm text-[#9FAEB9]">
                  Đặt 3 hướng Hải Cẩu Trắng, Mèo Blak và Mafia Chồn/Cáo/Sói cạnh nhau để chủ dự án chốt 1 hướng.
                </p>
              </button>

              <button
                type="button"
                onClick={() => onChangeSection('worlds')}
                className="text-left p-6 rounded-2xl bg-[#171C22] hover:bg-[#1C232A] border border-[#2A343E] transition space-y-2"
              >
                <p className="text-xs font-semibold text-amber-400">02 · World & Stage Mockups</p>
                <h3 className="font-display text-2xl font-bold text-white">
                  Xem Bối Cảnh Trại Giam, Căn Cứ 5 Công Trình & Màn 1 Mexico
                </h3>
                <p className="text-sm text-[#9FAEB9]">
                  Trọn bộ key art mở đầu vượt ngục, bản đồ Căn Cứ và mockup màn dọc 9:16 sa mạc Mexico.
                </p>
              </button>
            </section>
          </>
        )}

        {/* === 3 CHARACTER DIRECTIONS SECTION === */}
        {activeSection === 'directions' && (
          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-sky-400">
                  Bước 1 · Chọn 1 trong 3 hướng dáng nhân vật để dựng 3D
                </p>
                <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#F4F7FA] mt-1">
                  3 Phương Án Tạo Hình: Hải Cẩu Trắng & Mèo Blak
                </h1>
                <p className="text-sm text-[#A4B1BD] mt-1 max-w-2xl">
                  Bấm nút <strong className="text-white">140px</strong> hoặc <strong className="text-white">Bóng đen</strong> trên từng ảnh để tự kiểm khả năng nhận diện trong 1 giây trước khi chốt hướng.
                </p>
              </div>
              <button
                type="button"
                onClick={handleDownloadReport}
                className="min-h-[42px] px-4 rounded-xl bg-[#1D242C] hover:bg-[#27313C] border border-[#323E4B] text-xs font-semibold text-[#F4F7FA] flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <Download className="w-4 h-4 text-sky-400" />
                <span>Xuất Báo Cáo Chọn Hướng (.md)</span>
              </button>
            </div>

            <div className="grid grid-cols-1 gap-7">
              {DIRECTION_BOARDS.map((board) => renderBoardCard(board, true))}
            </div>
          </section>
        )}

        {/* === WORLD & IN-GAME MOCKUPS SECTION === */}
        {activeSection === 'worlds' && (
          <section className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-amber-400">
                  Mạch Trải Nghiệm Chính · Mở Đầu → Căn Cứ → Màn 1 Mexico
                </p>
                <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-[#F4F7FA] mt-1">
                  Bối Cảnh Cốt Truyện, Căn Cứ & In-Game 9:16
                </h1>
                <p className="text-sm text-[#A4B1BD] mt-1 max-w-2xl">
                  Toàn bộ đều áp dụng chung 1 ngôn ngữ khối low-poly cel-shaded và bảng màu tách nền để nhân vật nổi bật khi chiến đấu đông quái.
                </p>
              </div>
              <button
                type="button"
                onClick={onOpenTestbed}
                className="min-h-[44px] px-5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#111519] font-bold text-xs flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <Gamepad2 className="w-4 h-4" />
                <span>Chơi Thử Mạch Game Này Ngay</span>
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
              <div className="space-y-6">
                {renderBoardCard(WORLD_BOARDS[0], false)}
                {renderBoardCard(WORLD_BOARDS[1], false)}
              </div>
              <div>{renderBoardCard(WORLD_BOARDS[2], false)}</div>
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
            className="max-w-5xl w-full bg-[#151A20] border border-[#2F3A45] rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-3.5 border-b border-[#28313B] flex items-center justify-between gap-4">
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
                  className="min-h-[38px] px-3.5 rounded-lg bg-sky-500 text-[#0E1318] font-bold text-xs flex items-center gap-1.5"
                >
                  <Download className="w-4 h-4" />
                  <span>Tải PNG</span>
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxBoard(null)}
                  className="min-w-[38px] min-h-[38px] rounded-lg bg-[#242D36] text-white flex items-center justify-center"
                  aria-label="Đóng"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>
            <div className="bg-[#0D1115] p-4 flex items-center justify-center max-h-[80dvh] overflow-auto">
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
