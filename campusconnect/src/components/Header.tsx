import React, { useState } from 'react';
import { Search, Bell, Plus, GraduationCap, X, CheckCircle, Sparkles } from 'lucide-react';
import { UserProfile, NotificationItem, ActiveTab } from '../types';

interface HeaderProps {
  user: UserProfile;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  notifications: NotificationItem[];
  setNotifications: React.Dispatch<React.SetStateAction<NotificationItem[]>>;
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  openCreatePostModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  user,
  searchQuery,
  setSearchQuery,
  notifications,
  setNotifications,
  activeTab,
  setActiveTab,
  openCreatePostModal,
}) => {
  const [showNotifications, setShowNotifications] = useState(false);

  const unreadCount = notifications.filter((n) => !n.isRead).length;

  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
  };

  const handleNotificationClick = (notif: NotificationItem) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notif.id ? { ...n, isRead: true } : n))
    );
    if (notif.linkTab) {
      setActiveTab(notif.linkTab);
      setShowNotifications(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-[#000a1e] text-white shadow-md border-b border-[#002147]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <div 
          onClick={() => setActiveTab('feed')}
          className="flex items-center gap-3 cursor-pointer group shrink-0"
        >
          <div className="w-10 h-10 rounded-xl bg-[#fcd400] text-[#000a1e] flex items-center justify-center font-extrabold shadow-sm group-hover:scale-105 transition-transform duration-200">
            <GraduationCap className="w-6 h-6" />
          </div>
          <div className="hidden sm:block">
            <h1 className="font-heading text-xl font-bold tracking-tight text-white flex items-center gap-1.5">
              Campus<span className="text-[#fcd400]">Connect</span>
            </h1>
            <p className="text-[11px] text-gray-300 tracking-wide font-medium">Academic & Social Hub</p>
          </div>
        </div>

        {/* Global Search Bar */}
        <div className="flex-1 max-w-md relative">
          <div className="relative">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search posts, events, clubs, courses, or marketplace..."
              className="w-full bg-[#001b3d] text-white placeholder-gray-400 text-sm rounded-full pl-10 pr-9 py-2 border border-[#2d476f] focus:outline-none focus:border-[#fcd400] focus:ring-1 focus:ring-[#fcd400] transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Action Controls & User Pill */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Quick Create Post Button */}
          <button
            onClick={openCreatePostModal}
            className="hidden md:flex items-center gap-1.5 bg-[#fcd400] text-[#000a1e] hover:bg-[#ffe16d] font-semibold text-xs sm:text-sm px-3.5 py-2 rounded-lg shadow-sm transition-all active:scale-95"
          >
            <Plus className="w-4 h-4 stroke-[2.5]" />
            <span>New Post</span>
          </button>

          {/* Notifications Dropdown Toggle */}
          <div className="relative">
            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="relative p-2 rounded-lg bg-[#001b3d] text-gray-200 hover:text-white hover:bg-[#2d476f] border border-[#2d476f] transition-colors"
              title="Notifications"
            >
              <Bell className="w-5 h-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#ba1a1a] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-pulse">
                  {unreadCount}
                </span>
              )}
            </button>

            {/* Notifications Popover */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white text-[#1a1c1e] rounded-xl shadow-campus-lg border border-[#e2e2e5] py-2 z-50 overflow-hidden">
                <div className="px-4 py-2 border-b border-[#eeeef0] flex items-center justify-between">
                  <h3 className="font-heading font-semibold text-sm text-[#000a1e] flex items-center gap-2">
                    <span>Campus Alerts</span>
                    {unreadCount > 0 && (
                      <span className="bg-[#002147] text-white text-[10px] px-2 py-0.5 rounded-full font-medium">
                        {unreadCount} new
                      </span>
                    )}
                  </h3>
                  {unreadCount > 0 && (
                    <button
                      onClick={markAllAsRead}
                      className="text-xs text-[#002147] hover:underline flex items-center gap-1 font-medium"
                    >
                      <CheckCircle className="w-3.5 h-3.5" />
                      Mark read
                    </button>
                  )}
                </div>

                <div className="max-h-80 overflow-y-auto divide-y divide-[#eeeef0]">
                  {notifications.length === 0 ? (
                    <div className="p-6 text-center text-xs text-gray-500">
                      No notifications yet
                    </div>
                  ) : (
                    notifications.map((notif) => (
                      <div
                        key={notif.id}
                        onClick={() => handleNotificationClick(notif)}
                        className={`p-3.5 hover:bg-[#f3f3f6] cursor-pointer transition-colors ${
                          !notif.isRead ? 'bg-[#f0f4fa]' : ''
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <p className="font-semibold text-xs text-[#000a1e]">{notif.title}</p>
                          <span className="text-[10px] text-gray-400 shrink-0">{notif.timestamp}</span>
                        </div>
                        <p className="text-xs text-gray-600 mt-1 leading-snug">{notif.message}</p>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* User Profile Pill */}
          <div
            onClick={() => setActiveTab('profile')}
            className={`flex items-center gap-2.5 p-1.5 sm:px-3 sm:py-1.5 rounded-xl cursor-pointer transition-colors border ${
              activeTab === 'profile'
                ? 'bg-[#002147] border-[#fcd400]'
                : 'bg-[#001b3d] border-[#2d476f] hover:border-gray-400'
            }`}
          >
            <div className="relative">
              <img
                src={user.avatarUrl}
                alt={user.name}
                className="w-8 h-8 rounded-full object-cover border border-[#fcd400]"
              />
              <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 border-2 border-[#000a1e] rounded-full"></span>
            </div>
            <div className="hidden lg:block text-left">
              <p className="text-xs font-semibold leading-tight text-white">{user.name}</p>
              <p className="text-[10px] text-gray-300 font-medium">{user.major}</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
