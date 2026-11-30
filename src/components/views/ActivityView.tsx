import React, { useState } from 'react';
import {
  Flame,
  Zap,
  Plus,
  Clock,
  Heart,
  Footprints,
  Play,
  Award,
  Droplets,
  Moon,
  Sparkles,
} from 'lucide-react';
import { ActivitySession, QuickWorkout } from '../../types/vitali';
import {
  ACTIVITY_WEEK_DAYS,
  HOURLY_INTENSITY_DATA,
  QUICK_WORKOUTS,
} from '../../data/initialData';
import { WorkoutCardArt } from '../Artworks';

interface ActivityViewProps {
  sessions: ActivitySession[];
  stepsToday: number;
  moveKcal: number;
  exerciseMins: number;
  standHours: number;
  onOpenLogActivity: () => void;
  onStartQuickWorkout: (workout: QuickWorkout) => void;
}

export const ActivityView: React.FC<ActivityViewProps> = ({
  sessions,
  stepsToday,
  moveKcal,
  exerciseMins,
  standHours,
  onOpenLogActivity,
  onStartQuickWorkout,
}) => {
  const [selectedDayIdx, setSelectedDayIdx] = useState(4); // Thu 16 default
  const [chartMode, setChartMode] = useState<'steps' | 'bpm'>('steps');
  const [selectedBarIdx, setSelectedBarIdx] = useState(6); // Now
  const [selectedBadge, setSelectedBadge] = useState<string | null>(null);

  const selectedDay = ACTIVITY_WEEK_DAYS[selectedDayIdx];
  const isToday = selectedDayIdx === 4;

  const activeMove = isToday ? moveKcal : selectedDay.move;
  const activeExercise = isToday ? exerciseMins : selectedDay.exercise;
  const activeStand = isToday ? standHours : selectedDay.stand;
  const activeSteps = isToday ? stepsToday : selectedDay.steps;

  const movePct = Math.min(1, activeMove / 600);
  const exPct = Math.min(1, activeExercise / 45);
  const standPct = Math.min(1, activeStand / 12);
  const closedPct = Math.min(100, Math.round(((movePct + exPct + standPct) / 3) * 100));

  const ringSpec = (r: number, pct: number) => {
    const c = 2 * Math.PI * r;
    return { c, offset: c - pct * c };
  };

  const rOuter = ringSpec(54, movePct);
  const rMid = ringSpec(41, exPct);
  const rInner = ringSpec(28, standPct);

  const maxBarValue =
    chartMode === 'steps'
      ? Math.max(...HOURLY_INTENSITY_DATA.map((d) => d.steps), 2400)
      : 145;

  const badges = [
    { id: 'warrior', title: 'Warrior', status: 'Done', unlocked: true, icon: Award, detail: '5 consecutive days hitting Exercise ring' },
    { id: 'steps10k', title: '10k Steps', status: 'Met', unlocked: true, icon: Footprints, detail: 'Surpassed 10,000 steps twice this week' },
    { id: 'hydration', title: 'Hydration', status: 'Level 3', unlocked: true, icon: Droplets, detail: '2.1L+ logged consistently' },
    { id: 'sleep', title: 'Sleep Ring', status: '1 to go', unlocked: false, icon: Moon, detail: 'One more night above 7h 30m to unlock' },
  ];

  return (
    <div className="space-y-6">
      {/* Header & Streak */}
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#AD1024]">Today, Thursday</p>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1D1819] mt-0.5">
            Movement &amp; Vitality
          </h1>
        </div>
        <span className="self-start sm:self-auto px-3.5 py-2 rounded-xl bg-[#FDF1F2] text-[#AD1024] text-xs font-bold flex items-center gap-1.5">
          <Flame className="w-4 h-4 fill-[#AD1024]" />
          <span>Streak: 6 Days Strong</span>
        </span>
      </section>

      {/* 7-Day Week Strip */}
      <section className="rounded-3xl bg-white border border-[#F2E4E5] p-3 grid grid-cols-7 gap-1.5 shadow-2xs">
        {ACTIVITY_WEEK_DAYS.map((d, idx) => {
          const isSel = idx === selectedDayIdx;
          return (
            <button
              key={d.label}
              type="button"
              onClick={() => setSelectedDayIdx(idx)}
              className={`min-h-[60px] rounded-2xl flex flex-col items-center justify-center gap-0.5 transition-all cursor-pointer ${
                isSel
                  ? 'bg-[#AD1024] text-white shadow-sm'
                  : 'hover:bg-[#FDF4F5] text-[#1D1819]'
              }`}
            >
              <span className={`text-[11px] ${isSel ? 'text-white/85' : 'text-[#6E6062]'}`}>
                {d.label}
              </span>
              <span className="text-sm font-extrabold tabular-nums">{d.date}</span>
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isSel ? 'bg-white' : d.active ? 'bg-[#AD1024]' : 'bg-[#E5D7D9]'
                }`}
              />
            </button>
          );
        })}
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          {/* Daily Rings Card */}
          <section className="rounded-3xl bg-white border border-[#F2E4E5] shadow-[0_6px_24px_rgba(173,16,36,0.04)] p-6">
            <div className="flex items-center justify-between gap-3 mb-5">
              <h2 className="text-base font-bold text-[#1D1819]">Daily Rings</h2>
              <span className="text-xs font-bold text-[#AD1024] bg-[#FDF1F2] px-3 py-1 rounded-lg tabular-nums">
                {closedPct}% Closed
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-6">
              {/* Concentric 3-Ring SVG */}
              <div className="relative w-36 h-36 shrink-0 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 132 132">
                  {/* Outer Move */}
                  <circle cx="66" cy="66" r="54" fill="none" stroke="#F8E7E9" strokeWidth="9.5" />
                  <circle
                    cx="66"
                    cy="66"
                    r="54"
                    fill="none"
                    stroke="#AD1024"
                    strokeWidth="9.5"
                    strokeLinecap="round"
                    strokeDasharray={rOuter.c}
                    strokeDashoffset={rOuter.offset}
                    className="transition-all duration-500"
                  />
                  {/* Mid Exercise */}
                  <circle cx="66" cy="66" r="41" fill="none" stroke="#FCECEE" strokeWidth="9.5" />
                  <circle
                    cx="66"
                    cy="66"
                    r="41"
                    fill="none"
                    stroke="#F14E6E"
                    strokeWidth="9.5"
                    strokeLinecap="round"
                    strokeDasharray={rMid.c}
                    strokeDashoffset={rMid.offset}
                    className="transition-all duration-500"
                  />
                  {/* Inner Stand */}
                  <circle cx="66" cy="66" r="28" fill="none" stroke="#F4ECEC" strokeWidth="9.5" />
                  <circle
                    cx="66"
                    cy="66"
                    r="28"
                    fill="none"
                    stroke="#D8B6BA"
                    strokeWidth="9.5"
                    strokeLinecap="round"
                    strokeDasharray={rInner.c}
                    strokeDashoffset={rInner.offset}
                    className="transition-all duration-500"
                  />
                </svg>
                <div className="absolute w-9 h-9 rounded-full bg-[#FDF1F2] flex items-center justify-center text-[#AD1024]">
                  <Zap className="w-4 h-4 fill-[#AD1024]" />
                </div>
              </div>

              {/* Ring Stats */}
              <div className="w-full flex-1 space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#AD1024]" />
                    <span className="font-medium text-[#6E6062]">Move</span>
                  </div>
                  <span className="font-bold text-[#1D1819] tabular-nums">
                    <span className="text-[#AD1024]">{activeMove}</span>/600 kcal
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#F14E6E]" />
                    <span className="font-medium text-[#6E6062]">Exercise</span>
                  </div>
                  <span className="font-bold text-[#1D1819] tabular-nums">
                    <span className="text-[#AD1024]">{activeExercise}</span>/45 min
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#D8B6BA]" />
                    <span className="font-medium text-[#6E6062]">Stand</span>
                  </div>
                  <span className="font-bold text-[#1D1819] tabular-nums">
                    {activeStand}/12 hrs
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-5 pt-4 border-t border-[#F6ECEC] flex items-end justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#6E6062]">
                  Active Effort
                </p>
                <p className="text-2xl font-extrabold text-[#AD1024] tabular-nums mt-0.5">
                  {activeExercise}{' '}
                  <span className="text-sm font-semibold text-[#1D1819]">Active Minutes</span>
                </p>
              </div>
              <span className="text-xs font-bold text-[#AD1024] bg-[#FDF1F2] px-2.5 py-1 rounded-lg">
                +14% vs yesterday
              </span>
            </div>
          </section>

          {/* Hourly Intensity */}
          <section className="rounded-3xl bg-white border border-[#F2E4E5] shadow-[0_6px_24px_rgba(173,16,36,0.04)] p-6">
            <div className="flex items-start justify-between gap-3 mb-5">
              <div>
                <h2 className="text-base font-bold text-[#1D1819]">Hourly Intensity</h2>
                <p className="text-xs text-[#6E6062] mt-0.5">
                  Spikes during morning pilates &amp; lunch walk
                </p>
              </div>

              <div className="inline-flex p-1 rounded-xl bg-[#FCF7F7] border border-[#F2E4E5]">
                <button
                  type="button"
                  onClick={() => setChartMode('steps')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    chartMode === 'steps'
                      ? 'bg-[#AD1024] text-white'
                      : 'text-[#6E6062] hover:text-[#1D1819]'
                  }`}
                >
                  Steps
                </button>
                <button
                  type="button"
                  onClick={() => setChartMode('bpm')}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors cursor-pointer ${
                    chartMode === 'bpm'
                      ? 'bg-[#AD1024] text-white'
                      : 'text-[#6E6062] hover:text-[#1D1819]'
                  }`}
                >
                  BPM
                </button>
              </div>
            </div>

            <div className="h-36 flex items-end justify-between gap-2 pt-4">
              {HOURLY_INTENSITY_DATA.map((item, idx) => {
                const rawVal = chartMode === 'steps' ? item.steps : item.bpm;
                const heightPct = Math.max(10, Math.round((rawVal / maxBarValue) * 100));
                const isSelected = idx === selectedBarIdx;
                return (
                  <button
                    key={item.hour}
                    type="button"
                    onClick={() => setSelectedBarIdx(idx)}
                    className="flex-1 h-full flex flex-col items-center justify-end gap-2 group cursor-pointer"
                  >
                    <div className="w-full flex-1 flex items-end justify-center relative">
                      <div
                        className={`w-full max-w-[30px] rounded-full transition-all duration-300 ${
                          isSelected
                            ? 'bg-[#AD1024] shadow-[0_6px_14px_rgba(173,16,36,0.28)]'
                            : rawVal > 0
                              ? 'bg-[#DC4459]/75 group-hover:bg-[#AD1024]'
                              : 'bg-[#F5E7E8]'
                        }`}
                        style={{ height: `${heightPct}%` }}
                        title={`${item.hour}: ${rawVal} ${chartMode}`}
                      />
                    </div>
                    <span
                      className={`text-[11px] tabular-nums ${
                        isSelected ? 'font-bold text-[#AD1024]' : 'text-[#6E6062]'
                      }`}
                    >
                      {item.hour}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 pt-3 border-t border-[#F6ECEC] flex items-center justify-between text-xs tabular-nums">
              <span className="font-semibold text-[#1D1819]">
                {activeSteps.toLocaleString()} Total Steps
                <span className="text-[#6E6062] font-normal ml-2">
                  ({HOURLY_INTENSITY_DATA[selectedBarIdx].hour}:{' '}
                  {chartMode === 'steps'
                    ? `${HOURLY_INTENSITY_DATA[selectedBarIdx].steps} steps`
                    : `${HOURLY_INTENSITY_DATA[selectedBarIdx].bpm} BPM`}
                  )
                </span>
              </span>
              <span className="font-bold text-[#AD1024]">Target: 10,000 Steps</span>
            </div>
          </section>
        </div>

        {/* Right Column (6 cols) */}
        <div className="lg:col-span-6 space-y-6">
          {/* Today's Sessions */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold text-[#1D1819]">Today&apos;s Sessions</h2>
              <button
                type="button"
                onClick={onOpenLogActivity}
                className="text-xs font-bold text-[#AD1024] hover:underline flex items-center gap-1 cursor-pointer min-h-[36px] px-2"
              >
                <span>Log Activity</span>
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3">
              {sessions.map((s) => (
                <div
                  key={s.id}
                  className="rounded-3xl bg-white border border-[#F2E4E5] p-4 shadow-2xs flex items-center gap-4"
                >
                  <div className="w-12 h-12 rounded-2xl bg-[#FDF1F2] text-[#AD1024] flex items-center justify-center shrink-0">
                    {s.category === 'cardio' ? (
                      <Footprints className="w-5 h-5" />
                    ) : (
                      <Sparkles className="w-5 h-5" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-sm sm:text-base font-bold text-[#1D1819] truncate">
                        {s.title}
                      </h3>
                      {s.tag ? (
                        <span className="text-[11px] font-bold text-[#AD1024] bg-[#FDF1F2] px-2.5 py-0.5 rounded-lg shrink-0">
                          {s.tag}
                        </span>
                      ) : (
                        <span className="text-[11px] text-[#6E6062] shrink-0">{s.timeLabel}</span>
                      )}
                    </div>
                    <div className="mt-1.5 flex flex-wrap items-center gap-4 text-xs text-[#6E6062] tabular-nums">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#AD1024]" />
                        {s.durationMins} mins
                      </span>
                      <span className="flex items-center gap-1">
                        <Flame className="w-3.5 h-3.5 text-[#AD1024]" />
                        {s.kcal} kcal
                      </span>
                      <span className="flex items-center gap-1">
                        <Heart className="w-3.5 h-3.5 text-[#AD1024]" />
                        {s.metricLabel}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Quick Start Hub */}
          <section>
            <div className="mb-3">
              <h2 className="text-base font-bold text-[#1D1819]">Quick Start Hub</h2>
              <p className="text-xs text-[#6E6062]">Pick an active ritual and flow</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {QUICK_WORKOUTS.map((qw) => (
                <div
                  key={qw.id}
                  className="rounded-3xl bg-white border border-[#F2E4E5] p-4 shadow-2xs flex flex-col justify-between"
                >
                  <div>
                    <div className="relative">
                      <WorkoutCardArt type={qw.artType} />
                      <span
                        className={`absolute top-2.5 left-2.5 text-[11px] font-bold px-2.5 py-0.5 rounded-lg ${
                          qw.badge === 'High Burn'
                            ? 'bg-[#AD1024] text-white'
                            : 'bg-white/95 text-[#1D1819] border border-[#EAE0E1]'
                        }`}
                      >
                        {qw.badge}
                      </span>
                    </div>
                    <h3 className="mt-3 text-sm font-bold text-[#1D1819]">{qw.title}</h3>
                    <p className="text-xs text-[#6E6062] mt-0.5">
                      {qw.durationMins} min · {qw.intensity}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onStartQuickWorkout(qw)}
                    className="mt-4 w-full min-h-[42px] rounded-2xl bg-[#AD1024] hover:bg-[#930C1E] text-white text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                  >
                    <Play className="w-3.5 h-3.5 fill-white" />
                    <span>Start Now</span>
                  </button>
                </div>
              ))}
            </div>
          </section>

          {/* Weekly Badges & Trophies */}
          <section className="rounded-3xl bg-white border border-[#F2E4E5] p-5 shadow-2xs">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h2 className="text-base font-bold text-[#1D1819]">Weekly Badges &amp; Trophies</h2>
                <p className="text-xs text-[#6E6062]">Celebrate your active micro-wins</p>
              </div>
              <span className="text-xs font-bold text-[#AD1024] tabular-nums">3 / 4 Unlocked</span>
            </div>

            <div className="grid grid-cols-4 gap-2.5">
              {badges.map((b) => {
                const IconComp = b.icon;
                const isSelected = selectedBadge === b.id;
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => setSelectedBadge(isSelected ? null : b.id)}
                    className={`p-3 rounded-2xl border flex flex-col items-center text-center transition-all cursor-pointer ${
                      b.unlocked
                        ? isSelected
                          ? 'bg-[#FDF1F2] border-[#AD1024]'
                          : 'bg-[#FCF7F7] border-[#F2E4E5] hover:border-[#AD1024]/40'
                        : 'bg-[#FAFAFA] border-[#EFEFEF] opacity-70'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-full flex items-center justify-center ${
                        b.unlocked
                          ? 'bg-[#AD1024] text-white'
                          : 'bg-[#ECE6E7] text-[#8E8183]'
                      }`}
                    >
                      <IconComp className="w-4 h-4" />
                    </div>
                    <span className="mt-2 text-xs font-bold text-[#1D1819] truncate w-full">
                      {b.title}
                    </span>
                    <span
                      className={`text-[10px] font-semibold ${
                        b.unlocked ? 'text-[#AD1024]' : 'text-[#8E8183]'
                      }`}
                    >
                      {b.status}
                    </span>
                  </button>
                );
              })}
            </div>

            {selectedBadge && (
              <p className="mt-3 text-xs text-[#6E6062] bg-[#FCF7F7] rounded-xl px-3 py-2 border border-[#F2E4E5]">
                {badges.find((b) => b.id === selectedBadge)?.detail}
              </p>
            )}
          </section>
        </div>
      </div>
    </div>
  );
};
