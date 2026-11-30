import React, { useEffect, useState } from 'react';
import { CheckCircle2, Lock } from 'lucide-react';
import {
  ActivitySession,
  AppNotification,
  BiometricDevice,
  FocusArea,
  HabitItem,
  MealEntry,
  MicronutrientItem,
  QuickWorkout,
  TabId,
  TelemetryRange,
  UserProfileStats,
} from './types/vitali';
import {
  INITIAL_DEVICES,
  INITIAL_FOCUS_AREAS,
  INITIAL_HABITS,
  INITIAL_MEALS_BY_DAY,
  INITIAL_MICRONUTRIENTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_PROFILE,
  INITIAL_SESSIONS,
  OCTOBER_CADENCE,
} from './data/initialData';
import { TopBar } from './components/TopBar';
import { BottomNav } from './components/BottomNav';
import { IntroLogoModal } from './components/IntroLogoModal';
import { HomeView } from './components/views/HomeView';
import { HealthView } from './components/views/HealthView';
import { NutritionView } from './components/views/NutritionView';
import { ActivityView } from './components/views/ActivityView';
import { ProfileView } from './components/views/ProfileView';
import {
  ActivityModal,
  ClinicalReportModal,
  EditStatsModal,
  MealModal,
  TimerModal,
  VaultModal,
} from './components/ActionModals';
import { VitaliLogo } from './components/Artworks';

const INTRO_STORAGE_KEY = 'vitali_first_impression_seen';

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [showIntro, setShowIntro] = useState<boolean>(() => {
    try {
      return localStorage.getItem(INTRO_STORAGE_KEY) !== 'true';
    } catch {
      return true;
    }
  });

  // Core shared wellness state
  const [profile, setProfile] = useState<UserProfileStats>(INITIAL_PROFILE);
  const [waterMl, setWaterMl] = useState(2100);
  const waterTargetMl = 2800;
  const [steps, setSteps] = useState(8420);
  const stepsTarget = 10000;
  const [moveKcal, setMoveKcal] = useState(540);
  const [exerciseMins, setExerciseMins] = useState(38);
  const [standHours, setStandHours] = useState(11);

  const [habits, setHabits] = useState<HabitItem[]>(INITIAL_HABITS);
  const [selectedNutritionDay, setSelectedNutritionDay] = useState('T');
  const [mealsByDay, setMealsByDay] = useState<Record<string, MealEntry[]>>(INITIAL_MEALS_BY_DAY);
  const [micronutrients, setMicronutrients] = useState<MicronutrientItem[]>(INITIAL_MICRONUTRIENTS);
  const [sessions, setSessions] = useState<ActivitySession[]>(INITIAL_SESSIONS);
  const [devices, setDevices] = useState<BiometricDevice[]>(INITIAL_DEVICES);
  const [focusAreas, setFocusAreas] = useState<FocusArea[]>(INITIAL_FOCUS_AREAS);
  const [notifications, setNotifications] = useState<AppNotification[]>(INITIAL_NOTIFICATIONS);
  const [lastSyncedText, setLastSyncedText] = useState('Just now');

  // Modals & Toasts
  const [mealModalState, setMealModalState] = useState<{
    open: boolean;
    mode: 'search' | 'barcode' | 'snap' | 'custom';
    editing: MealEntry | null;
  }>({ open: false, mode: 'search', editing: null });

  const [activityModalOpen, setActivityModalOpen] = useState(false);
  const [timerSession, setTimerSession] = useState<{
    title: string;
    mins: number;
    kcal: number;
    mode: 'workout' | 'breathing';
  } | null>(null);
  const [reportRange, setReportRange] = useState<TelemetryRange | null>(null);
  const [editStatsOpen, setEditStatsOpen] = useState(false);
  const [vaultItem, setVaultItem] = useState<'privacy' | 'affirmations' | 'nutrition' | 'medical' | null>(
    null
  );
  const [vaultLocked, setVaultLocked] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
  };

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(t);
  }, [toast]);

  const handleCloseIntro = () => {
    setShowIntro(false);
    try {
      localStorage.setItem(INTRO_STORAGE_KEY, 'true');
    } catch {
      // ignore storage errors
    }
  };

  // Compute dynamic wellness score based on habits & hydration
  const completedHabitsCount = habits.filter((h) => h.completed).length;
  const wellnessScore = Math.min(
    100,
    84 + completedHabitsCount * 2 + (waterMl >= waterTargetMl ? 2 : 0)
  );

  // Handlers
  const handleAddWater = (ml: number) => {
    setWaterMl((prev) => prev + ml);
    setProfile((p) => ({ ...p, xp: p.xp + 5 }));
    showToast(`Added +${ml} ml hydration (+5 XP)`);
  };

  const handleAddSteps = (delta: number) => {
    setSteps((prev) => prev + delta);
    setMoveKcal((prev) => prev + Math.round(delta * 0.04));
    showToast(`Synced +${delta} steps`);
  };

  const handleToggleHabit = (id: string) => {
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== id) return h;
        const next = !h.completed;
        if (next) {
          setProfile((p) => ({ ...p, xp: p.xp + 15 }));
          showToast(`Completed "${h.title}" (+15 XP)`);
        }
        return { ...h, completed: next };
      })
    );
  };

  const handleToggleMicronutrient = (id: string) => {
    setMicronutrients((prev) =>
      prev.map((m) => (m.id === id ? { ...m, met: !m.met } : m))
    );
  };

  const handleConfirmMeal = (id: string) => {
    setMealsByDay((prev) => ({
      ...prev,
      [selectedNutritionDay]: (prev[selectedNutritionDay] ?? []).map((m) =>
        m.id === id ? { ...m, confirmed: true, time: 'Logged 7:30 PM' } : m
      ),
    }));
    setProfile((p) => ({ ...p, xp: p.xp + 20 }));
    showToast('Dinner confirmed & logged (+20 XP)');
  };

  const handleRemoveMeal = (id: string) => {
    setMealsByDay((prev) => ({
      ...prev,
      [selectedNutritionDay]: (prev[selectedNutritionDay] ?? []).filter((m) => m.id !== id),
    }));
    showToast('Meal entry removed');
  };

  const handleSaveMeal = (mealData: Omit<MealEntry, 'id'>, existingId?: string) => {
    setMealsByDay((prev) => {
      const dayList = prev[selectedNutritionDay] ?? [];
      if (existingId) {
        return {
          ...prev,
          [selectedNutritionDay]: dayList.map((m) =>
            m.id === existingId ? { ...mealData, id: existingId } : m
          ),
        };
      }
      return {
        ...prev,
        [selectedNutritionDay]: [
          ...dayList,
          { ...mealData, id: `meal-${Date.now()}` },
        ],
      };
    });
    setProfile((p) => ({ ...p, xp: p.xp + 15 }));
    showToast(existingId ? 'Meal updated & logged' : 'Meal added to Nourish Journal (+15 XP)');
  };

  const handleAddActivity = (
    title: string,
    durationMins: number,
    kcal: number,
    category: 'mindful' | 'cardio' | 'strength'
  ) => {
    const newSession: ActivitySession = {
      id: `act-${Date.now()}`,
      title,
      durationMins,
      kcal,
      metricLabel: category === 'cardio' ? '132 BPM' : '116 BPM',
      category,
      timeLabel: 'Just now',
    };
    setSessions((prev) => [newSession, ...prev]);
    setMoveKcal((prev) => prev + kcal);
    setExerciseMins((prev) => prev + durationMins);
    setStandHours((prev) => Math.min(12, prev + 1));
    setProfile((p) => ({ ...p, xp: p.xp + 25 }));
    showToast(`Logged "${title}" (+${kcal} kcal, +25 XP)`);
  };

  const handleCompleteTimer = (
    title: string,
    mins: number,
    kcal: number,
    mode: 'workout' | 'breathing'
  ) => {
    if (mode === 'breathing') {
      setProfile((p) => ({ ...p, xp: p.xp + 15 }));
      showToast('Mindful micro-ritual complete (+15 XP)');
      return;
    }
    handleAddActivity(title, mins, kcal, 'mindful');
    if (title.includes('Pilates')) {
      setHabits((prev) =>
        prev.map((h) => (h.id === 'h-pilates' ? { ...h, completed: true } : h))
      );
    }
  };

  const handleStartQuickWorkout = (qw: QuickWorkout) => {
    setTimerSession({
      title: qw.title,
      mins: qw.durationMins,
      kcal: qw.kcalEstimate,
      mode: 'workout',
    });
  };

  const handleToggleDevice = (id: string) => {
    setDevices((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d;
        const nextConnected = !d.connected;
        showToast(nextConnected ? `${d.name} paired & syncing` : `${d.name} paused`);
        return {
          ...d,
          connected: nextConnected,
          statusText:
            d.type === 'cgm'
              ? nextConnected
                ? 'Live Glucose · 94 mg/dL'
                : 'Dexcom / Freestyle Libre'
              : d.statusText,
        };
      })
    );
  };

  const handleToggleFocusArea = (id: string) => {
    setFocusAreas((prev) =>
      prev.map((f) => (f.id === id ? { ...f, active: !f.active } : f))
    );
  };

  const handleSyncAll = () => {
    const now = new Date();
    const hh = now.getHours() % 12 || 12;
    const mm = String(now.getMinutes()).padStart(2, '0');
    setLastSyncedText(`${hh}:${mm}`);
    showToast('Apple Watch & Oura telemetry synced');
  };

  if (vaultLocked) {
    return (
      <div className="min-h-screen bg-[#FCF7F7] flex items-center justify-center p-4">
        <div className="w-full max-w-sm rounded-3xl bg-white border border-[#F2E4E5] shadow-xl p-8 text-center">
          <div className="mx-auto w-16 h-16 flex items-center justify-center mb-4">
            <VitaliLogo size="lg" />
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#AD1024] mb-1">
            <Lock className="w-3.5 h-3.5" />
            <span>Vault Locked</span>
          </div>
          <h1 className="font-serif-display text-2xl font-bold text-[#1D1819]">Maya Lin</h1>
          <p className="text-xs text-[#6E6062] mt-2">
            Your biometric telemetry and journal are encrypted.
          </p>
          <button
            type="button"
            onClick={() => {
              setVaultLocked(false);
              showToast('Vitali Vault unlocked');
            }}
            className="mt-6 w-full min-h-[46px] rounded-2xl bg-[#AD1024] hover:bg-[#930C1E] text-white text-sm font-bold cursor-pointer"
          >
            Unlock Vitali Vault
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FCF7F7] text-[#1D1819] flex flex-col">
      {/* Live Cool & Cute First-Impression Logo Pop-Up */}
      <IntroLogoModal open={showIntro} onClose={handleCloseIntro} />

      {/* Sticky Top Header with Vitali Red Heart Logo on Top-Right */}
      <TopBar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        streakCount={5}
        notifications={notifications}
        onMarkAllRead={() =>
          setNotifications((prev) => prev.map((n) => ({ ...n, unread: false })))
        }
        onReplayIntro={() => setShowIntro(true)}
      />

      {/* Main Content Canvas */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-24 lg:pb-12">
        {activeTab === 'home' && (
          <HomeView
            wellnessScore={wellnessScore}
            streakDays={profile.streakDays}
            waterMl={waterMl}
            waterTargetMl={waterTargetMl}
            activeBurnKcal={moveKcal}
            activeBurnTarget={650}
            steps={steps}
            stepsTarget={stepsTarget}
            habits={habits}
            onAddWater={handleAddWater}
            onAddSteps={handleAddSteps}
            onToggleHabit={handleToggleHabit}
            onOpenMealModal={() =>
              setMealModalState({ open: true, mode: 'search', editing: null })
            }
            onOpenActivityModal={() => setActivityModalOpen(true)}
            onStartQuickSession={(title, mins, kcal) =>
              setTimerSession({ title, mins, kcal, mode: 'workout' })
            }
            onStartBreathing={() =>
              setTimerSession({
                title: '4-4-4 Calm Breathwork',
                mins: 2,
                kcal: 5,
                mode: 'breathing',
              })
            }
            onSyncAll={handleSyncAll}
            lastSyncedText={lastSyncedText}
          />
        )}

        {activeTab === 'health' && (
          <HealthView onOpenClinicalReport={(r) => setReportRange(r)} />
        )}

        {activeTab === 'nutrition' && (
          <NutritionView
            selectedDay={selectedNutritionDay}
            onSelectDay={setSelectedNutritionDay}
            meals={mealsByDay[selectedNutritionDay] ?? []}
            waterMl={waterMl}
            waterTargetMl={waterTargetMl}
            micronutrients={micronutrients}
            onAddWater={handleAddWater}
            onToggleMicronutrient={handleToggleMicronutrient}
            onConfirmMeal={handleConfirmMeal}
            onRemoveMeal={handleRemoveMeal}
            onOpenMealModal={(mode = 'search', editMeal) =>
              setMealModalState({
                open: true,
                mode,
                editing: editMeal ?? null,
              })
            }
          />
        )}

        {activeTab === 'activity' && (
          <ActivityView
            sessions={sessions}
            stepsToday={steps}
            moveKcal={moveKcal}
            exerciseMins={exerciseMins}
            standHours={standHours}
            onOpenLogActivity={() => setActivityModalOpen(true)}
            onStartQuickWorkout={handleStartQuickWorkout}
          />
        )}

        {activeTab === 'profile' && (
          <ProfileView
            profile={profile}
            waterMl={waterMl}
            devices={devices}
            focusAreas={focusAreas}
            cadenceDays={OCTOBER_CADENCE}
            onToggleDevice={handleToggleDevice}
            onToggleFocusArea={handleToggleFocusArea}
            onEditStats={() => setEditStatsOpen(true)}
            onOpenVaultItem={(item) => setVaultItem(item)}
            onReplayIntro={() => setShowIntro(true)}
            onLockVault={() => setVaultLocked(true)}
          />
        )}
      </main>

      {/* Mobile Fixed Bottom Navigation */}
      <BottomNav activeTab={activeTab} onSelectTab={setActiveTab} />

      {/* Interactive Modals */}
      <MealModal
        open={mealModalState.open}
        initialMode={mealModalState.mode}
        editingMeal={mealModalState.editing}
        onClose={() => setMealModalState((s) => ({ ...s, open: false }))}
        onSaveMeal={handleSaveMeal}
      />

      <ActivityModal
        open={activityModalOpen}
        onClose={() => setActivityModalOpen(false)}
        onAddActivity={handleAddActivity}
      />

      <TimerModal
        session={timerSession}
        onClose={() => setTimerSession(null)}
        onComplete={handleCompleteTimer}
      />

      <ClinicalReportModal
        range={reportRange}
        profile={profile}
        onClose={() => setReportRange(null)}
      />

      <EditStatsModal
        open={editStatsOpen}
        profile={profile}
        onClose={() => setEditStatsOpen(false)}
        onSave={(weightLbs, targetLbs, nutritionalPlan) => {
          setProfile((p) => ({ ...p, weightLbs, targetLbs, nutritionalPlan }));
          showToast('Body baseline updated');
        }}
      />

      <VaultModal
        item={vaultItem}
        profile={profile}
        onClose={() => setVaultItem(null)}
      />

      {/* Toast Confirmation */}
      {toast && (
        <div className="fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-2xl bg-[#1D1819] text-white text-xs font-semibold flex items-center gap-2 shadow-xl no-print">
          <CheckCircle2 className="w-4 h-4 text-[#EF1F4A]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
