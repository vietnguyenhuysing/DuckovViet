import React from 'react';

interface ItemIconProps {
  iconKey: string;
  className?: string;
}

export const ItemIcon: React.FC<ItemIconProps> = ({ iconKey, className = 'w-7 h-7' }) => {
  switch (iconKey) {
    case 'pistol':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          <path d="M6 12h19v5H16l-2 9H9l2-9H6v-5z" fill="#94A3B8" stroke="#111612" strokeWidth="2" strokeLinejoin="round" />
          <path d="M25 13h5v3h-5v-3z" fill="#64748B" stroke="#111612" strokeWidth="1.8" />
          <path d="M15 17h4v3h-4v-3z" stroke="#111612" strokeWidth="1.6" />
        </svg>
      );
    case 'smg':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          <path d="M5 13h21v5H19l-1 9h-4l1-9h-3l-2 6H7l1-6H5v-5z" fill="#64748B" stroke="#111612" strokeWidth="2" strokeLinejoin="round" />
          <path d="M26 14h6v3h-6v-3z" fill="#475569" stroke="#111612" strokeWidth="1.8" />
          <path d="M12 10h7v3h-7v-3z" fill="#CBD5E1" stroke="#111612" strokeWidth="1.6" />
        </svg>
      );
    case 'shotgun':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          <path d="M4 19l6-5h21v4H18l-2 2h-5l-4 4-3-5z" fill="#B45309" stroke="#111612" strokeWidth="2" strokeLinejoin="round" />
          <path d="M14 14h18v3H14v-3z" fill="#64748B" stroke="#111612" strokeWidth="1.8" />
          <path d="M18 17h7v3h-7v-3z" fill="#92400E" stroke="#111612" strokeWidth="1.6" />
        </svg>
      );
    case 'rifle':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          <path d="M3 16l5-2h18v4h-6l2 8h-4l-3-8h-3l-2 5H7l1-5H3v-2z" fill="#B45309" stroke="#111612" strokeWidth="2" strokeLinejoin="round" />
          <path d="M10 14h22v3H10v-3z" fill="#475569" stroke="#111612" strokeWidth="1.8" />
          <path d="M21 18l3 7h-3.5l-2.5-7h3z" fill="#334155" stroke="#111612" strokeWidth="1.6" />
        </svg>
      );
    case 'sniper':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          <path d="M2 18l7-3h24v3H18l-3 5h-4l1-4H6l-4 2v-3z" fill="#65A30D" stroke="#111612" strokeWidth="2" strokeLinejoin="round" />
          <path d="M12 10h11v3H12v-3z" fill="#334155" stroke="#111612" strokeWidth="1.8" />
          <path d="M24 15h10v2H24v-2z" fill="#94A3B8" stroke="#111612" strokeWidth="1.5" />
        </svg>
      );
    case 'armor':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          <path d="M11 7h4l3 3 3-3h4l4 6-3 3v12H10V16l-3-3 4-6z" fill="#5F7153" stroke="#111612" strokeWidth="2" strokeLinejoin="round" />
          <rect x="13" y="15" width="10" height="8" rx="1.5" fill="#3F4D36" stroke="#111612" strokeWidth="1.6" />
        </svg>
      );
    case 'helmet':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          <path d="M7 22c0-7.2 4.9-12 11-12s11 4.8 11 12v3H7v-3z" fill="#6B7F56" stroke="#111612" strokeWidth="2" strokeLinejoin="round" />
          <rect x="11" y="16" width="14" height="5" rx="2" fill="#334155" stroke="#111612" strokeWidth="1.6" />
          <path d="M18 16v5" stroke="#111612" strokeWidth="1.6" />
        </svg>
      );
    case 'backpack':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          <rect x="9" y="10" width="18" height="19" rx="4" fill="#8C6D46" stroke="#111612" strokeWidth="2" />
          <path d="M14 10V7h8v3" stroke="#111612" strokeWidth="2" strokeLinecap="round" />
          <rect x="12" y="18" width="12" height="7" rx="2" fill="#6E5434" stroke="#111612" strokeWidth="1.6" />
        </svg>
      );
    case 'bandage':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          <rect x="8" y="10" width="20" height="16" rx="4" fill="#F1F5F9" stroke="#111612" strokeWidth="2" />
          <path d="M18 13v10M13 18h10" stroke="#DC2626" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'medkit':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          <rect x="6" y="10" width="24" height="18" rx="3" fill="#DC2626" stroke="#111612" strokeWidth="2" />
          <path d="M14 10V7h8v3" stroke="#111612" strokeWidth="2" />
          <path d="M18 14v10M13 19h10" stroke="#F8FAFC" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'grenade':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          <circle cx="18" cy="21" r="9" fill="#4D7C0F" stroke="#111612" strokeWidth="2" />
          <path d="M15 12V8h6v4" fill="#64748B" stroke="#111612" strokeWidth="2" />
          <circle cx="23" cy="9" r="2.2" stroke="#FBBF24" strokeWidth="1.8" />
          <path d="M12 21h12M18 13v16" stroke="#111612" strokeWidth="1.4" opacity="0.5" />
        </svg>
      );
    case 'gold_duck':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          <path d="M10 24c0-4 3-6 6-6h4c3.5 0 6 2.5 6 6 0 2.5-2 4-5 4H14c-2.5 0-4-1.5-4-4z" fill="#FACC15" stroke="#111612" strokeWidth="2" />
          <circle cx="15" cy="14" r="5" fill="#FDE047" stroke="#111612" strokeWidth="2" />
          <path d="M9 14h3v2.5H8.5L9 14z" fill="#F97316" stroke="#111612" strokeWidth="1.5" />
          <circle cx="14" cy="13" r="1.2" fill="#111612" />
        </svg>
      );
    case 'gpu':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          <rect x="5" y="10" width="26" height="16" rx="2.5" fill="#334155" stroke="#111612" strokeWidth="2" />
          <circle cx="13" cy="18" r="4.5" fill="#64748B" stroke="#111612" strokeWidth="1.6" />
          <circle cx="23.5" cy="18" r="4.5" fill="#64748B" stroke="#111612" strokeWidth="1.6" />
          <path d="M9 26h14" stroke="#FBBF24" strokeWidth="2.5" />
        </svg>
      );
    case 'keycard':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          <rect x="6" y="9" width="24" height="18" rx="3" fill="#E11D48" stroke="#111612" strokeWidth="2" />
          <rect x="10" y="13" width="6" height="5" rx="1" fill="#FDE047" stroke="#111612" strokeWidth="1.4" />
          <path d="M19 15h7M19 19h5" stroke="#FFF1F2" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'watch':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          <circle cx="18" cy="19" r="9" fill="#F59E0B" stroke="#111612" strokeWidth="2" />
          <circle cx="18" cy="19" r="6" fill="#FEF3C7" stroke="#111612" strokeWidth="1.4" />
          <path d="M18 15v4l3 2" stroke="#111612" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M15 8h6v3h-6V8z" fill="#D97706" stroke="#111612" strokeWidth="1.6" />
        </svg>
      );
    case 'radio':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          <rect x="11" y="11" width="14" height="19" rx="2.5" fill="#475569" stroke="#111612" strokeWidth="2" />
          <path d="M14 11V5" stroke="#111612" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="14" y="14" width="8" height="5" rx="1" fill="#34D399" stroke="#111612" strokeWidth="1.4" />
          <path d="M14 23h8M14 26h8" stroke="#94A3B8" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case 'bolts':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          <polygon points="18,7 26,11.5 26,20.5 18,25 10,20.5 10,11.5" fill="#94A3B8" stroke="#111612" strokeWidth="2" />
          <circle cx="18" cy="16" r="3.5" fill="#334155" stroke="#111612" strokeWidth="1.6" />
        </svg>
      );
    case 'tape':
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          <circle cx="18" cy="18" r="10" fill="#38BDF8" stroke="#111612" strokeWidth="2" />
          <circle cx="18" cy="18" r="4.5" fill="#1E293B" stroke="#111612" strokeWidth="2" />
        </svg>
      );
    default:
      // Tactical beans can
      return (
        <svg viewBox="0 0 36 36" fill="none" className={className}>
          <rect x="10" y="8" width="16" height="20" rx="3" fill="#D97706" stroke="#111612" strokeWidth="2" />
          <rect x="10" y="14" width="16" height="8" fill="#FEF3C7" stroke="#111612" strokeWidth="1.5" />
          <path d="M14 18h8" stroke="#B45309" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      );
  }
};
