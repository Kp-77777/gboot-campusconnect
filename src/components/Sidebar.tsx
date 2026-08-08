import React from 'react';
import { Newspaper, Calendar, Users, GraduationCap, ShoppingBag, User } from 'lucide-react';
import { ActiveTab } from '../types';

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  unreadCount?: number;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'feed', label: 'Feed', icon: Newspaper, badge: 'Wall' },
    { id: 'events', label: 'Events', icon: Calendar, badge: 'Live' },
    { id: 'clubs', label: 'Clubs', icon: Users, badge: null },
    { id: 'courses', label: 'Courses & AI', icon: GraduationCap, badge: 'AI' },
    { id: 'marketplace', label: 'Marketplace', icon: ShoppingBag, badge: null },
    { id: 'profile', label: 'My ID & Hub', icon: User, badge: null },
  ] as const;

  return (
    <>
      {/* Desktop Navigation Rail */}
      <aside className="hidden md:block w-64 shrink-0">
        <div className="sticky top-20 bg-white rounded-2xl p-4 shadow-campus border border-[#e2e2e5]">
          <div className="px-3 py-2 mb-2">
            <p className="text-[11px] font-bold tracking-wider text-[#44474e] uppercase">
              Campus Navigation
            </p>
          </div>
          <nav className="space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id as ActiveTab)}
                  className={`w-full flex items-center justify-between px-3.5 py-3 rounded-xl font-heading text-sm font-semibold transition-all duration-150 ${
                    isActive
                      ? 'bg-[#000a1e] text-white shadow-sm'
                      : 'text-[#1a1c1e] hover:bg-[#f3f3f6] hover:text-[#000a1e]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Icon className={`w-5 h-5 ${isActive ? 'text-[#fcd400]' : 'text-[#74777f]'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        isActive
                          ? 'bg-[#fcd400] text-[#000a1e]'
                          : 'bg-[#eeeef0] text-[#44474e]'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Quick Academic Tip Widget */}
          <div className="mt-6 p-4 rounded-xl bg-gradient-to-br from-[#002147] to-[#000a1e] text-white">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-[#fcd400] animate-ping"></span>
              <p className="text-xs font-bold uppercase tracking-wider text-[#fcd400]">Midterm Reminder</p>
            </div>
            <p className="text-xs text-gray-200 leading-relaxed font-body">
              Need quick tutoring or AI problem set breakdowns? Check out <span className="font-semibold text-white">Courses & AI</span>!
            </p>
          </div>
        </div>
      </aside>

      {/* Mobile Fixed Bottom Navigation Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#000a1e] border-t border-[#002147] px-2 py-1.5 shadow-lg">
        <div className="flex items-center justify-around">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id as ActiveTab)}
                className={`flex flex-col items-center justify-center py-1.5 px-2 rounded-lg transition-colors min-w-[54px] min-h-[48px] ${
                  isActive ? 'text-[#fcd400]' : 'text-gray-400 hover:text-white'
                }`}
              >
                <Icon className={`w-5 h-5 mb-0.5 ${isActive ? 'stroke-[2.5]' : ''}`} />
                <span className="text-[10px] font-medium leading-none">{item.label.split(' ')[0]}</span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
};
