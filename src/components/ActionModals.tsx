import React, { useEffect, useState } from 'react';
import { X, Check, Play, Pause, RotateCcw, Printer, Download, ScanBarcode, Camera } from 'lucide-react';
import {
  MealEntry,
  MealSlot,
  TelemetryRange,
  UserProfileStats,
} from '../types/vitali';
import { QUICK_FOOD_PRESETS, TELEMETRY_DATASETS } from '../data/initialData';

// 1. Meal Logger / Editor Modal
interface MealModalProps {
  open: boolean;
  initialMode: 'search' | 'barcode' | 'snap' | 'custom';
  editingMeal: MealEntry | null;
  onClose: () => void;
  onSaveMeal: (meal: Omit<MealEntry, 'id'>, existingId?: string) => void;
}

export const MealModal: React.FC<MealModalProps> = ({
  open,
  initialMode,
  editingMeal,
  onClose,
  onSaveMeal,
}) => {
  const [mode, setMode] = useState(initialMode);
  const [slot, setSlot] = useState<MealSlot>('Snack');
  const [title, setTitle] = useState('');
  const [subtitle, setSubtitle] = useState('');
  const [kcal, setKcal] = useState(320);
  const [protein, setProtein] = useState(22);
  const [carbs, setCarbs] = useState(30);
  const [fats, setFats] = useState(12);
  const [query, setQuery] = useState('');

  useEffect(() => {
    setMode(initialMode);
    if (editingMeal) {
      setSlot(editingMeal.slot);
      setTitle(editingMeal.title);
      setSubtitle(editingMeal.subtitle);
      setKcal(editingMeal.kcal);
      setProtein(editingMeal.protein);
      setCarbs(editingMeal.carbs);
      setFats(editingMeal.fats);
    } else {
      setSlot('Snack');
      setTitle('');
      setSubtitle('');
      setKcal(340);
      setProtein(24);
      setCarbs(32);
      setFats(11);
    }
  }, [open, initialMode, editingMeal]);

  if (!open) return null;

  const filteredPresets = QUICK_FOOD_PRESETS.filter(
    (p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.subtitle.toLowerCase().includes(query.toLowerCase())
  );

  const handleSubmitCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSaveMeal(
      {
        slot,
        time: editingMeal ? editingMeal.time : 'Just now',
        title: title.trim(),
        subtitle: subtitle.trim() || 'Fresh whole-food nutrition',
        kcal: Number(kcal) || 0,
        protein: Number(protein) || 0,
        carbs: Number(carbs) || 0,
        fats: Number(fats) || 0,
        tag: 'Balanced',
        confirmed: true,
        artType: editingMeal?.artType ?? 'custom-bowl',
      },
      editingMeal?.id
    );
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1D1819]/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl bg-white border border-[#F2E4E5] shadow-2xl p-6 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-extrabold text-[#1D1819]">
            {editingMeal ? 'Edit Planned Meal' : 'Log Nourishment'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full hover:bg-[#FDF1F2] flex items-center justify-center text-[#6E6062] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {!editingMeal && (
          <div className="grid grid-cols-4 gap-1.5 p-1 rounded-xl bg-[#FCF7F7] border border-[#F2E4E5] mb-5">
            {(['search', 'snap', 'barcode', 'custom'] as const).map((m) => (
              <button
                key={m}
                type="button"
                onClick={() => setMode(m)}
                className={`py-2 rounded-lg text-xs font-bold capitalize cursor-pointer transition-colors ${
                  mode === m ? 'bg-[#AD1024] text-white' : 'text-[#6E6062] hover:text-[#1D1819]'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        )}

        {(mode === 'barcode' || mode === 'snap') && !editingMeal ? (
          <div className="space-y-4">
            <div className="rounded-2xl bg-[#FCF7F7] border-2 border-dashed border-[#E6C7CB] p-6 text-center">
              {mode === 'barcode' ? (
                <ScanBarcode className="w-10 h-10 text-[#AD1024] mx-auto mb-2" />
              ) : (
                <Camera className="w-10 h-10 text-[#AD1024] mx-auto mb-2" />
              )}
              <p className="text-sm font-bold text-[#1D1819]">
                {mode === 'barcode' ? 'Quick Barcode Lookup' : 'Instant Meal Snap Preset'}
              </p>
              <p className="text-xs text-[#6E6062] mt-1">
                Pick a recognized whole-food item below or switch to Custom to type your own macros.
              </p>
            </div>
            <div className="space-y-2">
              {QUICK_FOOD_PRESETS.map((preset) => (
                <button
                  key={preset.title}
                  type="button"
                  onClick={() => {
                    onSaveMeal({
                      slot,
                      time: 'Just now',
                      ...preset,
                      confirmed: true,
                    });
                    onClose();
                  }}
                  className="w-full p-3.5 rounded-2xl border border-[#F2E4E5] hover:border-[#AD1024] bg-white text-left flex items-center justify-between gap-3 cursor-pointer transition-colors"
                >
                  <div>
                    <p className="text-sm font-bold text-[#1D1819]">{preset.title}</p>
                    <p className="text-xs text-[#6E6062]">{preset.subtitle}</p>
                  </div>
                  <span className="text-xs font-bold text-[#AD1024] shrink-0 tabular-nums">
                    +{preset.kcal} kcal
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : mode === 'search' && !editingMeal ? (
          <div className="space-y-4">
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search healthy foods (e.g. Matcha, Salmon, Chickpea)..."
              className="w-full px-4 py-2.5 rounded-xl border border-[#E8D7D9] text-sm focus:outline-none focus:ring-2 focus:ring-[#AD1024]"
            />
            <div className="space-y-2">
              {filteredPresets.map((preset) => (
                <button
                  key={preset.title}
                  type="button"
                  onClick={() => {
                    onSaveMeal({
                      slot,
                      time: 'Just now',
                      ...preset,
                      confirmed: true,
                    });
                    onClose();
                  }}
                  className="w-full p-3.5 rounded-2xl border border-[#F2E4E5] hover:border-[#AD1024] bg-white text-left flex items-center justify-between gap-3 cursor-pointer transition-colors"
                >
                  <div>
                    <p className="text-sm font-bold text-[#1D1819]">{preset.title}</p>
                    <p className="text-xs text-[#6E6062]">
                      {preset.protein}g P · {preset.carbs}g C · {preset.fats}g F
                    </p>
                  </div>
                  <span className="text-xs font-bold text-[#AD1024] shrink-0 tabular-nums">
                    {preset.kcal} kcal
                  </span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmitCustom} className="space-y-4">
            <div className="grid grid-cols-4 gap-2">
              {(['Breakfast', 'Lunch', 'Snack', 'Dinner'] as MealSlot[]).map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSlot(s)}
                  className={`py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                    slot === s
                      ? 'bg-[#FDF1F2] border-[#AD1024] text-[#AD1024]'
                      : 'border-[#EFE4E5] text-[#6E6062]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#6E6062] mb-1">Meal Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Berry Chia Parfait"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8D7D9] text-sm focus:outline-none focus:ring-2 focus:ring-[#AD1024]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#6E6062] mb-1">Ingredients</label>
              <input
                type="text"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                placeholder="e.g. Organic berries, hemp seeds, almond butter"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8D7D9] text-sm focus:outline-none focus:ring-2 focus:ring-[#AD1024]"
              />
            </div>

            <div className="grid grid-cols-4 gap-2.5">
              <div>
                <label className="block text-[11px] font-semibold text-[#6E6062] mb-1">Kcal</label>
                <input
                  type="number"
                  min={0}
                  value={kcal}
                  onChange={(e) => setKcal(Number(e.target.value))}
                  className="w-full px-2.5 py-2 rounded-xl border border-[#E8D7D9] text-sm tabular-nums"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#6E6062] mb-1">Protein (g)</label>
                <input
                  type="number"
                  min={0}
                  value={protein}
                  onChange={(e) => setProtein(Number(e.target.value))}
                  className="w-full px-2.5 py-2 rounded-xl border border-[#E8D7D9] text-sm tabular-nums"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#6E6062] mb-1">Carbs (g)</label>
                <input
                  type="number"
                  min={0}
                  value={carbs}
                  onChange={(e) => setCarbs(Number(e.target.value))}
                  className="w-full px-2.5 py-2 rounded-xl border border-[#E8D7D9] text-sm tabular-nums"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-[#6E6062] mb-1">Fats (g)</label>
                <input
                  type="number"
                  min={0}
                  value={fats}
                  onChange={(e) => setFats(Number(e.target.value))}
                  className="w-full px-2.5 py-2 rounded-xl border border-[#E8D7D9] text-sm tabular-nums"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full min-h-[46px] rounded-2xl bg-[#AD1024] hover:bg-[#930C1E] text-white text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Check className="w-4 h-4" />
              <span>{editingMeal ? 'Update & Log Meal' : 'Add to Journal'}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

// 2. Log Activity Modal
interface ActivityModalProps {
  open: boolean;
  onClose: () => void;
  onAddActivity: (title: string, durationMins: number, kcal: number, category: 'mindful' | 'cardio' | 'strength') => void;
}

export const ActivityModal: React.FC<ActivityModalProps> = ({ open, onClose, onAddActivity }) => {
  const [title, setTitle] = useState('Evening Power Walk');
  const [durationMins, setDurationMins] = useState(25);
  const [kcal, setKcal] = useState(145);
  const [category, setCategory] = useState<'mindful' | 'cardio' | 'strength'>('cardio');

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAddActivity(title.trim(), Math.max(1, durationMins), Math.max(0, kcal), category);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1D1819]/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl bg-white border border-[#F2E4E5] shadow-2xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-extrabold text-[#1D1819]">Log Movement Session</h2>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full hover:bg-[#FDF1F2] flex items-center justify-center text-[#6E6062] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-3 gap-2">
            {(['cardio', 'mindful', 'strength'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`py-2 rounded-xl text-xs font-bold capitalize border cursor-pointer ${
                  category === cat
                    ? 'bg-[#FDF1F2] border-[#AD1024] text-[#AD1024]'
                    : 'border-[#EFE4E5] text-[#6E6062]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#6E6062] mb-1">Session Name</label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8D7D9] text-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#6E6062] mb-1">Duration (mins)</label>
              <input
                type="number"
                min={1}
                value={durationMins}
                onChange={(e) => setDurationMins(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8D7D9] text-sm tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#6E6062] mb-1">Burn (kcal)</label>
              <input
                type="number"
                min={0}
                value={kcal}
                onChange={(e) => setKcal(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8D7D9] text-sm tabular-nums"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full min-h-[46px] rounded-2xl bg-[#AD1024] hover:bg-[#930C1E] text-white text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
          >
            <Check className="w-4 h-4" />
            <span>Save Activity</span>
          </button>
        </form>
      </div>
    </div>
  );
};

// 3. Guided Session / Breathing Timer Modal
interface TimerModalProps {
  session: { title: string; mins: number; kcal: number; mode: 'workout' | 'breathing' } | null;
  onClose: () => void;
  onComplete: (title: string, mins: number, kcal: number, mode: 'workout' | 'breathing') => void;
}

export const TimerModal: React.FC<TimerModalProps> = ({ session, onClose, onComplete }) => {
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    if (session) {
      setSecondsLeft(session.mins * 60);
      setRunning(true);
    }
  }, [session]);

  useEffect(() => {
    if (!session || !running) return;
    const t = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(t);
  }, [session, running]);

  if (!session) return null;

  const minsDisplay = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secsDisplay = String(secondsLeft % 60).padStart(2, '0');
  const breathPhase =
    session.mode === 'breathing'
      ? (secondsLeft % 12) >= 8
        ? 'Inhale gently (4s)'
        : (secondsLeft % 12) >= 4
          ? 'Hold softly (4s)'
          : 'Exhale slowly (4s)'
      : 'Maintain steady rhythmic posture';

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1D1819]/50 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-3xl bg-white border border-[#F2E4E5] shadow-2xl p-6 text-center"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-[#FDF1F2] flex items-center justify-center text-[#6E6062] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <p className="text-xs font-bold uppercase tracking-wider text-[#AD1024]">
          {session.mode === 'breathing' ? 'Mindful Micro-Ritual' : 'Guided Flow'}
        </p>
        <h2 className="text-xl font-extrabold text-[#1D1819] mt-1">{session.title}</h2>

        <div className="my-6 mx-auto w-40 h-40 rounded-full bg-[#FDF1F2] border-4 border-[#AD1024]/25 flex flex-col items-center justify-center">
          <span className="text-4xl font-extrabold text-[#AD1024] font-mono-num">
            {minsDisplay}:{secsDisplay}
          </span>
          <span className="text-xs text-[#6E6062] mt-1">{breathPhase}</span>
        </div>

        <div className="flex items-center justify-center gap-3 mb-5">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="min-h-[42px] px-5 rounded-xl bg-[#FCF7F7] border border-[#F0DFE0] text-xs font-bold text-[#1D1819] flex items-center gap-1.5 cursor-pointer"
          >
            {running ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
            <span>{running ? 'Pause' : 'Resume'}</span>
          </button>
          <button
            type="button"
            onClick={() => setSecondsLeft(session.mins * 60)}
            className="min-h-[42px] px-4 rounded-xl bg-[#FCF7F7] border border-[#F0DFE0] text-xs font-bold text-[#6E6062] flex items-center gap-1.5 cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Reset</span>
          </button>
        </div>

        <button
          type="button"
          onClick={() => {
            onComplete(session.title, session.mins, session.kcal, session.mode);
            onClose();
          }}
          className="w-full min-h-[46px] rounded-2xl bg-[#AD1024] hover:bg-[#930C1E] text-white text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
        >
          <Check className="w-4 h-4" />
          <span>Complete &amp; Log Session</span>
        </button>
      </div>
    </div>
  );
};

// 4. Clinical Report Modal
interface ClinicalReportModalProps {
  range: TelemetryRange | null;
  profile: UserProfileStats;
  onClose: () => void;
}

export const ClinicalReportModal: React.FC<ClinicalReportModalProps> = ({
  range,
  profile,
  onClose,
}) => {
  if (!range) return null;
  const t = TELEMETRY_DATASETS[range];

  const handleDownloadText = () => {
    const content = [
      `VITALI CLINICAL TELEMETRY SUMMARY (${range.toUpperCase()})`,
      `Patient: ${profile.name} (Age ${profile.age})`,
      `Date: October 24, 2026`,
      `---------------------------------------------`,
      `Resting Heart Rate: ${t.bpm} BPM (${t.restingQuality})`,
      `Heart Rate Variability: ${t.hrv} ms`,
      `Blood Oxygen (SpO2): ${t.spo2}%`,
      `Blood Pressure: ${t.bp} mmHg`,
      `Basal Temperature: ${t.temp} F`,
      `Respiratory Rate: ${t.respRate} breaths/min`,
      `Autonomic Stress Balance: ${t.stress}/100`,
      `---------------------------------------------`,
      `Clinical Insight: ${t.insight}`,
    ].join('\n');

    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vitali-telemetry-${range.toLowerCase()}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1D1819]/45 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-3xl bg-white border border-[#F2E4E5] shadow-2xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#AD1024]">
              Clinical Telemetry Report · {range}
            </p>
            <h2 className="text-lg font-extrabold text-[#1D1819]">{profile.name}</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full hover:bg-[#FDF1F2] flex items-center justify-center text-[#6E6062] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="rounded-2xl bg-[#FCF7F7] border border-[#F2E4E5] p-4 grid grid-cols-2 gap-3 text-xs tabular-nums">
          <div>
            <span className="text-[#6E6062]">Resting Pulse</span>
            <p className="font-bold text-[#1D1819] text-sm">{t.bpm} BPM · Sinus</p>
          </div>
          <div>
            <span className="text-[#6E6062]">HRV / SpO2</span>
            <p className="font-bold text-[#1D1819] text-sm">
              {t.hrv} ms / {t.spo2}%
            </p>
          </div>
          <div>
            <span className="text-[#6E6062]">Blood Pressure</span>
            <p className="font-bold text-[#1D1819] text-sm">{t.bp} mmHg</p>
          </div>
          <div>
            <span className="text-[#6E6062]">Basal Temp / Resp</span>
            <p className="font-bold text-[#1D1819] text-sm">
              {t.temp}°F · {t.respRate} br/min
            </p>
          </div>
        </div>

        <p className="mt-4 text-xs text-[#544749] leading-relaxed bg-[#FDF2F3] p-3.5 rounded-2xl border border-[#F4DCDF]">
          {t.insight}
        </p>

        <div className="mt-5 grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => window.print()}
            className="min-h-[44px] rounded-2xl border border-[#E8D7D9] hover:bg-[#FCF7F7] text-xs font-bold text-[#1D1819] flex items-center justify-center gap-2 cursor-pointer"
          >
            <Printer className="w-4 h-4 text-[#AD1024]" />
            <span>Print / Save PDF</span>
          </button>
          <button
            type="button"
            onClick={handleDownloadText}
            className="min-h-[44px] rounded-2xl bg-[#AD1024] hover:bg-[#930C1E] text-white text-xs font-bold flex items-center justify-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4" />
            <span>Download Summary</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// 5. Edit Body Stats Modal
interface EditStatsModalProps {
  open: boolean;
  profile: UserProfileStats;
  onClose: () => void;
  onSave: (weightLbs: number, targetLbs: number, nutritionalPlan: string) => void;
}

export const EditStatsModal: React.FC<EditStatsModalProps> = ({
  open,
  profile,
  onClose,
  onSave,
}) => {
  const [weight, setWeight] = useState(profile.weightLbs);
  const [target, setTarget] = useState(profile.targetLbs);
  const [plan, setPlan] = useState(profile.nutritionalPlan);

  useEffect(() => {
    setWeight(profile.weightLbs);
    setTarget(profile.targetLbs);
    setPlan(profile.nutritionalPlan);
  }, [open, profile]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1D1819]/45 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-3xl bg-white border border-[#F2E4E5] shadow-2xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-extrabold text-[#1D1819]">Update Wellness Baseline</h2>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full hover:bg-[#FDF1F2] flex items-center justify-center text-[#6E6062] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSave(weight, target, plan);
            onClose();
          }}
          className="space-y-4"
        >
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-[#6E6062] mb-1">
                Current Weight (lbs)
              </label>
              <input
                type="number"
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8D7D9] text-sm tabular-nums"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#6E6062] mb-1">
                Target Weight (lbs)
              </label>
              <input
                type="number"
                value={target}
                onChange={(e) => setTarget(Number(e.target.value))}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8D7D9] text-sm tabular-nums"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-[#6E6062] mb-1">
              Nutritional Plan
            </label>
            <select
              value={plan}
              onChange={(e) => setPlan(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#E8D7D9] text-sm bg-white"
            >
              <option>Mediterranean Pescatarian</option>
              <option>High-Protein Whole Foods</option>
              <option>Plant-Forward Anti-Inflammatory</option>
              <option>Balanced Performance</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full min-h-[46px] rounded-2xl bg-[#AD1024] hover:bg-[#930C1E] text-white text-sm font-bold cursor-pointer"
          >
            Save Changes
          </button>
        </form>
      </div>
    </div>
  );
};

// 6. Vault Detail Modal
interface VaultModalProps {
  item: 'privacy' | 'affirmations' | 'nutrition' | 'medical' | null;
  profile: UserProfileStats;
  onClose: () => void;
}

export const VaultModal: React.FC<VaultModalProps> = ({ item, profile, onClose }) => {
  if (!item) return null;

  const details = {
    privacy: {
      title: 'Biometric Privacy Vault',
      body: 'All ECG waveforms, sleep cycles, and glucose trends are encrypted locally before syncing. Only your verified devices hold decryption keys.',
      meta: 'AES-256 · Zero-Knowledge Architecture',
    },
    affirmations: {
      title: 'Mindful Affirmations',
      body: `Scheduled daily at ${profile.affirmationTime}: "My body moves with strength, ease, and quiet confidence today."`,
      meta: 'Morning Delivery Enabled',
    },
    nutrition: {
      title: 'Nutritional Plan',
      body: `Active Protocol: ${profile.nutritionalPlan}. Emphasizes omega-3 rich wild seafood, fermented gut foods, and 130g daily protein.`,
      meta: '2,100 kcal Daily Target',
    },
    medical: {
      title: 'Emergency Medical ID',
      body: `Name: ${profile.name} · Age ${profile.age} · Blood Type: O+ · Allergies: None reported · Emergency Contact: Claire Lin`,
      meta: 'Accessible from Lock Screen',
    },
  }[item];

  return (
    <div
      className="fixed inset-0 z-50 bg-[#1D1819]/45 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-sm rounded-3xl bg-white border border-[#F2E4E5] shadow-2xl p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-extrabold text-[#1D1819]">{details.title}</h2>
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full hover:bg-[#FDF1F2] flex items-center justify-center text-[#6E6062] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <p className="text-xs font-semibold text-[#AD1024] mb-2">{details.meta}</p>
        <p className="text-sm text-[#544749] leading-relaxed">{details.body}</p>
        <button
          type="button"
          onClick={onClose}
          className="mt-5 w-full min-h-[42px] rounded-2xl bg-[#AD1024] text-white text-xs font-bold cursor-pointer"
        >
          Done
        </button>
      </div>
    </div>
  );
};
