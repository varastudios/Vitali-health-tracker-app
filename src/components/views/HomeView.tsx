import React, { useState } from 'react';
import {
  Droplets,
  Moon,
  Flame,
  Footprints,
  Plus,
  Utensils,
  Dumbbell,
  RefreshCw,
  Check,
  Sun,
  BookOpen,
  Wind,
  TrendingUp,
  Lightbulb,
  Heart,
  Zap,
} from 'lucide-react';
import { HabitItem } from '../../types/vitali';
import { VITALITY_7_DAY_TREND } from '../../data/initialData';

interface HomeViewProps {
  wellnessScore: number;
  streakDays: number;
  waterMl: number;
  waterTargetMl: number;
  activeBurnKcal: number;
  activeBurnTarget: number;
  steps: number;
  stepsTarget: number;
  habits: HabitItem[];
  onAddWater: (ml: number) => void;
  onAddSteps: (delta: number) => void;
  onToggleHabit: (id: string) => void;
  onOpenMealModal: () => void;
  onOpenActivityModal: () => void;
  onStartQuickSession: (title: string, mins: number, kcal: number) => void;
  onStartBreathing: () => void;
  onSyncAll: () => void;
  lastSyncedText: string;
}

export const HomeView: React.FC<HomeViewProps> = ({
  wellnessScore,
  streakDays,
  waterMl,
  waterTargetMl,
  activeBurnKcal,
  activeBurnTarget,
  steps,
  stepsTarget,
  habits,
  onAddWater,
  onAddSteps,
  onToggleHabit,
  onOpenMealModal,
  onOpenActivityModal,
  onStartQuickSession,
  onStartBreathing,
  onSyncAll,
  lastSyncedText,
}) => {
  const [syncing, setSyncing] = useState(false);
  const [selectedTrendIdx, setSelectedTrendIdx] = useState(VITALITY_7_DAY_TREND.length - 1);

  const handleSync = () => {
    setSyncing(true);
    onSyncAll();
    setTimeout(() => setSyncing(false), 650);
  };

  const completedHabits = habits.filter((h) => h.completed).length;
  const burnPct = Math.min(100, Math.round((activeBurnKcal / activeBurnTarget) * 100));
  const waterPct = Math.min(100, Math.round((waterMl / waterTargetMl) * 100));
  const stepsPct = Math.min(100, Math.round((steps / stepsTarget) * 100));

  const ringRadius = 50;
  const ringCirc = 2 * Math.PI * ringRadius;
  const scoreOffset = ringCirc - (wellnessScore / 100) * ringCirc;

  const trendPoints = VITALITY_7_DAY_TREND.map((pt, i) => {
    const x = 16 + (i * 288) / (VITALITY_7_DAY_TREND.length - 1);
    const y = 96 - ((pt.score - 68) / 26) * 70;
    return { ...pt, x, y };
  });

  const linePath = trendPoints
    .map((p, idx) => `${idx === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
    .join(' ');

  const areaPath = `${linePath} L ${trendPoints[trendPoints.length - 1].x} 108 L ${trendPoints[0].x} 108 Z`;
  const activePoint = trendPoints[selectedTrendIdx] ?? trendPoints[trendPoints.length - 1];

  return (
    <div className="space-y-6">
      {/* Greeting & Sync Header */}
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#AD1024] mb-1.5">
            <span>Tuesday, Oct 24</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{streakDays} Day Streak</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1D1819]">
            Good morning, Maya ✨
          </h1>
          <p className="mt-1 text-sm text-[#6E6062] max-w-xl">
            You are glowing today! Ready to conquer your wellness goals with gentle power?
          </p>
        </div>

        <button
          type="button"
          onClick={handleSync}
          className="self-start sm:self-auto min-h-[40px] px-4 py-2 rounded-xl bg-white border border-[#F0DFE0] hover:border-[#AD1024]/30 text-xs font-semibold text-[#AD1024] flex items-center gap-2 shadow-xs transition-all cursor-pointer shrink-0"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${syncing ? 'animate-spin' : ''}`} />
          <span>{syncing ? 'Syncing...' : `Vitali Sync · ${lastSyncedText}`}</span>
        </button>
      </section>

      {/* Main 12-Col Responsive Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column (7 cols on desktop) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Daily Wellness Score Card */}
          <section className="rounded-3xl bg-white border border-[#F2E4E5] shadow-[0_6px_24px_rgba(173,16,36,0.04)] p-6">
            <div className="flex items-center justify-between gap-3 mb-5">
              <h2 className="text-base font-bold text-[#1D1819] flex items-center gap-2">
                <Heart className="w-4 h-4 text-[#AD1024] fill-[#AD1024]" />
                <span>Daily Wellness Score</span>
              </h2>
              <span className="text-xs font-bold text-[#AD1024] bg-[#FDF1F2] px-3 py-1 rounded-lg">
                Optimal State
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6">
              {/* Circular Score Ring */}
              <div className="relative w-32 h-32 shrink-0 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 120 120">
                  <circle
                    cx="60"
                    cy="60"
                    r={ringRadius}
                    fill="none"
                    stroke="#F8E7E9"
                    strokeWidth="10"
                  />
                  <circle
                    cx="60"
                    cy="60"
                    r={ringRadius}
                    fill="none"
                    stroke="#AD1024"
                    strokeWidth="10"
                    strokeLinecap="round"
                    strokeDasharray={ringCirc}
                    strokeDashoffset={scoreOffset}
                    className="transition-all duration-500"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-3xl font-extrabold text-[#AD1024] tabular-nums leading-none">
                    {wellnessScore}
                  </span>
                  <span className="text-[11px] text-[#6E6062] mt-1 font-medium">out of 100</span>
                </div>
              </div>

              {/* 3 Breakdown Metrics */}
              <div className="w-full flex-1 space-y-2.5">
                <div className="flex items-center justify-between px-4 py-2.5 rounded-2xl bg-[#FCF7F7] border border-[#F4E8E9]">
                  <span className="text-xs font-medium text-[#6E6062]">Vitality</span>
                  <span className="text-xs font-bold text-[#AD1024]">Peak</span>
                </div>
                <div className="flex items-center justify-between px-4 py-2.5 rounded-2xl bg-[#FCF7F7] border border-[#F4E8E9]">
                  <span className="text-xs font-medium text-[#6E6062]">Recovery</span>
                  <span className="text-xs font-bold text-[#1D1819] tabular-nums">94%</span>
                </div>
                <div className="flex items-center justify-between px-4 py-2.5 rounded-2xl bg-[#FCF7F7] border border-[#F4E8E9]">
                  <span className="text-xs font-medium text-[#6E6062]">Sleep Balance</span>
                  <span className="text-xs font-bold text-[#1D1819]">Great</span>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-[#F6ECEC] flex items-start gap-2.5 text-xs text-[#6E6062]">
              <Lightbulb className="w-4 h-4 text-[#AD1024] shrink-0 mt-0.5" />
              <span>Cardio load is balanced today. Keep moving gently and stay hydrated.</span>
            </div>
          </section>

          {/* Quick Rituals Strip */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-bold text-[#1D1819]">Quick Rituals</h2>
              <span className="text-xs text-[#6E6062]">Tap to record</span>
            </div>
            <div className="grid grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => onAddWater(250)}
                className="min-h-[44px] px-3 py-2.5 rounded-2xl bg-white border border-[#F2E4E5] hover:border-[#AD1024]/40 hover:bg-[#FDF6F6] text-xs font-semibold text-[#1D1819] flex items-center justify-center gap-1.5 shadow-2xs transition-all cursor-pointer whitespace-nowrap"
              >
                <Droplets className="w-3.5 h-3.5 text-[#AD1024]" />
                <span>+ Water</span>
              </button>
              <button
                type="button"
                onClick={onOpenMealModal}
                className="min-h-[44px] px-3 py-2.5 rounded-2xl bg-white border border-[#F2E4E5] hover:border-[#AD1024]/40 hover:bg-[#FDF6F6] text-xs font-semibold text-[#1D1819] flex items-center justify-center gap-1.5 shadow-2xs transition-all cursor-pointer whitespace-nowrap"
              >
                <Utensils className="w-3.5 h-3.5 text-[#AD1024]" />
                <span>+ Log Meal</span>
              </button>
              <button
                type="button"
                onClick={onOpenActivityModal}
                className="min-h-[44px] px-3 py-2.5 rounded-2xl bg-white border border-[#F2E4E5] hover:border-[#AD1024]/40 hover:bg-[#FDF6F6] text-xs font-semibold text-[#1D1819] flex items-center justify-center gap-1.5 shadow-2xs transition-all cursor-pointer whitespace-nowrap"
              >
                <Dumbbell className="w-3.5 h-3.5 text-[#AD1024]" />
                <span>+ Workout</span>
              </button>
            </div>
          </section>

          {/* Health Snapshot 2x2 Grid */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-sm font-bold text-[#1D1819]">Health Snapshot</h2>
              <span className="text-xs font-semibold text-[#AD1024]">Live Synced</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {/* Hydration */}
              <div className="rounded-3xl bg-white border border-[#F2E4E5] p-4 shadow-2xs flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-full bg-[#FDF1F2] flex items-center justify-center text-[#AD1024]">
                    <Droplets className="w-4 h-4" />
                  </div>
                  <button
                    type="button"
                    onClick={() => onAddWater(250)}
                    aria-label="Add 250ml water"
                    className="w-9 h-9 rounded-full bg-[#FCF7F7] hover:bg-[#FDF1F2] border border-[#F0DFE0] flex items-center justify-center text-[#AD1024] transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
                <div className="mt-3">
                  <p className="text-xs text-[#6E6062] font-medium">Hydration</p>
                  <p className="mt-0.5 text-xl font-extrabold text-[#AD1024] tabular-nums">
                    {waterMl.toLocaleString()}
                    <span className="text-xs font-medium text-[#6E6062] ml-1">
                      / {(waterTargetMl / 1000).toFixed(1)}L
                    </span>
                  </p>
                  <div className="mt-2.5 h-1.5 w-full rounded-full bg-[#F8E7E9] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#AD1024] transition-all duration-300"
                      style={{ width: `${waterPct}%` }}
                    />
                  </div>
                  <p className="mt-1.5 text-[11px] text-[#AD1024] font-medium">+250ml quick boost</p>
                </div>
              </div>

              {/* Sleep Rhythm */}
              <div className="rounded-3xl bg-white border border-[#F2E4E5] p-4 shadow-2xs flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-full bg-[#FDF1F2] flex items-center justify-center text-[#AD1024]">
                    <Moon className="w-4 h-4" />
                  </div>
                  <span className="text-[11px] font-bold text-[#6E6062] bg-[#FCF7F7] px-2.5 py-1 rounded-lg">
                    92% Quality
                  </span>
                </div>
                <div className="mt-3">
                  <p className="text-xs text-[#6E6062] font-medium">Sleep Rhythm</p>
                  <p className="mt-0.5 text-xl font-extrabold text-[#1D1819] tabular-nums">7h 45m</p>
                  <div className="mt-2.5 grid grid-cols-3 gap-1">
                    <div className="h-1.5 rounded-full bg-[#AD1024]" />
                    <div className="h-1.5 rounded-full bg-[#CF5A68]" />
                    <div className="h-1.5 rounded-full bg-[#F2CBD0]" />
                  </div>
                  <p className="mt-1.5 text-[11px] text-[#6E6062]">Deep REM · 2h 10m</p>
                </div>
              </div>

              {/* Active Burn */}
              <div className="rounded-3xl bg-white border border-[#F2E4E5] p-4 shadow-2xs flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-full bg-[#FDF1F2] flex items-center justify-center text-[#AD1024]">
                    <Flame className="w-4 h-4" />
                  </div>
                  <span className="text-xs font-bold text-[#AD1024] tabular-nums">{burnPct}%</span>
                </div>
                <div className="mt-3">
                  <p className="text-xs text-[#6E6062] font-medium">Active Burn</p>
                  <p className="mt-0.5 text-xl font-extrabold text-[#AD1024] tabular-nums">
                    {activeBurnKcal}
                    <span className="text-xs font-medium text-[#6E6062] ml-1">
                      / {activeBurnTarget} kcal
                    </span>
                  </p>
                  <div className="mt-2.5 h-1.5 w-full rounded-full bg-[#F8E7E9] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#AD1024] transition-all duration-300"
                      style={{ width: `${burnPct}%` }}
                    />
                  </div>
                  <p className="mt-1.5 text-[11px] text-[#6E6062] tabular-nums">
                    {Math.max(0, activeBurnTarget - activeBurnKcal)} kcal to daily target
                  </p>
                </div>
              </div>

              {/* Pedometer */}
              <div className="rounded-3xl bg-white border border-[#F2E4E5] p-4 shadow-2xs flex flex-col justify-between">
                <div className="flex items-center justify-between">
                  <div className="w-9 h-9 rounded-full bg-[#FDF1F2] flex items-center justify-center text-[#AD1024]">
                    <Footprints className="w-4 h-4" />
                  </div>
                  <button
                    type="button"
                    onClick={() => onAddSteps(500)}
                    title="Log +500 steps"
                    className="w-9 h-9 rounded-full bg-[#FCF7F7] hover:bg-[#FDF1F2] border border-[#F0DFE0] flex items-center justify-center text-[#AD1024] transition-colors cursor-pointer"
                  >
                    <Zap className="w-3.5 h-3.5" />
                  </button>
                </div>
                <div className="mt-3">
                  <p className="text-xs text-[#6E6062] font-medium">Pedometer</p>
                  <p className="mt-0.5 text-xl font-extrabold text-[#1D1819] tabular-nums">
                    {steps.toLocaleString()}
                    <span className="text-xs font-medium text-[#6E6062] ml-1">steps</span>
                  </p>
                  <div className="mt-2.5 h-1.5 w-full rounded-full bg-[#F8E7E9] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#AD1024] transition-all duration-300"
                      style={{ width: `${stepsPct}%` }}
                    />
                  </div>
                  <p className="mt-1.5 text-[11px] text-[#6E6062] tabular-nums">
                    Goal: {stepsTarget.toLocaleString()} steps
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Right Column (5 cols on desktop) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Today's Joyful Habits */}
          <section className="rounded-3xl bg-white border border-[#F2E4E5] shadow-[0_6px_24px_rgba(173,16,36,0.04)] p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-base font-bold text-[#1D1819]">Today&apos;s Joyful Habits</h2>
              <span className="text-xs font-bold text-[#AD1024] bg-[#FDF1F2] px-2.5 py-1 rounded-lg tabular-nums">
                {completedHabits}/{habits.length} Done
              </span>
            </div>

            <div className="space-y-3">
              {habits.map((habit) => {
                const IconComp =
                  habit.icon === 'sun'
                    ? Sun
                    : habit.icon === 'water'
                      ? Droplets
                      : habit.icon === 'pilates'
                        ? Dumbbell
                        : BookOpen;

                return (
                  <div
                    key={habit.id}
                    className={`flex items-center justify-between gap-3 p-3.5 rounded-2xl border transition-colors ${
                      habit.completed
                        ? 'bg-[#FDF6F6] border-[#F4E1E3]'
                        : 'bg-[#FCF9F9] border-[#F2E9EA]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onToggleHabit(habit.id)}
                      className="flex items-center gap-3 text-left flex-1 min-w-0 cursor-pointer"
                    >
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          habit.completed
                            ? 'bg-[#AD1024] text-white'
                            : 'bg-[#EFE7E8] text-transparent border border-[#DDD0D2]'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </span>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#1D1819] truncate">{habit.title}</p>
                        <p className="text-xs text-[#6E6062] truncate">{habit.subtitle}</p>
                      </div>
                    </button>

                    {habit.id === 'h-pilates' && !habit.completed ? (
                      <button
                        type="button"
                        onClick={() => onStartQuickSession('20-min Posture & Pilates Flow', 20, 110)}
                        className="min-h-[36px] px-3.5 rounded-xl bg-[#AD1024] hover:bg-[#930C1E] text-white text-xs font-bold shrink-0 cursor-pointer transition-colors"
                      >
                        Start
                      </button>
                    ) : (
                      <span className="text-[#AD1024]/70 shrink-0 px-1">
                        <IconComp className="w-4 h-4" />
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </section>

          {/* 7-Day Vitality Trend Chart */}
          <section className="rounded-3xl bg-white border border-[#F2E4E5] shadow-[0_6px_24px_rgba(173,16,36,0.04)] p-6">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <h2 className="text-base font-bold text-[#1D1819]">7-Day Vitality Trend</h2>
                <p className="text-xs text-[#6E6062] mt-0.5">Consistent upward momentum</p>
              </div>
              <span className="text-xs font-bold text-[#AD1024] bg-[#FDF1F2] px-2.5 py-1 rounded-lg flex items-center gap-1 tabular-nums">
                <TrendingUp className="w-3.5 h-3.5" />
                +14%
              </span>
            </div>

            <div className="relative">
              <div className="flex justify-end mb-1">
                <span className="text-[11px] font-bold bg-[#AD1024] text-white px-2.5 py-1 rounded-lg tabular-nums shadow-xs">
                  {activePoint.day}: {activePoint.score} Peak
                </span>
              </div>

              <svg viewBox="0 0 320 124" className="w-full h-36 overflow-visible">
                <defs>
                  <linearGradient id="vitalityFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#AD1024" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#AD1024" stopOpacity="0.01" />
                  </linearGradient>
                </defs>
                <path d={areaPath} fill="url(#vitalityFill)" />
                <path
                  d={linePath}
                  fill="none"
                  stroke="#AD1024"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {trendPoints.map((pt, idx) => {
                  const isSel = idx === selectedTrendIdx;
                  return (
                    <g
                      key={pt.day}
                      className="cursor-pointer"
                      onClick={() => setSelectedTrendIdx(idx)}
                    >
                      <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r={isSel ? 5.5 : 4}
                        fill="#FFFFFF"
                        stroke="#AD1024"
                        strokeWidth={isSel ? 3 : 2.2}
                      />
                      <text
                        x={pt.x}
                        y="120"
                        textAnchor="middle"
                        className={`text-[10px] ${
                          isSel ? 'fill-[#AD1024] font-bold' : 'fill-[#6E6062]'
                        }`}
                      >
                        {pt.day}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </section>

          {/* Mindful Micro-Ritual */}
          <section className="rounded-3xl bg-white border border-[#F2E4E5] p-5 flex items-center justify-between gap-4 shadow-2xs">
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-2xl bg-[#FDF1F2] text-[#AD1024] flex items-center justify-center shrink-0">
                <Wind className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h3 className="text-sm font-bold text-[#1D1819]">Mindful Micro-Ritual</h3>
                <p className="text-xs text-[#6E6062] truncate">
                  Inhale deeply for 4 counts, smile gently, exhale...
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onStartBreathing}
              className="min-h-[40px] px-3.5 rounded-xl bg-[#FDF1F2] hover:bg-[#F9DDE0] text-[#AD1024] text-xs font-bold shrink-0 cursor-pointer transition-colors"
            >
              Breathe
            </button>
          </section>
        </div>
      </div>
    </div>
  );
};
