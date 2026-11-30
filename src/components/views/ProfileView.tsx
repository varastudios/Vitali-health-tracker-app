import React, { useState } from 'react';
import {
  CheckCircle2,
  Watch,
  CircleDot,
  Droplets,
  Activity,
  Lock,
  Bell,
  Utensils,
  ShieldPlus,
  ChevronRight,
  LogOut,
  Plus,
  Check,
  Pencil,
  Sparkles,
  Calendar,
} from 'lucide-react';
import {
  BiometricDevice,
  CadenceDay,
  FocusArea,
  UserProfileStats,
} from '../../types/vitali';
import { MayaAvatar } from '../Artworks';

interface ProfileViewProps {
  profile: UserProfileStats;
  waterMl: number;
  devices: BiometricDevice[];
  focusAreas: FocusArea[];
  cadenceDays: CadenceDay[];
  onToggleDevice: (id: string) => void;
  onToggleFocusArea: (id: string) => void;
  onEditStats: () => void;
  onOpenVaultItem: (item: 'privacy' | 'affirmations' | 'nutrition' | 'medical') => void;
  onReplayIntro: () => void;
  onLockVault: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  profile,
  waterMl,
  devices,
  focusAreas,
  cadenceDays,
  onToggleDevice,
  onToggleFocusArea,
  onEditStats,
  onOpenVaultItem,
  onReplayIntro,
  onLockVault,
}) => {
  const [selectedCadenceDay, setSelectedCadenceDay] = useState<CadenceDay>(cadenceDays[23]); // Oct 24

  const syncedCount = devices.filter((d) => d.connected).length;
  const activeDaysCount = cadenceDays.filter((d) => d.status !== 'rest').length;
  const xpPct = Math.min(100, Math.round((profile.xp / profile.xpGoal) * 100));
  const xpRemaining = Math.max(0, profile.xpGoal - profile.xp);

  const renderDeviceIcon = (type: BiometricDevice['type']) => {
    switch (type) {
      case 'watch':
        return <Watch className="w-4 h-4" />;
      case 'ring':
        return <CircleDot className="w-4 h-4" />;
      case 'bottle':
        return <Droplets className="w-4 h-4" />;
      case 'cgm':
        return <Activity className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column (5 cols on desktop) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Hero Profile Card */}
          <section className="rounded-3xl bg-white border border-[#F2E4E5] shadow-[0_6px_24px_rgba(173,16,36,0.04)] p-6 text-center">
            <div className="flex justify-center">
              <MayaAvatar size="lg" />
            </div>

            <div className="mt-4 flex items-baseline justify-center gap-2">
              <h1 className="font-serif-display text-3xl font-bold text-[#1D1819]">
                {profile.name}
              </h1>
              <span className="text-sm font-medium text-[#6E6062] tabular-nums">{profile.age}</span>
            </div>

            <div className="mt-2 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#FDF1F2] text-xs font-bold text-[#AD1024]">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Vitali Pro Member</span>
            </div>

            {/* Vitality Index Progress */}
            <div className="mt-5 rounded-2xl bg-[#FCF7F7] border border-[#F3E6E7] p-4 text-left">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#6E6062]">
                    Vitality Index
                  </p>
                  <p className="text-sm font-extrabold text-[#1D1819] mt-0.5">{profile.tierName}</p>
                </div>
                <div className="text-right tabular-nums">
                  <p className="text-base font-extrabold text-[#AD1024]">
                    {profile.xp.toLocaleString()}
                  </p>
                  <p className="text-[11px] text-[#6E6062]">XP</p>
                </div>
              </div>

              <div className="mt-3 h-2 w-full rounded-full bg-[#F1DCE0] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#EF1F4A] to-[#AD1024] transition-all duration-300"
                  style={{ width: `${xpPct}%` }}
                />
              </div>

              <div className="mt-2 flex items-center justify-between text-[11px] tabular-nums">
                <span className="text-[#6E6062]">Current: Tier 3</span>
                <span className="font-bold text-[#AD1024]">{xpRemaining} pts to Zenith</span>
              </div>
            </div>

            {/* 4 Body Metrics */}
            <div className="mt-4 flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-[#6E6062]">Body Baseline</span>
              <button
                type="button"
                onClick={onEditStats}
                className="text-xs font-bold text-[#AD1024] hover:underline flex items-center gap-1 cursor-pointer"
              >
                <Pencil className="w-3 h-3" />
                <span>Update</span>
              </button>
            </div>
            <div className="grid grid-cols-4 gap-2">
              <div className="rounded-2xl bg-[#FCF7F7] border border-[#F3E6E7] p-2.5">
                <p className="text-[10px] text-[#6E6062]">Height</p>
                <p className="text-sm font-extrabold text-[#1D1819] tabular-nums mt-0.5">
                  {profile.heightDisplay}
                </p>
                <p className="text-[10px] text-[#AD1024] tabular-nums">{profile.heightCm} cm</p>
              </div>
              <div className="rounded-2xl bg-[#FCF7F7] border border-[#F3E6E7] p-2.5">
                <p className="text-[10px] text-[#6E6062]">Weight</p>
                <p className="text-sm font-extrabold text-[#1D1819] tabular-nums mt-0.5">
                  {profile.weightLbs}
                </p>
                <p className="text-[10px] text-[#6E6062]">lbs</p>
              </div>
              <div className="rounded-2xl bg-[#FCF7F7] border border-[#F3E6E7] p-2.5">
                <p className="text-[10px] text-[#6E6062]">Target</p>
                <p className="text-sm font-extrabold text-[#AD1024] tabular-nums mt-0.5">
                  {profile.targetLbs}
                </p>
                <p className="text-[10px] text-[#AD1024]">Lean Tone</p>
              </div>
              <div className="rounded-2xl bg-[#FCF7F7] border border-[#F3E6E7] p-2.5">
                <p className="text-[10px] text-[#6E6062]">Metabolic</p>
                <p className="text-sm font-extrabold text-[#AD1024] tabular-nums mt-0.5">
                  {profile.metabolicAge}
                </p>
                <p className="text-[10px] text-[#1D1819]">-4 yrs</p>
              </div>
            </div>
          </section>

          {/* Biometric Ecosystem */}
          <section className="rounded-3xl bg-white border border-[#F2E4E5] shadow-[0_6px_24px_rgba(173,16,36,0.04)] p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-[#1D1819]">Biometric Ecosystem</h2>
              <span className="text-xs font-bold text-[#6E6062] bg-[#FCF7F7] px-2.5 py-1 rounded-lg tabular-nums">
                {syncedCount} Synced
              </span>
            </div>

            <div className="space-y-3">
              {devices.map((dev) => {
                const subText =
                  dev.type === 'bottle' && dev.connected
                    ? `Connected · ${waterMl.toLocaleString()} ml Today`
                    : dev.connected
                      ? dev.statusText
                      : dev.statusText;
                return (
                  <div
                    key={dev.id}
                    className="rounded-2xl bg-[#FCF7F7] border border-[#F3E6E7] p-3.5 flex items-center justify-between gap-3"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-full bg-white border border-[#F0DFE0] text-[#AD1024] flex items-center justify-center shrink-0">
                        {renderDeviceIcon(dev.type)}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-[#1D1819] truncate">{dev.name}</p>
                        <p className="text-xs text-[#AD1024] truncate">{subText}</p>
                      </div>
                    </div>

                    {dev.connected ? (
                      <button
                        type="button"
                        onClick={() => onToggleDevice(dev.id)}
                        title="Connected — click to pause sync"
                        className="w-8 h-8 rounded-full border border-[#AD1024] text-[#AD1024] hover:bg-[#FDF1F2] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onToggleDevice(dev.id)}
                        className="min-h-[34px] px-3.5 rounded-xl bg-[#AD1024] hover:bg-[#930C1E] text-white text-xs font-bold shrink-0 cursor-pointer transition-colors"
                      >
                        Pair
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Right Column (7 cols on desktop) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Health Focus Areas */}
          <section className="rounded-3xl bg-white border border-[#F2E4E5] shadow-[0_6px_24px_rgba(173,16,36,0.04)] p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-[#1D1819]">Health Focus Areas</h2>
              <span className="text-xs text-[#6E6062]">Tap to toggle</span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {focusAreas.map((fa) => (
                <button
                  key={fa.id}
                  type="button"
                  onClick={() => onToggleFocusArea(fa.id)}
                  className={`min-h-[42px] px-4 py-2 rounded-2xl border text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                    fa.active
                      ? 'bg-[#FDF1F2] border-[#EABAC2] text-[#AD1024]'
                      : 'bg-[#FCF9F9] border-[#EDE2E3] text-[#6E6062] hover:border-[#AD1024]/30'
                  }`}
                >
                  {fa.active ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                  <span>{fa.label}</span>
                </button>
              ))}
            </div>
          </section>

          {/* October Cadence */}
          <section className="rounded-3xl bg-white border border-[#F2E4E5] shadow-[0_6px_24px_rgba(173,16,36,0.04)] p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-[#1D1819] flex items-center gap-2">
                <Calendar className="w-4 h-4 text-[#AD1024]" />
                <span>October Cadence</span>
              </h2>
              <span className="text-xs font-bold text-[#AD1024] bg-[#FDF1F2] px-3 py-1 rounded-lg tabular-nums">
                {activeDaysCount} / 31 Active Days
              </span>
            </div>

            <div className="grid grid-cols-7 gap-2 text-center mb-2">
              {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                <span key={i} className="text-[11px] font-bold text-[#6E6062]">
                  {d}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-2">
              {cadenceDays.map((cd) => {
                const isSelected = selectedCadenceDay.day === cd.day;
                const style =
                  cd.status === 'peak'
                    ? 'bg-[#AD1024] text-white'
                    : cd.status === 'met'
                      ? 'bg-[#F47A8F] text-white'
                      : 'bg-[#ECE9E9] text-[#6E6062]';

                return (
                  <button
                    key={cd.day}
                    type="button"
                    onClick={() => setSelectedCadenceDay(cd)}
                    className={`h-9 rounded-xl text-xs font-bold tabular-nums transition-all cursor-pointer ${style} ${
                      isSelected ? 'ring-2 ring-offset-2 ring-[#1D1819] scale-105' : 'hover:opacity-90'
                    }`}
                  >
                    {cd.day}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 pt-3 border-t border-[#F6ECEC] flex flex-wrap items-center justify-between gap-3 text-xs text-[#6E6062]">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ECE9E9]" />
                  Rest Day
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F47A8F]" />
                  Habit Met
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#AD1024]" />
                  Peak Vigor
                </span>
              </div>
              <span className="font-semibold text-[#1D1819] tabular-nums">
                Oct {selectedCadenceDay.day}: {selectedCadenceDay.steps.toLocaleString()} steps ·{' '}
                {selectedCadenceDay.wellnessScore}/100
              </span>
            </div>
            <p className="mt-2 text-xs text-[#6E6062]">{selectedCadenceDay.note}</p>
          </section>

          {/* Health Vault & Preferences */}
          <section className="rounded-3xl bg-white border border-[#F2E4E5] shadow-[0_6px_24px_rgba(173,16,36,0.04)] p-6">
            <h2 className="text-base font-bold text-[#1D1819] mb-4">
              Health Vault &amp; Preferences
            </h2>

            <div className="divide-y divide-[#F5E9EA]">
              <button
                type="button"
                onClick={() => onOpenVaultItem('privacy')}
                className="w-full py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#FCF7F7] rounded-xl px-2 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#FDF1F2] text-[#AD1024] flex items-center justify-center shrink-0">
                    <Lock className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#1D1819]">Biometric Privacy</p>
                    <p className="text-xs text-[#6E6062]">Zero-Knowledge Encrypted</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#6E6062]" />
              </button>

              <button
                type="button"
                onClick={() => onOpenVaultItem('affirmations')}
                className="w-full py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#FCF7F7] rounded-xl px-2 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#FDF1F2] text-[#AD1024] flex items-center justify-center shrink-0">
                    <Bell className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#1D1819]">Mindful Affirmations</p>
                    <p className="text-xs text-[#AD1024]">
                      Active · Every day at {profile.affirmationTime}
                    </p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#6E6062]" />
              </button>

              <button
                type="button"
                onClick={() => onOpenVaultItem('nutrition')}
                className="w-full py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#FCF7F7] rounded-xl px-2 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#FDF1F2] text-[#AD1024] flex items-center justify-center shrink-0">
                    <Utensils className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#1D1819]">Nutritional Plan</p>
                    <p className="text-xs text-[#6E6062]">{profile.nutritionalPlan}</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#6E6062]" />
              </button>

              <button
                type="button"
                onClick={() => onOpenVaultItem('medical')}
                className="w-full py-3.5 flex items-center justify-between gap-3 text-left hover:bg-[#FCF7F7] rounded-xl px-2 transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#FDF1F2] text-[#AD1024] flex items-center justify-center shrink-0">
                    <ShieldPlus className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#1D1819]">Emergency Medical ID</p>
                    <p className="text-xs text-[#AD1024]">Configured &amp; Accessible</p>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-[#6E6062]" />
              </button>
            </div>
          </section>

          {/* Actions & Footer */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={onReplayIntro}
              className="min-h-[46px] px-4 rounded-2xl bg-white border border-[#F2E4E5] hover:border-[#AD1024]/40 text-xs font-bold text-[#1D1819] flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <Sparkles className="w-4 h-4 text-[#EF1F4A]" />
              <span>Replay Live Heart Welcome</span>
            </button>

            <button
              type="button"
              onClick={onLockVault}
              className="min-h-[46px] px-4 rounded-2xl bg-white border border-[#F2E4E5] hover:bg-[#FDF1F2] text-xs font-bold text-[#AD1024] flex items-center justify-center gap-2 cursor-pointer transition-colors"
            >
              <LogOut className="w-4 h-4" />
              <span>Lock Vitali Vault</span>
            </button>
          </div>

          <p className="text-center text-xs text-[#6E6062] pt-1">
            Vitali Wellness · Crafted with care &amp; vitality
          </p>
        </div>
      </div>
    </div>
  );
};
