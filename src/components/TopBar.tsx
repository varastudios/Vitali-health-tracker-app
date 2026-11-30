import React, { useState, useRef, useEffect } from 'react';
import { Bell, Sparkles, Check } from 'lucide-react';
import { AppNotification, TabId } from '../types/vitali';
import { MayaAvatar, VitaliLogo } from './Artworks';

interface TopBarProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  streakCount: number;
  notifications: AppNotification[];
  onMarkAllRead: () => void;
  onReplayIntro: () => void;
}

const NAV_ITEMS: { id: TabId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'health', label: 'Health' },
  { id: 'nutrition', label: 'Nutrition' },
  { id: 'activity', label: 'Activity' },
  { id: 'profile', label: 'Profile' },
];

export const TopBar: React.FC<TopBarProps> = ({
  activeTab,
  onSelectTab,
  streakCount,
  notifications,
  onMarkAllRead,
  onReplayIntro,
}) => {
  const [notifOpen, setNotifOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => n.unread).length;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        setNotifOpen(false);
      }
    };
    if (notifOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [notifOpen]);

  return (
    <header className="sticky top-0 z-30 bg-[#FCF7F7]/90 backdrop-blur-md border-b border-[#F2E4E5] no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Left: Brand Wordmark */}
        <button
          type="button"
          onClick={() => onSelectTab('home')}
          className="text-2xl font-extrabold tracking-tight text-[#1D1819] whitespace-nowrap shrink-0 flex items-baseline cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AD1024] rounded-lg px-1"
        >
          Vitali<span className="text-[#EF1F4A]">.</span>
        </button>

        {/* Center (Desktop): Clean Single-Line Navigation */}
        <nav
          className="hidden lg:flex items-center gap-7 text-sm font-medium"
          aria-label="Primary navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`relative py-2 whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AD1024] rounded-md px-1 ${
                  isActive
                    ? 'text-[#AD1024] font-semibold'
                    : 'text-[#6E6062] hover:text-[#1D1819]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute left-0 right-0 -bottom-0.5 h-0.5 rounded-full bg-[#AD1024]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right: Quick actions + Vitali Heart Logo on the top-right side */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Streak / Vitality Sparks */}
          <button
            type="button"
            onClick={() => onSelectTab('activity')}
            title="View vitality streak"
            className="min-h-[40px] px-3 rounded-xl bg-[#FDF1F2] hover:bg-[#FBE3E6] text-[#AD1024] text-xs font-bold flex items-center gap-1.5 tabular-nums transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#EF1F4A]" />
            <span>{streakCount}</span>
          </button>

          {/* Notifications Bell */}
          <div className="relative" ref={popoverRef}>
            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              aria-label="Notifications"
              aria-expanded={notifOpen}
              className="relative min-w-[40px] min-h-[40px] rounded-xl flex items-center justify-center text-[#1D1819] hover:bg-[#F6EAEB] transition-colors cursor-pointer"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-[#EF1F4A] ring-2 ring-[#FCF7F7]" />
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-2xl bg-white border border-[#F2E4E5] shadow-[0_18px_40px_rgba(29,24,25,0.12)] p-4 z-40">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-bold text-[#1D1819]">Wellness Updates</span>
                  {unreadCount > 0 && (
                    <button
                      type="button"
                      onClick={onMarkAllRead}
                      className="text-xs font-semibold text-[#AD1024] hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                      Mark all read
                    </button>
                  )}
                </div>
                <div className="space-y-2.5">
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`p-3 rounded-xl border ${
                        n.unread
                          ? 'bg-[#FDF6F6] border-[#F6DCDF]'
                          : 'bg-[#FAFAFA] border-[#EFEFEF]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#1D1819]">{n.title}</span>
                        <span className="text-[11px] text-[#6E6062] tabular-nums">{n.time}</span>
                      </div>
                      <p className="mt-1 text-xs text-[#6E6062] leading-relaxed">{n.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Maya Avatar shortcut */}
          <button
            type="button"
            onClick={() => onSelectTab('profile')}
            aria-label="Open Maya Lin profile"
            className="rounded-full p-0.5 hover:opacity-90 transition-opacity cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#AD1024]"
          >
            <MayaAvatar size="sm" />
          </button>

          {/* Vitali Red Heart Logo pinned on the right-above side of every screen */}
          <button
            type="button"
            onClick={onReplayIntro}
            title="Vitali — Tap for live heart pulse"
            aria-label="Vitali logo — replay welcome animation"
            className="group relative flex items-center justify-center rounded-2xl p-0.5 hover:scale-105 active:scale-95 transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EF1F4A]"
          >
            <VitaliLogo size="md" className="ring-2 ring-[#FFE2E7] group-hover:ring-[#EF1F4A]/40 transition-all" />
          </button>
        </div>
      </div>
    </header>
  );
};
