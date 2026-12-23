import React, { useRef, useState } from 'react';
import { Bomb, Crosshair, HeartPulse, PackageOpen, RotateCw, Wind } from 'lucide-react';

interface StickVector {
  x: number;
  y: number;
  active: boolean;
}

interface MobileControlsProps {
  visible: boolean;
  onMoveChange: (v: StickVector) => void;
  onAimChange: (v: StickVector & { firing: boolean }) => void;
  onRoll: () => void;
  onReload: () => void;
  onHeal: () => void;
  onGrenade: () => void;
  onInteract: () => void;
  canInteract: boolean;
  interactLabel: string;
  medCount: number;
  grenadeCount: number;
  isReloading: boolean;
  isHealing: boolean;
  staminaRatio: number;
}

export const MobileControls: React.FC<MobileControlsProps> = ({
  visible,
  onMoveChange,
  onAimChange,
  onRoll,
  onReload,
  onHeal,
  onGrenade,
  onInteract,
  canInteract,
  interactLabel,
  medCount,
  grenadeCount,
  isReloading,
  isHealing,
  staminaRatio,
}) => {
  const [moveKnob, setMoveKnob] = useState({ x: 0, y: 0, active: false });
  const [aimKnob, setAimKnob] = useState({ x: 0, y: 0, active: false, firing: false });
  const movePointerId = useRef<number | null>(null);
  const aimPointerId = useRef<number | null>(null);
  const moveOrigin = useRef({ x: 0, y: 0 });
  const aimOrigin = useRef({ x: 0, y: 0 });

  if (!visible) return null;

  const MAX_RADIUS = 44;

  const handleMoveDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (movePointerId.current !== null) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    movePointerId.current = e.pointerId;
    const rect = e.currentTarget.getBoundingClientRect();
    moveOrigin.current = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    updateMove(e.clientX, e.clientY);
  };

  const updateMove = (clientX: number, clientY: number) => {
    const dx = clientX - moveOrigin.current.x;
    const dy = clientY - moveOrigin.current.y;
    const dist = Math.hypot(dx, dy);
    const clamped = Math.min(dist, MAX_RADIUS);
    const ang = Math.atan2(dy, dx);
    const kx = dist > 2 ? Math.cos(ang) * clamped : 0;
    const ky = dist > 2 ? Math.sin(ang) * clamped : 0;
    setMoveKnob({ x: kx, y: ky, active: true });
    onMoveChange({ x: kx / MAX_RADIUS, y: ky / MAX_RADIUS, active: true });
  };

  const handleMoveUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerId !== movePointerId.current) return;
    movePointerId.current = null;
    setMoveKnob({ x: 0, y: 0, active: false });
    onMoveChange({ x: 0, y: 0, active: false });
  };

  const handleAimDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (aimPointerId.current !== null) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    aimPointerId.current = e.pointerId;
    const rect = e.currentTarget.getBoundingClientRect();
    aimOrigin.current = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    updateAim(e.clientX, e.clientY);
  };

  const updateAim = (clientX: number, clientY: number) => {
    const dx = clientX - aimOrigin.current.x;
    const dy = clientY - aimOrigin.current.y;
    const dist = Math.hypot(dx, dy);
    const clamped = Math.min(dist, MAX_RADIUS);
    const ang = Math.atan2(dy, dx);
    const kx = dist > 2 ? Math.cos(ang) * clamped : 0;
    const ky = dist > 2 ? Math.sin(ang) * clamped : 0;
    const firing = dist >= MAX_RADIUS * 0.42;
    setAimKnob({ x: kx, y: ky, active: true, firing });
    onAimChange({ x: kx / MAX_RADIUS, y: ky / MAX_RADIUS, active: true, firing });
  };

  const handleAimUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerId !== aimPointerId.current) return;
    aimPointerId.current = null;
    setAimKnob({ x: 0, y: 0, active: false, firing: false });
    onAimChange({ x: 0, y: 0, active: false, firing: false });
  };

  return (
    <div className="pointer-events-none fixed inset-0 z-20 select-none touch-none">
      {/* Contextual Loot / Interact CTA centered above bottom thumb line */}
      {canInteract && (
        <div className="pointer-events-auto absolute bottom-32 left-1/2 -translate-x-1/2">
          <button
            type="button"
            onPointerDown={(e) => {
              e.stopPropagation();
              onInteract();
            }}
            className="flex items-center gap-2 min-h-[48px] px-5 py-2.5 rounded-xl bg-amber-500 text-[#141815] font-bold text-sm shadow-lg shadow-black/40 border border-amber-300 active:scale-95 transition-transform whitespace-nowrap"
          >
            <PackageOpen className="w-5 h-5 shrink-0" />
            <span>Mở {interactLabel}</span>
          </button>
        </div>
      )}

      {/* Bottom-Left Movement Virtual Joystick */}
      <div
        onPointerDown={handleMoveDown}
        onPointerMove={(e) => {
          if (e.pointerId === movePointerId.current) updateMove(e.clientX, e.clientY);
        }}
        onPointerUp={handleMoveUp}
        onPointerCancel={handleMoveUp}
        className="pointer-events-auto absolute bottom-6 left-5 sm:bottom-8 sm:left-8 w-32 h-32 rounded-full bg-[#141815]/55 border-2 border-[#F3EFE6]/25 flex items-center justify-center backdrop-blur-[2px] touch-none"
        aria-label="Cần điều khiển di chuyển"
      >
        <div className="w-10 h-10 rounded-full border border-[#F3EFE6]/15" />
        <div
          style={{
            transform: `translate3d(${moveKnob.x}px, ${moveKnob.y}px, 0)`,
          }}
          className={`absolute w-14 h-14 rounded-full border-2 transition-colors ${
            moveKnob.active
              ? 'bg-amber-400/85 border-amber-200'
              : 'bg-[#F3EFE6]/35 border-[#F3EFE6]/60'
          }`}
        />
      </div>

      {/* Left-Side Quick Tactical Utility Buttons (Heal + Grenade) */}
      <div className="pointer-events-auto absolute bottom-40 left-6 sm:bottom-44 sm:left-9 flex items-center gap-2.5">
        <button
          type="button"
          onPointerDown={(e) => {
            e.stopPropagation();
            onHeal();
          }}
          disabled={medCount <= 0 || isHealing}
          className="relative min-w-[48px] min-h-[48px] rounded-xl bg-[#1A211C]/85 border border-[#3E4C41] text-emerald-400 flex flex-col items-center justify-center active:scale-95 disabled:opacity-40 shadow-md"
          aria-label="Hồi máu"
        >
          <HeartPulse className="w-5 h-5" />
          <span className="font-mono-num text-[11px] font-bold leading-none mt-0.5">{medCount}</span>
        </button>

        <button
          type="button"
          onPointerDown={(e) => {
            e.stopPropagation();
            onGrenade();
          }}
          disabled={grenadeCount <= 0}
          className="relative min-w-[48px] min-h-[48px] rounded-xl bg-[#1A211C]/85 border border-[#3E4C41] text-amber-400 flex flex-col items-center justify-center active:scale-95 disabled:opacity-40 shadow-md"
          aria-label="Ném lựu đạn"
        >
          <Bomb className="w-5 h-5" />
          <span className="font-mono-num text-[11px] font-bold leading-none mt-0.5">{grenadeCount}</span>
        </button>
      </div>

      {/* Right-Side Action Arc: Roll & Reload above Aim Stick */}
      <div className="pointer-events-auto absolute bottom-40 right-6 sm:bottom-44 sm:right-9 flex items-center gap-2.5">
        <button
          type="button"
          onPointerDown={(e) => {
            e.stopPropagation();
            onReload();
          }}
          className={`min-w-[48px] min-h-[48px] rounded-xl border flex flex-col items-center justify-center active:scale-95 shadow-md ${
            isReloading
              ? 'bg-amber-500/25 border-amber-400 text-amber-300'
              : 'bg-[#1A211C]/85 border-[#3E4C41] text-[#F3EFE6]'
          }`}
          aria-label="Nạp đạn"
        >
          <RotateCw className={`w-5 h-5 ${isReloading ? 'animate-spin' : ''}`} />
          <span className="text-[10px] font-semibold leading-none mt-0.5">Nạp</span>
        </button>

        <button
          type="button"
          onPointerDown={(e) => {
            e.stopPropagation();
            onRoll();
          }}
          disabled={staminaRatio < 0.35}
          className="min-w-[48px] min-h-[48px] rounded-xl bg-[#1A211C]/85 border border-[#3E4C41] text-sky-300 flex flex-col items-center justify-center active:scale-95 disabled:opacity-40 shadow-md"
          aria-label="Lăn né đạn"
        >
          <Wind className="w-5 h-5" />
          <span className="text-[10px] font-semibold leading-none mt-0.5">Lăn</span>
        </button>
      </div>

      {/* Bottom-Right Aim & Shoot Virtual Joystick */}
      <div
        onPointerDown={handleAimDown}
        onPointerMove={(e) => {
          if (e.pointerId === aimPointerId.current) updateAim(e.clientX, e.clientY);
        }}
        onPointerUp={handleAimUp}
        onPointerCancel={handleAimUp}
        className={`pointer-events-auto absolute bottom-6 right-5 sm:bottom-8 sm:right-8 w-32 h-32 rounded-full border-2 flex items-center justify-center backdrop-blur-[2px] touch-none transition-colors ${
          aimKnob.firing
            ? 'bg-red-950/55 border-amber-400'
            : 'bg-[#141815]/55 border-[#F3EFE6]/25'
        }`}
        aria-label="Cần ngắm và bắn"
      >
        <Crosshair className="w-6 h-6 text-[#F3EFE6]/25" />
        <div
          style={{
            transform: `translate3d(${aimKnob.x}px, ${aimKnob.y}px, 0)`,
          }}
          className={`absolute w-14 h-14 rounded-full border-2 flex items-center justify-center transition-colors ${
            aimKnob.firing
              ? 'bg-red-500/90 border-amber-200 text-white'
              : aimKnob.active
              ? 'bg-amber-500/80 border-amber-200 text-[#141815]'
              : 'bg-amber-500/45 border-amber-300/70 text-[#F3EFE6]'
          }`}
        >
          <Crosshair className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
};
