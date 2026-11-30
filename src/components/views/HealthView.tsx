import React, { useState } from 'react';
import {
  Heart,
  ShieldCheck,
  Activity,
  Thermometer,
  Wind,
  Brain,
  FileDown,
  Pause,
  Play,
} from 'lucide-react';
import { TelemetryRange } from '../../types/vitali';
import { TELEMETRY_DATASETS } from '../../data/initialData';

interface HealthViewProps {
  onOpenClinicalReport: (range: TelemetryRange) => void;
}

const RANGES: TelemetryRange[] = ['Today', 'Week', 'Month', 'Year'];

export const HealthView: React.FC<HealthViewProps> = ({ onOpenClinicalReport }) => {
  const [range, setRange] = useState<TelemetryRange>('Today');
  const [liveSync, setLiveSync] = useState(true);
  const [stressValue, setStressValue] = useState<number | null>(null);

  const data = TELEMETRY_DATASETS[range];
  const activeStress = stressValue ?? data.stress;

  // Build smooth SVG path for 24h biometric trends
  const curveCoords = data.curvePoints.map((val, idx) => {
    const x = 14 + (idx * 292) / (data.curvePoints.length - 1);
    const y = 112 - ((val - 45) / 120) * 85;
    return { x, y, val };
  });

  const buildSmoothPath = (pts: { x: number; y: number }[]) => {
    if (pts.length === 0) return '';
    let d = `M ${pts[0].x} ${pts[0].y}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[i];
      const p1 = pts[i + 1];
      const cx = (p0.x + p1.x) / 2;
      d += ` C ${cx} ${p0.y}, ${cx} ${p1.y}, ${p1.x} ${p1.y}`;
    }
    return d;
  };

  const smoothLine = buildSmoothPath(curveCoords);
  const smoothArea = `${smoothLine} L ${curveCoords[curveCoords.length - 1].x} 122 L ${curveCoords[0].x} 122 Z`;

  return (
    <div className="space-y-6">
      {/* Header & Range Switcher */}
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs font-bold tracking-wider uppercase text-[#AD1024]">Biometrics Hub</p>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1D1819] mt-0.5">
            Health Telemetry
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setLiveSync((prev) => !prev)}
            className={`min-h-[40px] px-3.5 py-2 rounded-xl border text-xs font-bold flex items-center gap-2 transition-colors cursor-pointer ${
              liveSync
                ? 'bg-[#FDF1F2] border-[#F4D0D5] text-[#AD1024]'
                : 'bg-white border-[#EFE4E5] text-[#6E6062]'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                liveSync ? 'bg-[#EF1F4A] animate-pulse' : 'bg-[#A6999B]'
              }`}
            />
            <span>{liveSync ? 'Live Sync' : 'Paused'}</span>
            {liveSync ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>

          <div
            className="inline-flex items-center p-1 rounded-xl bg-white border border-[#F2E4E5]"
            role="tablist"
            aria-label="Telemetry timeframe"
          >
            {RANGES.map((r) => {
              const active = range === r;
              return (
                <button
                  key={r}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setRange(r);
                    setStressValue(null);
                  }}
                  className={`min-h-[34px] px-3.5 rounded-lg text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    active
                      ? 'bg-[#AD1024] text-white shadow-xs'
                      : 'text-[#6E6062] hover:text-[#1D1819]'
                  }`}
                >
                  {r}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column (7 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Heart Rhythm & Pulse Card */}
          <section className="rounded-3xl bg-white border border-[#F2E4E5] shadow-[0_6px_24px_rgba(173,16,36,0.04)] p-6">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#FDF1F2] text-[#AD1024] flex items-center justify-center">
                  <Heart className="w-5 h-5 fill-[#AD1024]/15" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#1D1819]">Heart Rhythm &amp; Pulse</h2>
                  <p className="text-xs text-[#6E6062]">Sinus Rhythm · Normal</p>
                </div>
              </div>
              <span className="text-xs font-bold text-[#AD1024] bg-[#FDF1F2] px-3 py-1 rounded-lg flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                Optimal
              </span>
            </div>

            <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
              <div>
                <div className="flex items-baseline gap-1.5">
                  <span className="text-4xl font-extrabold text-[#AD1024] tabular-nums">
                    {data.bpm}
                  </span>
                  <span className="text-sm font-bold text-[#6E6062]">BPM</span>
                </div>
                <p className="text-xs text-[#6E6062] mt-1">
                  Resting rate is <strong className="text-[#1D1819]">{data.restingQuality}</strong>
                </p>
              </div>
              <div className="text-right">
                <p className="text-[11px] font-semibold uppercase tracking-wide text-[#6E6062]">
                  Waveform Quality
                </p>
                <p className="text-xs font-bold text-[#AD1024] tabular-nums mt-0.5">{data.clarity}</p>
              </div>
            </div>

            {/* Live ECG Grid Box */}
            <div className="mt-4 relative rounded-2xl bg-[#FFF9FA] border border-[#F5E4E6] p-3 overflow-hidden">
              <div className="flex justify-end mb-1">
                <span className="text-[11px] font-mono-num font-semibold text-[#AD1024] bg-white border border-[#F3DCDE] px-2 py-0.5 rounded-md">
                  25 mm/s
                </span>
              </div>
              <svg viewBox="0 0 360 76" className="w-full h-20">
                <defs>
                  <pattern id="ecgGrid" width="18" height="18" patternUnits="userSpaceOnUse">
                    <path
                      d="M 18 0 L 0 0 0 18"
                      fill="none"
                      stroke="#F7E3E6"
                      strokeWidth="0.8"
                    />
                  </pattern>
                </defs>
                <rect width="360" height="76" fill="url(#ecgGrid)" />
                {/* Baseline ECG */}
                <path
                  d="M0 40 L55 40 L68 40 L76 31 L84 40 L92 14 L100 64 L108 26 L116 40 L195 40 L208 40 L216 31 L224 40 L232 14 L240 64 L248 26 L256 40 L360 40"
                  fill="none"
                  stroke="#F7C2CA"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {/* Animated active pulse overlay */}
                <path
                  d="M0 40 L55 40 L68 40 L76 31 L84 40 L92 14 L100 64 L108 26 L116 40 L195 40 L208 40 L216 31 L224 40 L232 14 L240 64 L248 26 L256 40 L360 40"
                  fill="none"
                  stroke="#EF1F4A"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className={liveSync ? 'animate-ecg-flow' : ''}
                />
              </svg>
            </div>

            {/* HRV & SpO2 sub-metrics */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-[#FCF7F7] border border-[#F4E7E8] p-3.5 flex items-center justify-between">
                <div>
                  <p className="text-xs text-[#6E6062]">Heart Rate Var.</p>
                  <p className="text-xl font-extrabold text-[#1D1819] tabular-nums mt-0.5">
                    {data.hrv} <span className="text-xs font-medium text-[#6E6062]">ms</span>
                  </p>
                </div>
                <div className="w-9 h-9 rounded-full bg-white border border-[#F0DFE0] flex items-center justify-center text-[#AD1024]">
                  <Heart className="w-4 h-4" />
                </div>
              </div>

              <div className="rounded-2xl bg-[#FCF7F7] border border-[#F4E7E8] p-3.5 flex items-center justify-between">
                <div>
                  <p className="text-xs text-[#6E6062]">Blood Oxygen</p>
                  <p className="text-xl font-extrabold text-[#1D1819] tabular-nums mt-0.5">
                    {data.spo2} <span className="text-xs font-medium text-[#6E6062]">%</span>
                  </p>
                </div>
                <div className="w-9 h-9 rounded-full bg-white border border-[#F0DFE0] flex items-center justify-center text-[#AD1024]">
                  <Activity className="w-4 h-4" />
                </div>
              </div>
            </div>
          </section>

          {/* 24h Biometric Trends */}
          <section className="rounded-3xl bg-white border border-[#F2E4E5] shadow-[0_6px_24px_rgba(173,16,36,0.04)] p-6">
            <div className="flex items-start justify-between gap-3 mb-4">
              <div>
                <h2 className="text-base font-bold text-[#1D1819]">24h Biometric Trends</h2>
                <p className="text-xs text-[#6E6062]">Heart rate curve &amp; overnight dip</p>
              </div>
              <span className="text-xs font-bold text-[#AD1024] bg-[#FDF1F2] px-3 py-1 rounded-lg tabular-nums">
                Avg {data.avgBpm} BPM
              </span>
            </div>

            <div className="relative">
              <svg viewBox="0 0 320 142" className="w-full h-44">
                <defs>
                  <linearGradient id="hrCurveGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#AD1024" stopOpacity="0.22" />
                    <stop offset="100%" stopColor="#AD1024" stopOpacity="0.02" />
                  </linearGradient>
                </defs>

                {/* Deep sleep shaded band */}
                <rect x="44" y="14" width="66" height="108" rx="10" fill="#F8F3F3" />
                <text x="77" y="30" textAnchor="middle" className="text-[9px] font-bold fill-[#6E6062]">
                  DEEP SLEEP
                </text>

                <path d={smoothArea} fill="url(#hrCurveGrad)" />
                <path
                  d={smoothLine}
                  fill="none"
                  stroke="#AD1024"
                  strokeWidth="3"
                  strokeLinecap="round"
                />

                {/* Highlight Low & Peak points */}
                <circle cx={curveCoords[2].x} cy={curveCoords[2].y} r="4.5" fill="#AD1024" />
                <text
                  x={curveCoords[2].x}
                  y={curveCoords[2].y + 15}
                  textAnchor="middle"
                  className="text-[10px] font-bold fill-[#AD1024]"
                >
                  {data.lowPoint}
                </text>

                <circle cx={curveCoords[6].x} cy={curveCoords[6].y} r="4.5" fill="#AD1024" />
                <text
                  x={curveCoords[6].x}
                  y={curveCoords[6].y - 9}
                  textAnchor="middle"
                  className="text-[10px] font-bold fill-[#AD1024]"
                >
                  {data.highPoint}
                </text>

                {data.labels.map((lbl, idx) => {
                  const lx = 14 + (idx * 292) / (data.labels.length - 1);
                  return (
                    <text
                      key={lbl}
                      x={lx}
                      y="138"
                      textAnchor="middle"
                      className="text-[10px] fill-[#6E6062]"
                    >
                      {lbl}
                    </text>
                  );
                })}
              </svg>
            </div>
          </section>
        </div>

        {/* Right Column (5 cols) */}
        <div className="lg:col-span-5 space-y-5">
          {/* BP & Basal Temp */}
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-3xl bg-white border border-[#F2E4E5] p-5 shadow-2xs">
              <p className="text-[11px] font-bold uppercase tracking-wider text-[#6E6062]">
                Blood Pressure
              </p>
              <p className="mt-2 text-2xl font-extrabold text-[#AD1024] tabular-nums">{data.bp}</p>
              <p className="text-xs text-[#6E6062] mt-0.5">mmHg · Resting</p>
              <div className="mt-3 text-center py-1.5 rounded-xl bg-[#FDF1F2] text-[11px] font-bold text-[#AD1024]">
                Optimal Target
              </div>
            </div>

            <div className="rounded-3xl bg-white border border-[#F2E4E5] p-5 shadow-2xs">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#6E6062]">
                  Basal Temp
                </p>
                <Thermometer className="w-4 h-4 text-[#AD1024]" />
              </div>
              <p className="mt-2 text-2xl font-extrabold text-[#1D1819] tabular-nums">
                {data.temp}
                <span className="text-base text-[#AD1024] ml-0.5">°F</span>
              </p>
              <p className="text-xs text-[#6E6062] mt-0.5">Skin sensor sync</p>
              <div className="mt-3 text-center py-1.5 rounded-xl bg-[#FCF7F7] border border-[#F0E3E4] text-[11px] font-semibold text-[#1D1819]">
                Baseline Stable
              </div>
            </div>
          </div>

          {/* Stress Balance */}
          <section className="rounded-3xl bg-white border border-[#F2E4E5] p-5 shadow-2xs">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#FDF1F2] text-[#AD1024] flex items-center justify-center">
                  <Activity className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-[#1D1819]">Stress Balance</h3>
                  <p className="text-xs text-[#6E6062]">Autonomic nervous response</p>
                </div>
              </div>
              <span className="text-xl font-extrabold text-[#AD1024] tabular-nums">
                {activeStress}
                <span className="text-xs font-medium text-[#6E6062]">/100</span>
              </span>
            </div>

            <div className="mt-4">
              <input
                type="range"
                min={5}
                max={95}
                value={activeStress}
                onChange={(e) => setStressValue(Number(e.target.value))}
                aria-label="Simulate autonomic stress balance"
                className="w-full accent-[#AD1024] cursor-pointer"
              />
              <div className="mt-1.5 flex items-center justify-between text-xs">
                <span className="font-semibold text-[#AD1024]">
                  {activeStress < 40
                    ? 'Rest & Digest Mode'
                    : activeStress < 70
                      ? 'Balanced Focus'
                      : 'Elevated Sympathetic'}
                </span>
                <span className="text-[#6E6062]">
                  {activeStress < 40 ? 'High Parasympathetic' : 'Adaptive Load'}
                </span>
              </div>
            </div>
          </section>

          {/* Respiratory Rate */}
          <section className="rounded-3xl bg-white border border-[#F2E4E5] p-5 flex items-center justify-between gap-3 shadow-2xs">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#FDF1F2] text-[#AD1024] flex items-center justify-center">
                <Wind className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#1D1819]">Respiratory Rate</h3>
                <p className="text-xs text-[#6E6062]">Smooth rhythmic cadence</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xl font-extrabold text-[#AD1024] tabular-nums">{data.respRate}</p>
              <p className="text-[11px] text-[#6E6062]">breaths/min</p>
            </div>
          </section>

          {/* Dr. Vitali Smart Telemetry Insight */}
          <section className="rounded-3xl bg-[#FDF2F3] border border-[#F4DCDF] p-5">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-full bg-white border border-[#F2DCDE] text-[#AD1024] flex items-center justify-center shrink-0">
                <Brain className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#1D1819]">
                  Dr. Vitali Smart Telemetry Insight
                </h3>
                <p className="mt-1.5 text-xs text-[#544749] leading-relaxed">{data.insight}</p>
              </div>
            </div>
          </section>

          {/* Export Clinical PDF Health Report */}
          <button
            type="button"
            onClick={() => onOpenClinicalReport(range)}
            className="w-full min-h-[48px] px-5 py-3 rounded-2xl bg-[#AD1024] hover:bg-[#930C1E] active:scale-[0.99] text-white text-sm font-bold flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(173,16,36,0.22)] transition-all cursor-pointer"
          >
            <FileDown className="w-4 h-4" />
            <span>Export Clinical PDF Health Report</span>
          </button>
        </div>
      </div>
    </div>
  );
};
