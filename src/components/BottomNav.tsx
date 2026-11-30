import React from 'react';
import { Flame, HeartPulse, Apple, Activity, User } from 'lucide-react';
import { TabId } from '../types/vitali';

interface BottomNavProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
}

const TABS: { id: TabId; label: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'home', label: 'Home', icon: Flame },
  { id: 'health', label: 'Health', icon: HeartPulse },
  { id: 'nutrition', label: 'Nutrition', icon: Apple },
  { id: 'activity', label: 'Activity', icon: Activity },
  { id: 'profile', label: 'Profile', icon: User },
];

export const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onSelectTab }) => {
  return (
    <nav
      className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-white/95 backdrop-blur-md border-t border-[#F2E4E5] px-2 pb-[env(safe-area-inset-bottom)] no-print"
      aria-label="Mobile bottom navigation"
    >
      <div className="max-w-lg mx-auto grid grid-cols-5 items-center h-16">
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSelectTab(tab.id)}
              className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AD1024] rounded-xl ${
                isActive ? 'text-[#AD1024]' : 'text-[#6E6062] hover:text-[#1D1819]'
              }`}
              aria-current={isActive ? 'page' : undefined}
            >
              <span
                className={`w-9 h-7 rounded-full flex items-center justify-center transition-colors ${
                  isActive ? 'bg-[#FDF1F2]' : 'bg-transparent'
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.3]' : 'stroke-[1.8]'}`} />
              </span>
              <span className={`text-[11px] leading-none tracking-tight ${isActive ? 'font-bold' : 'font-medium'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
