import React from 'react';
import {
  ScanBarcode,
  Camera,
  Search,
  Droplets,
  Plus,
  Check,
  Sparkles,
  Pencil,
  Trash2,
} from 'lucide-react';
import { MealEntry, MicronutrientItem } from '../../types/vitali';
import { MealIllustration } from '../Artworks';

interface NutritionViewProps {
  selectedDay: string;
  onSelectDay: (day: string) => void;
  meals: MealEntry[];
  waterMl: number;
  waterTargetMl: number;
  micronutrients: MicronutrientItem[];
  onAddWater: (ml: number) => void;
  onToggleMicronutrient: (id: string) => void;
  onConfirmMeal: (id: string) => void;
  onRemoveMeal: (id: string) => void;
  onOpenMealModal: (mode?: 'search' | 'barcode' | 'snap' | 'custom', editMeal?: MealEntry) => void;
}

const WEEKDAYS = ['M', 'T', 'W', 'T2', 'F'];

export const NutritionView: React.FC<NutritionViewProps> = ({
  selectedDay,
  onSelectDay,
  meals,
  waterMl,
  waterTargetMl,
  micronutrients,
  onAddWater,
  onToggleMicronutrient,
  onConfirmMeal,
  onRemoveMeal,
  onOpenMealModal,
}) => {
  const confirmedMeals = meals.filter((m) => m.confirmed);
  const totalKcal = confirmedMeals.reduce((acc, m) => acc + m.kcal, 0);
  const totalProtein = confirmedMeals.reduce((acc, m) => acc + m.protein, 0);
  const totalCarbs = confirmedMeals.reduce((acc, m) => acc + m.carbs, 0);
  const totalFats = confirmedMeals.reduce((acc, m) => acc + m.fats, 0);

  const targetKcal = 2100;
  const targetProtein = 130;
  const targetCarbs = 210;
  const targetFats = 65;

  const kcalLeft = Math.max(0, targetKcal - totalKcal);
  const kcalPct = Math.min(1, totalKcal / targetKcal);

  const ringR = 54;
  const ringC = 2 * Math.PI * ringR;
  const ringOffset = ringC - kcalPct * ringC;

  const waterPct = Math.min(100, Math.round((waterMl / waterTargetMl) * 100));
  const metMicros = micronutrients.filter((m) => m.met).length;
  const proteinGap = Math.max(0, targetProtein - totalProtein);

  const renderMacroMiniRing = (
    label: string,
    val: number,
    goal: number
  ) => {
    const pct = Math.min(100, Math.round((val / goal) * 100));
    const r = 18;
    const c = 2 * Math.PI * r;
    const offset = c - (pct / 100) * c;

    return (
      <div className="rounded-2xl bg-[#FCF7F7] border border-[#F3E6E7] p-3 flex flex-col items-center text-center">
        <div className="relative w-12 h-12 flex items-center justify-center">
          <svg className="w-full h-full -rotate-90" viewBox="0 0 44 44">
            <circle cx="22" cy="22" r={r} fill="none" stroke="#F6E1E4" strokeWidth="4" />
            <circle
              cx="22"
              cy="22"
              r={r}
              fill="none"
              stroke="#AD1024"
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={c}
              strokeDashoffset={offset}
              className="transition-all duration-300"
            />
          </svg>
          <span className="absolute text-[11px] font-extrabold text-[#AD1024] tabular-nums">
            {pct}%
          </span>
        </div>
        <p className="mt-1.5 text-xs text-[#6E6062] font-medium">{label}</p>
        <p className="text-xs font-bold text-[#1D1819] tabular-nums">
          {val}g <span className="font-normal text-[#6E6062]">/ {goal}g</span>
        </p>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header & Weekday Selector */}
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#1D1819]">
            Nourish Journal
          </h1>
          <p className="text-xs sm:text-sm text-[#6E6062] mt-0.5">
            Today, Oct 24 · Glowing Energy
          </p>
        </div>

        <div className="flex items-center gap-1.5 bg-white border border-[#F2E4E5] rounded-2xl p-1 self-start sm:self-auto">
          {WEEKDAYS.map((day) => {
            const label = day === 'T2' ? 'T' : day;
            const key = day === 'T2' ? 'T' : day;
            const isSelected =
              (selectedDay === 'T' && day === 'T2') ||
              (selectedDay !== 'T' && selectedDay === key && day !== 'T2');
            return (
              <button
                key={day}
                type="button"
                onClick={() => onSelectDay(key)}
                className={`w-9 h-9 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-[#AD1024] text-white shadow-xs'
                    : 'text-[#6E6062] hover:bg-[#FDF2F3] hover:text-[#1D1819]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column (5 cols on desktop) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Daily Fuel & Macros */}
          <section className="rounded-3xl bg-white border border-[#F2E4E5] shadow-[0_6px_24px_rgba(173,16,36,0.04)] p-6">
            <div className="flex items-center justify-between gap-3 mb-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#6E6062]">
                Daily Fuel &amp; Macros
              </span>
              <span className="text-xs font-bold text-[#AD1024] bg-[#FDF1F2] px-3 py-1 rounded-lg">
                {kcalLeft === 0 ? 'Target Reached' : 'On Track'}
              </span>
            </div>

            <div className="flex flex-col items-center py-2">
              <div className="relative w-44 h-44 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90" viewBox="0 0 132 132">
                  <circle
                    cx="66"
                    cy="66"
                    r={ringR}
                    fill="none"
                    stroke="#F6EAEB"
                    strokeWidth="11"
                  />
                  <circle
                    cx="66"
                    cy="66"
                    r={ringR}
                    fill="none"
                    stroke="#AD1024"
                    strokeWidth="11"
                    strokeLinecap="round"
                    strokeDasharray={ringC}
                    strokeDashoffset={ringOffset}
                    className="transition-all duration-500"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-3xl font-extrabold text-[#1D1819] tabular-nums leading-none">
                    {totalKcal.toLocaleString()}
                  </span>
                  <span className="text-xs text-[#6E6062] mt-1 tabular-nums">
                    / {targetKcal.toLocaleString()} kcal consumed
                  </span>
                  <span className="mt-2 text-[11px] font-bold text-[#AD1024] bg-[#FDF1F2] px-2.5 py-0.5 rounded-md tabular-nums">
                    {kcalLeft} kcal left
                  </span>
                </div>
              </div>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2.5">
              {renderMacroMiniRing('Protein', totalProtein, targetProtein)}
              {renderMacroMiniRing('Carbs', totalCarbs, targetCarbs)}
              {renderMacroMiniRing('Fats', totalFats, targetFats)}
            </div>
          </section>

          {/* Meal Capture Bar */}
          <div className="grid grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={() => onOpenMealModal('barcode')}
              className="min-h-[46px] px-3 rounded-2xl bg-white border border-[#F2E4E5] hover:border-[#AD1024]/40 text-xs font-semibold text-[#1D1819] flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer transition-colors"
            >
              <ScanBarcode className="w-4 h-4 text-[#AD1024]" />
              <span>Barcode</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenMealModal('snap')}
              className="min-h-[46px] px-3 rounded-2xl bg-[#AD1024] hover:bg-[#930C1E] text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-sm cursor-pointer transition-colors"
            >
              <Camera className="w-4 h-4" />
              <span>Snap Meal</span>
            </button>
            <button
              type="button"
              onClick={() => onOpenMealModal('search')}
              className="min-h-[46px] px-3 rounded-2xl bg-white border border-[#F2E4E5] hover:border-[#AD1024]/40 text-xs font-semibold text-[#1D1819] flex items-center justify-center gap-1.5 shadow-2xs cursor-pointer transition-colors"
            >
              <Search className="w-4 h-4 text-[#AD1024]" />
              <span>Search</span>
            </button>
          </div>

          {/* Hydration Oasis */}
          <section className="rounded-3xl bg-white border border-[#F2E4E5] shadow-[0_6px_24px_rgba(173,16,36,0.04)] p-6">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#FDF1F2] text-[#AD1024] flex items-center justify-center">
                  <Droplets className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#1D1819]">Hydration Oasis</h2>
                  <p className="text-xs text-[#6E6062]">Optimal skin &amp; body glow</p>
                </div>
              </div>
              <span className="text-xs font-bold text-[#AD1024] bg-[#FDF1F2] px-2.5 py-1 rounded-lg tabular-nums">
                {waterPct}%
              </span>
            </div>

            <div className="mt-4 rounded-2xl bg-[#FCF7F7] border border-[#F4E7E8] p-4">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-[#6E6062]">
                  Daily Target: {(waterTargetMl / 1000).toFixed(1)}L
                </span>
                <span className="text-base font-extrabold text-[#AD1024] tabular-nums">
                  {(waterMl / 1000).toFixed(2)}L
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-[#F3DEE0] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#EF1F4A] to-[#AD1024] transition-all duration-300"
                  style={{ width: `${waterPct}%` }}
                />
              </div>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => onAddWater(250)}
                className="min-h-[54px] p-2 rounded-2xl bg-[#FCF7F7] hover:bg-[#FDF1F2] border border-[#F2E4E5] flex flex-col items-center justify-center transition-colors cursor-pointer"
              >
                <span className="text-xs font-bold text-[#1D1819] tabular-nums">+250 ml</span>
                <span className="text-[11px] text-[#6E6062]">Glass</span>
              </button>
              <button
                type="button"
                onClick={() => onAddWater(500)}
                className="min-h-[54px] p-2 rounded-2xl bg-[#FCF7F7] hover:bg-[#FDF1F2] border border-[#F2E4E5] flex flex-col items-center justify-center transition-colors cursor-pointer"
              >
                <span className="text-xs font-bold text-[#1D1819] tabular-nums">+500 ml</span>
                <span className="text-[11px] text-[#6E6062]">Flask</span>
              </button>
              <button
                type="button"
                onClick={() => onAddWater(300)}
                className="min-h-[54px] p-2 rounded-2xl bg-[#FCF7F7] hover:bg-[#FDF1F2] border border-[#F2E4E5] flex flex-col items-center justify-center transition-colors cursor-pointer"
              >
                <span className="text-xs font-bold text-[#1D1819]">+Tea / Fizz</span>
                <span className="text-[11px] text-[#6E6062]">Infused</span>
              </button>
            </div>
          </section>
        </div>

        {/* Right Column (7 cols on desktop) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Vital Micronutrients */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs font-bold uppercase tracking-wider text-[#6E6062]">
                Vital Micronutrients
              </h2>
              <span className="text-xs font-bold text-[#AD1024] tabular-nums">
                {metMicros} of {micronutrients.length} Met
              </span>
            </div>

            <div className="flex flex-wrap gap-2.5">
              {micronutrients.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onToggleMicronutrient(item.id)}
                  className={`min-h-[40px] px-3.5 py-2 rounded-2xl border text-xs font-semibold flex items-center gap-2 transition-all cursor-pointer ${
                    item.met
                      ? 'bg-[#FDF1F2] border-[#EABAC2] text-[#AD1024]'
                      : 'bg-white border-[#EAE0E1] text-[#6E6062] hover:border-[#AD1024]/30'
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded-full flex items-center justify-center ${
                      item.met ? 'bg-[#AD1024] text-white' : 'border border-[#C9BCBE]'
                    }`}
                  >
                    {item.met && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                  </span>
                  <span>{item.name}</span>
                  <span className="text-[11px] opacity-75">{item.dosage}</span>
                </button>
              ))}
            </div>
          </section>

          {/* Today's Meals */}
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-base font-bold text-[#1D1819]">Today&apos;s Meals</h2>
              <button
                type="button"
                onClick={() => onOpenMealModal('custom')}
                className="text-xs font-bold text-[#AD1024] hover:underline flex items-center gap-1 cursor-pointer min-h-[36px] px-2"
              >
                <span>Custom Add</span>
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-3.5">
              {meals.map((meal) => {
                if (!meal.confirmed) {
                  return (
                    <div
                      key={meal.id}
                      className="rounded-3xl bg-white border border-[#F2E4E5] p-5 shadow-2xs"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs mb-1.5">
                        <span className="font-bold uppercase tracking-wide text-[#AD1024]">
                          {meal.slot} · {meal.time}
                        </span>
                        <span className="font-semibold text-[#6E6062] tabular-nums">
                          ~{meal.kcal} kcal
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-[#1D1819]">{meal.title}</h3>
                      <p className="text-xs text-[#6E6062] mt-1 tabular-nums">
                        Planned: {meal.protein}g Protein · {meal.carbs}g Carbs · {meal.fats}g Fats
                      </p>

                      <div className="mt-4 flex items-center gap-2.5">
                        <button
                          type="button"
                          onClick={() => onConfirmMeal(meal.id)}
                          className="flex-1 min-h-[44px] px-4 rounded-2xl bg-[#AD1024] hover:bg-[#930C1E] text-white text-xs font-bold flex items-center justify-center gap-2 shadow-sm cursor-pointer transition-colors"
                        >
                          <Check className="w-4 h-4" />
                          <span>Confirm &amp; Log {meal.slot}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenMealModal('custom', meal)}
                          aria-label={`Edit ${meal.title}`}
                          className="min-w-[44px] min-h-[44px] rounded-2xl bg-[#FCF7F7] hover:bg-[#FDF1F2] border border-[#EFE2E3] flex items-center justify-center text-[#6E6062] hover:text-[#1D1819] cursor-pointer transition-colors"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={meal.id}
                    className="rounded-3xl bg-white border border-[#F2E4E5] p-4 shadow-2xs flex items-center gap-4 group"
                  >
                    <MealIllustration type={meal.artType} confirmed={meal.confirmed} />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wide text-[#AD1024]">
                          {meal.slot} · {meal.time}
                        </span>
                        <span className="text-[11px] font-bold text-[#6E6062] bg-[#FCF7F7] px-2 py-0.5 rounded-md">
                          {meal.tag}
                        </span>
                      </div>
                      <h3 className="text-sm sm:text-base font-bold text-[#1D1819] truncate mt-0.5">
                        {meal.title}
                      </h3>
                      <p className="text-xs text-[#6E6062] truncate">{meal.subtitle}</p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-3 text-xs tabular-nums">
                        <span className="font-bold text-[#1D1819]">{meal.kcal} kcal</span>
                        <span className="font-semibold text-[#AD1024]">{meal.protein}g Protein</span>
                        <span className="text-[#6E6062]">{meal.carbs}g Carbs</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveMeal(meal.id)}
                      aria-label={`Remove ${meal.title}`}
                      className="opacity-70 sm:opacity-0 group-hover:opacity-100 min-w-[36px] min-h-[36px] rounded-xl hover:bg-[#FDF1F2] text-[#6E6062] hover:text-[#AD1024] flex items-center justify-center transition-all cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Vitali Glow Feedback */}
          <section className="rounded-3xl bg-[#FDF2F3] border border-[#F4DCDF] p-5 flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-full bg-white border border-[#F2DCDE] text-[#AD1024] flex items-center justify-center shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-[#1D1819]">Vitali Glow Feedback</h3>
              <p className="mt-1 text-xs text-[#544749] leading-relaxed">
                {proteinGap > 0
                  ? `Phenomenal protein distribution today! You're only ${proteinGap}g away from reaching your muscle synthesis target.`
                  : `You have hit your full ${targetProtein}g protein synthesis target for today. Cellular recovery and glow are primed!`}
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
