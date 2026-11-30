export type TabId = 'home' | 'health' | 'nutrition' | 'activity' | 'profile';

export type TelemetryRange = 'Today' | 'Week' | 'Month' | 'Year';

export type MealSlot = 'Breakfast' | 'Lunch' | 'Snack' | 'Dinner';

export type MealArtType = 'avocado-toast' | 'salmon-bowl' | 'strawberry-yogurt' | 'lemon-chicken' | 'custom-bowl';

export interface MealEntry {
  id: string;
  slot: MealSlot;
  time: string;
  title: string;
  subtitle: string;
  kcal: number;
  protein: number;
  carbs: number;
  fats: number;
  tag: string;
  confirmed: boolean;
  artType: MealArtType;
}

export interface HabitItem {
  id: string;
  title: string;
  subtitle: string;
  completed: boolean;
  icon: 'sun' | 'water' | 'pilates' | 'book';
  durationMinutes?: number;
}

export interface MicronutrientItem {
  id: string;
  name: string;
  dosage: string;
  met: boolean;
}

export interface ActivitySession {
  id: string;
  title: string;
  durationMins: number;
  kcal: number;
  metricLabel: string;
  category: 'mindful' | 'cardio' | 'strength';
  tag?: string;
  timeLabel?: string;
}

export interface QuickWorkout {
  id: string;
  title: string;
  durationMins: number;
  intensity: string;
  badge: string;
  kcalEstimate: number;
  artType: 'hiit-core' | 'vinyasa-flow';
}

export interface BiometricDevice {
  id: string;
  name: string;
  statusText: string;
  connected: boolean;
  type: 'watch' | 'ring' | 'bottle' | 'cgm';
}

export interface FocusArea {
  id: string;
  label: string;
  active: boolean;
}

export interface CadenceDay {
  day: number;
  status: 'peak' | 'met' | 'rest';
  steps: number;
  wellnessScore: number;
  note: string;
}

export interface AppNotification {
  id: string;
  title: string;
  detail: string;
  time: string;
  unread: boolean;
}

export interface UserProfileStats {
  name: string;
  age: number;
  tierName: string;
  xp: number;
  xpGoal: number;
  heightDisplay: string;
  heightCm: number;
  weightLbs: number;
  targetLbs: number;
  metabolicAge: number;
  nutritionalPlan: string;
  affirmationTime: string;
  streakDays: number;
}
