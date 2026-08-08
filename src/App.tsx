import React, { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { FeedView } from './components/FeedView';
import { EventsView } from './components/EventsView';
import { ClubsView } from './components/ClubsView';
import { CoursesView } from './components/CoursesView';
import { MarketplaceView } from './components/MarketplaceView';
import { ProfileView } from './components/ProfileView';
import { CreatePostModal } from './components/CreatePostModal';

import {
  INITIAL_USER,
  INITIAL_POSTS,
  INITIAL_EVENTS,
  INITIAL_CLUBS,
  INITIAL_COURSES,
  INITIAL_STUDY_GROUPS,
  INITIAL_MARKETPLACE,
  INITIAL_NOTIFICATIONS,
} from './data/initialData';

import { ActiveTab } from './types';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('feed');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isCreatePostOpen, setIsCreatePostOpen] = useState<boolean>(false);

  // Core Campus State
  const [user, setUser] = useState(INITIAL_USER);
  const [posts, setPosts] = useState(INITIAL_POSTS);
  const [events, setEvents] = useState(INITIAL_EVENTS);
  const [clubs, setClubs] = useState(INITIAL_CLUBS);
  const [courses, setCourses] = useState(INITIAL_COURSES);
  const [studyGroups, setStudyGroups] = useState(INITIAL_STUDY_GROUPS);
  const [marketplaceItems, setMarketplaceItems] = useState(INITIAL_MARKETPLACE);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);

  return (
    <div className="min-h-screen bg-[#f9f9fc] text-[#1a1c1e] font-body flex flex-col">
      {/* Top Header */}
      <Header
        user={user}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        notifications={notifications}
        setNotifications={setNotifications}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        openCreatePostModal={() => setIsCreatePostOpen(true)}
      />

      {/* Main Container Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex gap-6 pb-20 md:pb-10">
        {/* Navigation Sidebar Rail */}
        <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

        {/* Dynamic View Canvas */}
        <div className="flex-1 min-w-0">
          {activeTab === 'feed' && (
            <FeedView
              posts={posts}
              setPosts={setPosts}
              searchQuery={searchQuery}
              openCreatePostModal={() => setIsCreatePostOpen(true)}
              onSelectEventTab={() => setActiveTab('events')}
            />
          )}

          {activeTab === 'events' && (
            <EventsView
              events={events}
              setEvents={setEvents}
              searchQuery={searchQuery}
            />
          )}

          {activeTab === 'clubs' && (
            <ClubsView
              clubs={clubs}
              setClubs={setClubs}
              searchQuery={searchQuery}
            />
          )}

          {activeTab === 'courses' && (
            <CoursesView
              courses={courses}
              setCourses={setCourses}
              studyGroups={studyGroups}
              setStudyGroups={setStudyGroups}
              searchQuery={searchQuery}
            />
          )}

          {activeTab === 'marketplace' && (
            <MarketplaceView
              items={marketplaceItems}
              setItems={setMarketplaceItems}
              searchQuery={searchQuery}
            />
          )}

          {activeTab === 'profile' && (
            <ProfileView
              user={user}
              setUser={setUser}
              posts={posts}
              clubs={clubs}
              events={events}
              courses={courses}
              setActiveTab={setActiveTab}
            />
          )}
        </div>
      </main>

      {/* Create Post Modal */}
      <CreatePostModal
        isOpen={isCreatePostOpen}
        onClose={() => setIsCreatePostOpen(false)}
        setPosts={setPosts}
      />
    </div>
  );
}
