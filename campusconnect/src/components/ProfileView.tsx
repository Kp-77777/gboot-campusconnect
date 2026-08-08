import React, { useState } from 'react';
import { UserProfile, Post, Club, CampusEvent, Course } from '../types';
import { 
  User, GraduationCap, Edit, Bookmark, Users, Calendar, BookOpen, Check, ShieldCheck, QrCode 
} from 'lucide-react';

interface ProfileViewProps {
  user: UserProfile;
  setUser: React.Dispatch<React.SetStateAction<UserProfile>>;
  posts: Post[];
  clubs: Club[];
  events: CampusEvent[];
  courses: Course[];
  setActiveTab: (tab: any) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({
  user,
  setUser,
  posts,
  clubs,
  events,
  courses,
  setActiveTab,
}) => {
  const [activeProfileTab, setActiveProfileTab] = useState<'id' | 'saved' | 'myclubs' | 'myevents'>('id');
  const [showEditModal, setShowEditModal] = useState<boolean>(false);

  // Edit Form State
  const [editName, setEditName] = useState(user.name);
  const [editMajor, setEditMajor] = useState(user.major);
  const [editYear, setEditYear] = useState(user.year);
  const [editBio, setEditBio] = useState(user.bio);

  const savedPosts = posts.filter((p) => p.isBookmarked);
  const myJoinedClubs = clubs.filter((c) => c.isJoined);
  const myRsvpEvents = events.filter((e) => e.isAttending);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setUser((prev) => ({
      ...prev,
      name: editName.trim(),
      major: editMajor.trim(),
      year: editYear.trim(),
      bio: editBio.trim(),
    }));
    setShowEditModal(false);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Avatar Header */}
      <div className="bg-[#000a1e] text-white rounded-2xl overflow-hidden shadow-campus border border-[#002147]">
        {/* Cover Graphic */}
        <div className="h-32 bg-gradient-to-r from-[#002147] via-[#2d476f] to-[#000a1e] relative p-6 flex items-end justify-between">
          <span className="bg-[#fcd400] text-[#000a1e] text-[10px] font-extrabold px-3 py-1 rounded-full shadow-sm">
            OFFICIAL STUDENT CREDENTIAL
          </span>
          <button
            onClick={() => setShowEditModal(true)}
            className="bg-white/10 hover:bg-white/20 text-white font-semibold text-xs px-3.5 py-1.5 rounded-lg backdrop-blur-md border border-white/20 transition-all flex items-center gap-1.5"
          >
            <Edit className="w-3.5 h-3.5" />
            Edit Profile
          </button>
        </div>

        {/* Profile Details */}
        <div className="px-6 pb-6 pt-0 relative">
          <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 -mt-12 mb-4">
            <div className="flex items-end gap-4">
              <img
                src={user.avatarUrl}
                alt={user.name}
                className="w-24 h-24 rounded-2xl object-cover border-4 border-[#000a1e] shadow-lg bg-white"
              />
              <div>
                <h2 className="font-heading font-extrabold text-2xl text-white flex items-center gap-2">
                  {user.name}
                  <ShieldCheck className="w-5 h-5 text-[#fcd400]" />
                </h2>
                <p className="text-xs text-gray-300 font-medium">{user.major} • {user.year}</p>
                <p className="text-[11px] text-gray-400">{user.email}</p>
              </div>
            </div>
          </div>

          <p className="text-xs text-gray-200 leading-relaxed max-w-2xl font-body">
            {user.bio}
          </p>

          {/* Interests Pills */}
          <div className="flex items-center gap-1.5 flex-wrap mt-3">
            {user.interests.map((interest) => (
              <span
                key={interest}
                className="bg-[#001b3d] text-[#fcd400] text-[11px] font-semibold px-2.5 py-0.5 rounded-md border border-[#2d476f]"
              >
                #{interest}
              </span>
            ))}
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-[#002147] border-t border-[#002147] bg-[#001b3d] text-center text-xs">
          <div className="p-3">
            <p className="font-heading font-extrabold text-lg text-[#fcd400]">{myJoinedClubs.length}</p>
            <p className="text-[11px] text-gray-300">Joined Clubs</p>
          </div>
          <div className="p-3">
            <p className="font-heading font-extrabold text-lg text-[#fcd400]">{courses.length}</p>
            <p className="text-[11px] text-gray-300">Enrolled Courses</p>
          </div>
          <div className="p-3">
            <p className="font-heading font-extrabold text-lg text-[#fcd400]">{myRsvpEvents.length}</p>
            <p className="text-[11px] text-gray-300">RSVP'd Events</p>
          </div>
          <div className="p-3">
            <p className="font-heading font-extrabold text-lg text-[#fcd400]">{savedPosts.length}</p>
            <p className="text-[11px] text-gray-300">Saved Posts</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white p-1 rounded-xl border border-[#e2e2e5] flex items-center justify-around text-xs font-bold shadow-campus">
        <button
          onClick={() => setActiveProfileTab('id')}
          className={`flex-1 py-2 rounded-lg transition-colors flex items-center justify-center gap-1.5 ${
            activeProfileTab === 'id' ? 'bg-[#000a1e] text-[#fcd400]' : 'text-gray-600 hover:text-[#000a1e]'
          }`}
        >
          <QrCode className="w-4 h-4" />
          <span>Digital Student ID</span>
        </button>
        <button
          onClick={() => setActiveProfileTab('saved')}
          className={`flex-1 py-2 rounded-lg transition-colors flex items-center justify-center gap-1.5 ${
            activeProfileTab === 'saved' ? 'bg-[#000a1e] text-[#fcd400]' : 'text-gray-600 hover:text-[#000a1e]'
          }`}
        >
          <Bookmark className="w-4 h-4" />
          <span>Saved Items ({savedPosts.length})</span>
        </button>
        <button
          onClick={() => setActiveProfileTab('myclubs')}
          className={`flex-1 py-2 rounded-lg transition-colors flex items-center justify-center gap-1.5 ${
            activeProfileTab === 'myclubs' ? 'bg-[#000a1e] text-[#fcd400]' : 'text-gray-600 hover:text-[#000a1e]'
          }`}
        >
          <Users className="w-4 h-4" />
          <span>My Clubs ({myJoinedClubs.length})</span>
        </button>
      </div>

      {/* Tab Content Display */}
      {activeProfileTab === 'id' && (
        <div className="bg-gradient-to-br from-[#000a1e] via-[#002147] to-[#000a1e] rounded-3xl p-6 text-white border-2 border-[#fcd400]/80 shadow-campus-lg max-w-md mx-auto space-y-4">
          <div className="flex items-center justify-between border-b border-[#2d476f] pb-3">
            <div className="flex items-center gap-2">
              <GraduationCap className="w-6 h-6 text-[#fcd400]" />
              <span className="font-heading font-extrabold text-sm text-white">CAMPUSCONNECT ID</span>
            </div>
            <span className="text-[10px] bg-emerald-500 text-white font-bold px-2 py-0.5 rounded-full">
              ACTIVE STUDENT
            </span>
          </div>

          <div className="flex items-center gap-4">
            <img
              src={user.avatarUrl}
              alt={user.name}
              className="w-20 h-20 rounded-2xl object-cover border-2 border-[#fcd400]"
            />
            <div className="space-y-1">
              <h3 className="font-heading font-extrabold text-lg text-white">{user.name}</h3>
              <p className="text-xs text-[#fcd400] font-bold">{user.major}</p>
              <p className="text-[11px] text-gray-300">{user.year}</p>
              <p className="text-[10px] text-gray-400 font-mono">{user.studentId}</p>
            </div>
          </div>

          {/* Simulated Barcode */}
          <div className="bg-white p-3 rounded-xl text-center">
            <div className="h-10 w-full bg-[repeating-linear-gradient(90deg,#000,#000_2px,#fff_2px,#fff_4px,#000_4px,#000_8px,#fff_8px,#fff_10px)] rounded-sm mb-1"></div>
            <p className="text-[10px] font-mono text-gray-700 font-bold">{user.studentId} • VALID 2025-2026</p>
          </div>
        </div>
      )}

      {activeProfileTab === 'saved' && (
        <div className="space-y-3">
          {savedPosts.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center border border-[#e2e2e5] text-xs text-gray-500">
              No saved posts yet. Click the bookmark icon on any post in your Feed to save it here!
            </div>
          ) : (
            savedPosts.map((post) => (
              <div key={post.id} className="bg-white p-4 rounded-2xl border border-[#e2e2e5] shadow-campus space-y-1">
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span className="font-bold text-[#000a1e]">{post.author}</span>
                  <span>{post.timestamp}</span>
                </div>
                <h4 className="font-heading font-bold text-sm text-[#000a1e]">{post.title}</h4>
                <p className="text-xs text-gray-600 line-clamp-2">{post.content}</p>
              </div>
            ))
          )}
        </div>
      )}

      {activeProfileTab === 'myclubs' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {myJoinedClubs.map((club) => (
            <div key={club.id} className="bg-white p-4 rounded-2xl border border-[#e2e2e5] shadow-campus flex items-center gap-3">
              <img src={club.logoUrl} alt={club.name} className="w-12 h-12 rounded-xl object-cover" />
              <div>
                <h4 className="font-heading font-bold text-sm text-[#000a1e]">{club.name}</h4>
                <p className="text-xs text-gray-500">{club.category}</p>
                <span className="text-[10px] font-semibold text-[#002147]">{club.meetingTime}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit Profile Modal */}
      {showEditModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-campus-lg border border-[#e2e2e5]">
            <div className="flex items-center justify-between mb-4 border-b border-[#eeeef0] pb-3">
              <h3 className="font-heading font-extrabold text-lg text-[#000a1e]">Edit Profile</h3>
              <button onClick={() => setShowEditModal(false)} className="text-gray-400 hover:text-gray-600">✕</button>
            </div>

            <form onSubmit={handleSaveProfile} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-[#000a1e] mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full bg-[#f9f9fc] border border-[#c4c6cf] rounded-lg px-3 py-2 focus:outline-none focus:border-[#002147]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#000a1e] mb-1">Major / Program</label>
                <input
                  type="text"
                  required
                  value={editMajor}
                  onChange={(e) => setEditMajor(e.target.value)}
                  className="w-full bg-[#f9f9fc] border border-[#c4c6cf] rounded-lg px-3 py-2 focus:outline-none focus:border-[#002147]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#000a1e] mb-1">Academic Year</label>
                <input
                  type="text"
                  required
                  value={editYear}
                  onChange={(e) => setEditYear(e.target.value)}
                  className="w-full bg-[#f9f9fc] border border-[#c4c6cf] rounded-lg px-3 py-2 focus:outline-none focus:border-[#002147]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#000a1e] mb-1">Short Bio</label>
                <textarea
                  rows={3}
                  value={editBio}
                  onChange={(e) => setEditBio(e.target.value)}
                  className="w-full bg-[#f9f9fc] border border-[#c4c6cf] rounded-lg px-3 py-2 focus:outline-none focus:border-[#002147]"
                ></textarea>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="px-4 py-2 text-gray-600 hover:text-[#000a1e]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#000a1e] text-[#fcd400] font-bold px-4 py-2 rounded-lg hover:bg-[#002147]"
                >
                  Save Profile
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
