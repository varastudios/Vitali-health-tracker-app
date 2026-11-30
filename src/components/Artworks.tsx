import React, { useState } from 'react';
import { Heart } from 'lucide-react';
import { MealArtType } from '../types/vitali';

interface VitaliLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

export const VitaliLogo: React.FC<VitaliLogoProps> = ({ size = 'md', className = '' }) => {
  const [imgError, setImgError] = useState(false);

  const dims = {
    sm: 'w-9 h-9 rounded-xl',
    md: 'w-11 h-11 rounded-2xl',
    lg: 'w-20 h-20 rounded-[24px]',
    xl: 'w-28 h-28 rounded-[32px]',
  }[size];

  if (imgError) {
    return (
      <div
        className={`${dims} bg-[#FFF5F6] border border-[#FFD6DE] flex items-center justify-center shadow-sm ${className}`}
        aria-label="Vitali Heart Logo"
      >
        <Heart className="w-1/2 h-1/2 text-[#EF1F4A] fill-[#EF1F4A]" />
      </div>
    );
  }

  return (
    <img
      src="/assets/aistudio/vitali_red_heart_logo_f0e5add8.png"
      alt="Vitali Heart Logo"
      referrerPolicy="no-referrer"
      onError={() => setImgError(true)}
      className={`${dims} object-cover shadow-sm select-none ${className}`}
    />
  );
};

export const MayaAvatar: React.FC<{ size?: 'sm' | 'lg' }> = ({ size = 'sm' }) => {
  const cls =
    size === 'lg'
      ? 'w-24 h-24 rounded-full ring-4 ring-[#AD1024]/15 shadow-md'
      : 'w-9 h-9 rounded-full ring-2 ring-[#AD1024]/20';

  return (
    <div
      className={`${cls} relative overflow-hidden bg-gradient-to-br from-[#FDE7EA] via-[#F9CFD5] to-[#E99FA9] flex items-center justify-center shrink-0`}
      aria-label="Maya Lin avatar"
    >
      <svg viewBox="0 0 80 80" className="w-full h-full" role="img" aria-hidden="true">
        <defs>
          <linearGradient id="mayaBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FCE9EC" />
            <stop offset="100%" stopColor="#F5CDD4" />
          </linearGradient>
        </defs>
        <rect width="80" height="80" fill="url(#mayaBg)" />
        {/* Hair back */}
        <path d="M18 42 C18 22, 62 22, 62 42 L64 68 L16 68 Z" fill="#2B1F23" />
        {/* Shoulders / Activewear top */}
        <path d="M15 80 C17 61, 28 57, 40 57 C52 57, 63 61, 65 80 Z" fill="#CF3B4D" />
        <path d="M31 58 Q40 65 49 58 L46 80 L34 80 Z" fill="#F2D2C2" />
        {/* Neck & Face */}
        <rect x="35" y="48" width="10" height="12" rx="5" fill="#F2CEBC" />
        <ellipse cx="40" cy="36" rx="14" ry="16" fill="#F6D5C4" />
        {/* Hair bangs & frame */}
        <path d="M25 34 C26 20, 54 20, 55 34 C51 27, 43 26, 38 29 C32 26, 28 30, 25 34 Z" fill="#2B1F23" />
        {/* Eyes & Smile */}
        <circle cx="34.5" cy="36.5" r="1.6" fill="#2A1D20" />
        <circle cx="45.5" cy="36.5" r="1.6" fill="#2A1D20" />
        <circle cx="31.5" cy="40" r="2.2" fill="#EF7C8E" opacity="0.45" />
        <circle cx="48.5" cy="40" r="2.2" fill="#EF7C8E" opacity="0.45" />
        <path d="M35.5 42.5 Q40 46.5 44.5 42.5" fill="none" stroke="#9B3B46" strokeWidth="1.7" strokeLinecap="round" />
      </svg>
    </div>
  );
};

export const MealIllustration: React.FC<{ type: MealArtType; confirmed?: boolean }> = ({
  type,
  confirmed = true,
}) => {
  return (
    <div className="relative w-16 h-16 rounded-2xl overflow-hidden shrink-0 bg-[#FAF2F2] border border-[#F1E1E2] flex items-center justify-center">
      {type === 'avocado-toast' && (
        <svg viewBox="0 0 64 64" className="w-full h-full">
          <rect width="64" height="64" fill="#F8F3EE" />
          <circle cx="32" cy="32" r="24" fill="#FFFFFF" stroke="#EADFD7" strokeWidth="1.5" />
          <rect x="17" y="21" width="30" height="24" rx="7" fill="#C98D57" />
          <rect x="20" y="24" width="24" height="18" rx="5" fill="#7FB053" />
          <ellipse cx="32" cy="32" rx="9" ry="7" fill="#FFFDF9" />
          <circle cx="32" cy="32" r="4" fill="#F7B32B" />
          <circle cx="24" cy="27" r="1.5" fill="#467329" />
          <circle cx="40" cy="37" r="1.5" fill="#467329" />
        </svg>
      )}
      {type === 'salmon-bowl' && (
        <svg viewBox="0 0 64 64" className="w-full h-full">
          <rect width="64" height="64" fill="#F4F6F0" />
          <circle cx="32" cy="32" r="23" fill="#FFFFFF" stroke="#E2E8DA" strokeWidth="2" />
          <circle cx="25" cy="26" r="8" fill="#8CC064" />
          <circle cx="39" cy="38" r="8" fill="#E9D8A6" />
          <path d="M22 36 C26 24, 42 22, 46 31 C40 40, 28 42, 22 36 Z" fill="#F07B62" />
          <path d="M27 33 L41 29 M29 36 L43 32" stroke="#FAD1C5" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="22" cy="39" r="3" fill="#4B2840" />
        </svg>
      )}
      {type === 'strawberry-yogurt' && (
        <svg viewBox="0 0 64 64" className="w-full h-full">
          <rect width="64" height="64" fill="#FDF2F4" />
          <circle cx="32" cy="32" r="23" fill="#FFFFFF" stroke="#F4DFE3" strokeWidth="2" />
          <circle cx="32" cy="32" r="18" fill="#FAF6F0" />
          <circle cx="26" cy="28" r="5" fill="#E63956" />
          <circle cx="38" cy="30" r="5" fill="#E63956" />
          <circle cx="31" cy="39" r="4.5" fill="#F0536E" />
          <circle cx="29" cy="24" r="1" fill="#3B2F2F" />
          <circle cx="36" cy="36" r="1" fill="#3B2F2F" />
          <circle cx="24" cy="36" r="1" fill="#3B2F2F" />
        </svg>
      )}
      {(type === 'lemon-chicken' || type === 'custom-bowl') && (
        <svg viewBox="0 0 64 64" className="w-full h-full">
          <rect width="64" height="64" fill="#FCF5EF" />
          <circle cx="32" cy="32" r="23" fill="#FFFFFF" stroke="#F0E3D7" strokeWidth="2" />
          <ellipse cx="29" cy="30" rx="11" ry="8" fill="#D99B52" />
          <circle cx="41" cy="38" r="7" fill="#EC7D3A" />
          <circle cx="22" cy="40" r="6" fill="#77B255" />
          <circle cx="39" cy="23" r="5" fill="#F7D44C" />
        </svg>
      )}
      {confirmed && (
        <span
          className="absolute bottom-1 right-1 w-4 h-4 rounded-full bg-[#AD1024] text-white flex items-center justify-center text-[9px] font-bold shadow"
          title="Logged"
        >
          ✓
        </span>
      )}
    </div>
  );
};

export const WorkoutCardArt: React.FC<{ type: 'hiit-core' | 'vinyasa-flow' }> = ({ type }) => {
  if (type === 'hiit-core') {
    return (
      <div className="w-full h-28 rounded-2xl overflow-hidden bg-gradient-to-br from-[#FAF0EE] via-[#F6DFDD] to-[#EDBEBA] relative flex items-center justify-center">
        <svg viewBox="0 0 240 110" className="w-full h-full" aria-hidden="true">
          <rect width="240" height="110" fill="none" />
          {/* Sunlit window arch */}
          <path d="M155 110 L155 38 C155 18, 195 18, 195 38 L195 110 Z" fill="#FFFFFF" opacity="0.55" />
          {/* Yoga Mat */}
          <rect x="34" y="84" width="140" height="9" rx="4.5" fill="#C97C84" opacity="0.65" />
          {/* Silhouette in plank / core pose */}
          <circle cx="145" cy="57" r="7.5" fill="#8B1525" />
          <path d="M52 79 L102 68 L138 64 L132 84" fill="none" stroke="#AD1024" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M134 65 L125 84" fill="none" stroke="#8B1525" strokeWidth="5.5" strokeLinecap="round" />
          {/* Kettlebell accent */}
          <circle cx="195" cy="79" r="7" fill="#3B2B2D" />
          <path d="M191 73 C191 68, 199 68, 199 73" fill="none" stroke="#3B2B2D" strokeWidth="2.2" />
        </svg>
      </div>
    );
  }

  return (
    <div className="w-full h-28 rounded-2xl overflow-hidden bg-gradient-to-br from-[#F7F4EE] via-[#EFE7DC] to-[#E6D7C5] relative flex items-center justify-center">
      <svg viewBox="0 0 240 110" className="w-full h-full" aria-hidden="true">
        <circle cx="180" cy="36" r="24" fill="#FFFFFF" opacity="0.65" />
        <rect x="44" y="84" width="150" height="8" rx="4" fill="#9A8E7E" opacity="0.5" />
        {/* Seated stretch pose */}
        <circle cx="105" cy="44" r="7.5" fill="#4A5240" />
        <path d="M105 53 L103 78 L148 80" fill="none" stroke="#6B775B" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M104 58 L138 72" fill="none" stroke="#4A5240" strokeWidth="5" strokeLinecap="round" />
        {/* Botanical leaf */}
        <path d="M35 84 C28 66, 36 52, 48 48 C46 62, 43 74, 35 84 Z" fill="#7D8F69" opacity="0.65" />
      </svg>
    </div>
  );
};
