import {
  ActivitySession,
  AppNotification,
  BiometricDevice,
  CadenceDay,
  FocusArea,
  HabitItem,
  MealEntry,
  MicronutrientItem,
  QuickWorkout,
  TelemetryRange,
  UserProfileStats,
} from '../types/vitali';

export const INITIAL_PROFILE: UserProfileStats = {
  name: 'Maya Lin',
  age: 28,
  tierName: 'Tier 3: Glowing Luminary',
  xp: 2450,
  xpGoal: 2600,
  heightDisplay: '5\'7"',
  heightCm: 170,
  weightLbs: 132,
  targetLbs: 130,
  metabolicAge: 24,
  nutritionalPlan: 'Mediterranean Pescatarian',
  affirmationTime: '8:00 AM',
  streakDays: 18,
};

export const INITIAL_HABITS: HabitItem[] = [
  {
    id: 'h-sunlight',
    title: 'Morning Sunlight & Breathwork',
    subtitle: 'Completed at 7:30 AM · 15 min',
    completed: true,
    icon: 'sun',
    durationMinutes: 15,
  },
  {
    id: 'h-electrolytes',
    title: 'Drink 500ml Electrolytes',
    subtitle: 'Completed with breakfast',
    completed: true,
    icon: 'water',
  },
  {
    id: 'h-pilates',
    title: '20-min Posture & Pilates Flow',
    subtitle: 'Ready for your afternoon break',
    completed: false,
    icon: 'pilates',
    durationMinutes: 20,
  },
  {
    id: 'h-magnesium',
    title: 'Evening Magnesium & Journaling',
    subtitle: 'Scheduled for 9:30 PM',
    completed: false,
    icon: 'book',
    durationMinutes: 10,
  },
];

export const VITALITY_7_DAY_TREND = [
  { day: 'Wed', score: 74 },
  { day: 'Thu', score: 77 },
  { day: 'Fri', score: 76 },
  { day: 'Sat', score: 81 },
  { day: 'Sun', score: 79 },
  { day: 'Mon', score: 84 },
  { day: 'Today', score: 88 },
];

export const TELEMETRY_DATASETS: Record<
  TelemetryRange,
  {
    bpm: number;
    restingQuality: string;
    clarity: string;
    hrv: number;
    spo2: number;
    bp: string;
    temp: string;
    stress: number;
    respRate: number;
    avgBpm: number;
    lowPoint: string;
    highPoint: string;
    insight: string;
    curvePoints: number[];
    labels: string[];
  }
> = {
  Today: {
    bpm: 64,
    restingQuality: 'Excellent',
    clarity: '99.4% Clarity',
    hrv: 78,
    spo2: 99,
    bp: '116/74',
    temp: '98.4',
    stress: 22,
    respRate: 14,
    avgBpm: 62,
    lowPoint: '52 BPM',
    highPoint: '112 BPM',
    insight:
      'Your resting heart rate dropped 4 BPM following yesterday’s evening walk. Cardiovascular recovery is at peak capacity today.',
    curvePoints: [64, 54, 52, 61, 74, 96, 112, 88, 92, 98],
    labels: ['00:00', '04:00', '08:00', '12:00', '16:00', 'Now'],
  },
  Week: {
    bpm: 63,
    restingQuality: 'Optimal',
    clarity: '99.1% Clarity',
    hrv: 75,
    spo2: 99,
    bp: '118/75',
    temp: '98.3',
    stress: 25,
    respRate: 14,
    avgBpm: 63,
    lowPoint: '51 BPM',
    highPoint: '136 BPM',
    insight:
      'Weekly HRV rose by +9 ms across your last three Pilates sessions, indicating steady autonomic adaptability.',
    curvePoints: [66, 61, 58, 68, 79, 86, 91, 83, 76, 84],
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  },
  Month: {
    bpm: 65,
    restingQuality: 'Balanced',
    clarity: '98.8% Clarity',
    hrv: 72,
    spo2: 98,
    bp: '118/76',
    temp: '98.4',
    stress: 28,
    respRate: 15,
    avgBpm: 65,
    lowPoint: '53 BPM',
    highPoint: '148 BPM',
    insight:
      'Consistent sleep onset before 10:45 PM kept your nocturnal dip below 55 BPM on 24 of 30 nights.',
    curvePoints: [68, 64, 60, 67, 75, 81, 84, 79, 73, 78],
    labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'Now'],
  },
  Year: {
    bpm: 64,
    restingQuality: 'Strong',
    clarity: '99.2% Clarity',
    hrv: 74,
    spo2: 99,
    bp: '116/74',
    temp: '98.3',
    stress: 24,
    respRate: 14,
    avgBpm: 64,
    lowPoint: '50 BPM',
    highPoint: '162 BPM',
    insight:
      'Over the past 12 months, your baseline resting pulse improved from 69 BPM to 64 BPM alongside steady VO2 gains.',
    curvePoints: [72, 69, 67, 65, 68, 66, 64, 63, 62, 64],
    labels: ['Jan', 'Mar', 'May', 'Jul', 'Sep', 'Nov'],
  },
};

export const INITIAL_MEALS_BY_DAY: Record<string, MealEntry[]> = {
  T: [
    {
      id: 'm-breakfast',
      slot: 'Breakfast',
      time: '8:30 AM',
      title: 'Avocado Toast & Eggs',
      subtitle: 'Microgreens, organic sourdough',
      kcal: 460,
      protein: 24,
      carbs: 38,
      fats: 22,
      tag: 'Clean',
      confirmed: true,
      artType: 'avocado-toast',
    },
    {
      id: 'm-lunch',
      slot: 'Lunch',
      time: '1:15 PM',
      title: 'Quinoa Salmon Bowl',
      subtitle: 'Wild salmon, kalamata, lemon tahini',
      kcal: 680,
      protein: 42,
      carbs: 48,
      fats: 20,
      tag: 'Fuel High',
      confirmed: true,
      artType: 'salmon-bowl',
    },
    {
      id: 'm-snack',
      slot: 'Snack',
      time: '4:30 PM',
      title: 'Strawberries & Greek Yogurt',
      subtitle: 'Chia seeds, dash of clover honey',
      kcal: 220,
      protein: 18,
      carbs: 14,
      fats: 10,
      tag: 'Gut Joy',
      confirmed: true,
      artType: 'strawberry-yogurt',
    },
    {
      id: 'm-dinner',
      slot: 'Dinner',
      time: 'Scheduled ~7:30 PM',
      title: 'Lemon Herb Chicken & Sweet Potato',
      subtitle: 'Roasted rosemary chicken, glazed sweet potato',
      kcal: 520,
      protein: 38,
      carbs: 44,
      fats: 12,
      tag: 'Balanced',
      confirmed: false,
      artType: 'lemon-chicken',
    },
  ],
  M: [
    {
      id: 'm-mon-1',
      slot: 'Breakfast',
      time: '8:15 AM',
      title: 'Matcha Chia Overnight Oats',
      subtitle: 'Almond milk, blueberries, hemp hearts',
      kcal: 410,
      protein: 19,
      carbs: 52,
      fats: 14,
      tag: 'Clean',
      confirmed: true,
      artType: 'strawberry-yogurt',
    },
    {
      id: 'm-mon-2',
      slot: 'Lunch',
      time: '12:50 PM',
      title: 'Mediterranean Sea Bass Plate',
      subtitle: 'Farro, charred zucchini, olive tapenade',
      kcal: 640,
      protein: 44,
      carbs: 46,
      fats: 24,
      tag: 'Fuel High',
      confirmed: true,
      artType: 'salmon-bowl',
    },
  ],
  W: [
    {
      id: 'm-wed-1',
      slot: 'Breakfast',
      time: '8:45 AM',
      title: 'Smoked Trout & Sourdough',
      subtitle: 'Poached egg, capers, dill crema',
      kcal: 490,
      protein: 28,
      carbs: 34,
      fats: 24,
      tag: 'Clean',
      confirmed: true,
      artType: 'avocado-toast',
    },
    {
      id: 'm-wed-2',
      slot: 'Lunch',
      time: '1:30 PM',
      title: 'Miso Ginger Tofu & Edamame Bowl',
      subtitle: 'Forbidden rice, sesame cucumber',
      kcal: 590,
      protein: 32,
      carbs: 62,
      fats: 18,
      tag: 'Gut Joy',
      confirmed: true,
      artType: 'salmon-bowl',
    },
  ],
  F: [
    {
      id: 'm-fri-1',
      slot: 'Breakfast',
      time: '9:00 AM',
      title: 'Whipped Ricotta & Fig Toast',
      subtitle: 'Walnuts, raw blossom honey',
      kcal: 430,
      protein: 20,
      carbs: 46,
      fats: 17,
      tag: 'Clean',
      confirmed: true,
      artType: 'avocado-toast',
    },
  ],
};

export const INITIAL_MICRONUTRIENTS: MicronutrientItem[] = [
  { id: 'v-d3', name: 'Vitamin D3', dosage: '2,000 IU', met: true },
  { id: 'v-omega', name: 'Omega-3', dosage: '1,200 mg', met: true },
  { id: 'v-mg', name: 'Magnesium', dosage: '300 mg', met: false },
  { id: 'v-zinc', name: 'Zinc + C', dosage: '15 mg', met: true },
];

export const INITIAL_SESSIONS: ActivitySession[] = [
  {
    id: 'act-1',
    title: 'Morning Reformer Pilates',
    durationMins: 45,
    kcal: 280,
    metricLabel: '122 BPM',
    category: 'mindful',
    tag: 'Paced & Mindful',
  },
  {
    id: 'act-2',
    title: 'Brisk Outdoor Stroll',
    durationMins: 22,
    kcal: 115,
    metricLabel: '2,450 steps',
    category: 'cardio',
    timeLabel: '12:30 PM',
  },
];

export const QUICK_WORKOUTS: QuickWorkout[] = [
  {
    id: 'qw-hiit',
    title: 'HIIT Core Express',
    durationMins: 15,
    intensity: 'High Intensity',
    badge: 'High Burn',
    kcalEstimate: 165,
    artType: 'hiit-core',
  },
  {
    id: 'qw-vinyasa',
    title: 'Vinyasa Flow',
    durationMins: 30,
    intensity: 'Restorative',
    badge: 'Flexibility',
    kcalEstimate: 120,
    artType: 'vinyasa-flow',
  },
];

export const HOURLY_INTENSITY_DATA = [
  { hour: '6a', steps: 320, bpm: 56 },
  { hour: '8a', steps: 2240, bpm: 124 },
  { hour: '10a', steps: 640, bpm: 74 },
  { hour: '12p', steps: 1850, bpm: 108 },
  { hour: '2p', steps: 480, bpm: 72 },
  { hour: '4p', steps: 980, bpm: 84 },
  { hour: 'Now', steps: 1332, bpm: 92 },
  { hour: '8p', steps: 0, bpm: 64 },
];

export const ACTIVITY_WEEK_DAYS = [
  { label: 'Sun', date: 12, steps: 9420, move: 510, exercise: 35, stand: 11, active: true },
  { label: 'Mon', date: 13, steps: 10210, move: 610, exercise: 48, stand: 12, active: true },
  { label: 'Tue', date: 14, steps: 8840, move: 520, exercise: 42, stand: 11, active: true },
  { label: 'Wed', date: 15, steps: 10680, move: 625, exercise: 50, stand: 12, active: true },
  { label: 'Thu', date: 16, steps: 8420, move: 540, exercise: 38, stand: 11, active: true },
  { label: 'Fri', date: 17, steps: 4120, move: 240, exercise: 20, stand: 7, active: false },
  { label: 'Sat', date: 18, steps: 0, move: 0, exercise: 0, stand: 0, active: false },
];

export const INITIAL_DEVICES: BiometricDevice[] = [
  {
    id: 'dev-watch',
    name: 'Apple Watch Ultra',
    statusText: 'Live Syncing',
    connected: true,
    type: 'watch',
  },
  {
    id: 'dev-oura',
    name: 'Oura Ring Gen 3',
    statusText: 'Sleep & Readiness Synced',
    connected: true,
    type: 'ring',
  },
  {
    id: 'dev-bottle',
    name: 'Smart Hydration Bottle',
    statusText: 'Connected · 2,100 ml Today',
    connected: true,
    type: 'bottle',
  },
  {
    id: 'dev-cgm',
    name: 'Continuous Glucose Monitor',
    statusText: 'Dexcom / Freestyle Libre',
    connected: false,
    type: 'cgm',
  },
];

export const INITIAL_FOCUS_AREAS: FocusArea[] = [
  { id: 'fa-1', label: 'Metabolic Flexibility', active: true },
  { id: 'fa-2', label: 'Deep Restorative Sleep', active: true },
  { id: 'fa-3', label: 'Lean Muscle Tone', active: true },
  { id: 'fa-4', label: 'Hormonal Harmony', active: true },
  { id: 'fa-5', label: 'Mindful Stress Reduction', active: true },
  { id: 'fa-6', label: 'Circadian Realignment', active: false },
];

export const OCTOBER_CADENCE: CadenceDay[] = Array.from({ length: 31 }, (_, i) => {
  const day = i + 1;
  if (day === 10 || day === 18 || day === 26) {
    return {
      day,
      status: 'rest',
      steps: 4200,
      wellnessScore: 76,
      note: 'Intentional active recovery & mobility rest day.',
    };
  }
  if (day === 31) {
    return {
      day,
      status: 'met',
      steps: 8600,
      wellnessScore: 84,
      note: 'All nutrition & hydration targets met.',
    };
  }
  return {
    day,
    status: 'peak',
    steps: 9400 + ((day * 173) % 2400),
    wellnessScore: 85 + (day % 9),
    note: 'Peak vigor: all daily movement rings & habits completed.',
  };
});

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'n-1',
    title: 'Recovery Peak Reached',
    detail: 'Your resting heart rate dipped 4 BPM overnight — 94% recovery score.',
    time: '18m ago',
    unread: true,
  },
  {
    id: 'n-2',
    title: 'Hydration Oasis',
    detail: 'You are 700 ml away from your 2.8L skin & energy glow target.',
    time: '1h ago',
    unread: true,
  },
  {
    id: 'n-3',
    title: '18-Day Wellness Streak',
    detail: 'You unlocked +50 Vitality XP toward Tier 4 Zenith.',
    time: '3h ago',
    unread: false,
  },
];

export const QUICK_FOOD_PRESETS = [
  {
    title: 'Matcha Chia Protein Smoothie',
    subtitle: '28g whey/plant protein, ceremonial matcha, almond milk',
    kcal: 310,
    protein: 28,
    carbs: 24,
    fats: 11,
    tag: 'Clean',
    artType: 'custom-bowl' as const,
  },
  {
    title: 'Mediterranean Chickpea Salad',
    subtitle: 'Feta, cucumber, cherry tomatoes, oregano vinaigrette',
    kcal: 420,
    protein: 19,
    carbs: 44,
    fats: 18,
    tag: 'Gut Joy',
    artType: 'salmon-bowl' as const,
  },
  {
    title: 'Miso Glazed Black Cod',
    subtitle: 'Steamed bok choy, sesame ginger brown rice',
    kcal: 540,
    protein: 39,
    carbs: 48,
    fats: 19,
    tag: 'Fuel High',
    artType: 'lemon-chicken' as const,
  },
];
