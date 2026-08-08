import React, { useState } from 'react';
import { Club } from '../types';
import { Users, Plus, Check, Mail, Calendar, MapPin, Sparkles, Search, UserCheck } from 'lucide-react';

interface ClubsViewProps {
  clubs: Club[];
  setClubs: React.Dispatch<React.SetStateAction<Club[]>>;
  searchQuery: string;
}

export const ClubsView: React.FC<ClubsViewProps> = ({ clubs, setClubs, searchQuery }) => {
  const [activeTabFilter, setActiveTabFilter] = useState<'all' | 'joined'>('all');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [showCreateModal, setShowCreateModal] = useState<boolean>(false);

  // New Club Form State
  const [newClubName, setNewClubName] = useState('');
  const [newClubCategory, setNewClubCategory] = useState<Club['category']>('Tech & Engineering');
  const [newClubDesc, setNewClubDesc] = useState('');
  const [newClubSchedule, setNewClubSchedule] = useState('');
  const [newClubLocation, setNewClubLocation] = useState('');

  const categories = ['All', 'Tech & Engineering', 'Arts & Culture', 'Academic & Career', 'Social Cause'];

  const toggleJoinClub = (clubId: string) => {
    setClubs((prev) =>
      prev.map((c) => {
        if (c.id === clubId) {
          const isJoined = !c.isJoined;
          return {
            ...c,
            isJoined,
            membersCount: isJoined ? c.membersCount + 1 : c.membersCount - 1,
          };
        }
        return c;
      })
    );
  };

  const handleCreateClub = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClubName.trim() || !newClubDesc.trim()) return;

    const newClub: Club = {
      id: `club-${Date.now()}`,
      name: newClubName.trim(),
      category: newClubCategory,
      description: newClubDesc.trim(),
      membersCount: 1,
      isJoined: true,
      meetingTime: newClubSchedule || 'TBD',
      location: newClubLocation || 'Student Center Room 201',
      logoUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=200',
      bannerUrl: 'https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&q=80&w=800',
      president: 'Alex Rivera (You)',
      contactEmail: `${newClubName.toLowerCase().replace(/\s+/g, '')}@campus.edu`,
      tags: [newClubCategory.split(' ')[0], 'CampusClub'],
    };

    setClubs((prev) => [newClub, ...prev]);
    setShowCreateModal(false);
    setNewClubName('');
    setNewClubDesc('');
    setNewClubSchedule('');
    setNewClubLocation('');
  };

  const filteredClubs = clubs.filter((club) => {
    const matchesJoined = activeTabFilter === 'all' || club.isJoined;
    const matchesCategory = selectedCategory === 'All' || club.category === selectedCategory;
    const matchesSearch =
      !searchQuery ||
      club.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      club.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      club.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesJoined && matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="bg-[#000a1e] text-white rounded-2xl p-6 shadow-campus flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-[#002147]">
        <div>
          <span className="bg-[#fcd400] text-[#000a1e] text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            Campus Organizations
          </span>
          <h2 className="font-heading font-extrabold text-2xl text-white mt-1">
            Student Clubs & Communities
          </h2>
          <p className="text-xs text-gray-300 mt-1 max-w-lg">
            Connect with 50+ registered campus organizations, attend weekly meetups, or register your own new club.
          </p>
        </div>

        <button
          onClick={() => setShowCreateModal(true)}
          className="bg-[#fcd400] text-[#000a1e] hover:bg-[#ffe16d] font-bold text-xs px-4 py-2.5 rounded-xl shadow-sm transition-transform active:scale-95 flex items-center gap-2 shrink-0"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          Start New Club
        </button>
      </div>

      {/* Tabs & Category Filter */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        {/* All vs Joined Filter */}
        <div className="bg-white p-1 rounded-xl border border-[#e2e2e5] flex items-center gap-1">
          <button
            onClick={() => setActiveTabFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors ${
              activeTabFilter === 'all'
                ? 'bg-[#000a1e] text-white'
                : 'text-gray-600 hover:text-[#000a1e]'
            }`}
          >
            Explore All ({clubs.length})
          </button>
          <button
            onClick={() => setActiveTabFilter('joined')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors flex items-center gap-1 ${
              activeTabFilter === 'joined'
                ? 'bg-[#000a1e] text-[#fcd400]'
                : 'text-gray-600 hover:text-[#000a1e]'
            }`}
          >
            <UserCheck className="w-3.5 h-3.5" />
            My Clubs ({clubs.filter((c) => c.isJoined).length})
          </button>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto w-full sm:w-auto pb-1 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${
                selectedCategory === cat
                  ? 'bg-[#002147] text-[#fcd400]'
                  : 'bg-white text-gray-600 hover:bg-[#eeeef0] border border-[#e2e2e5]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Clubs Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredClubs.length === 0 ? (
          <div className="col-span-full bg-white rounded-2xl p-10 text-center border border-[#e2e2e5]">
            <Users className="w-10 h-10 text-gray-300 mx-auto mb-3" />
            <h3 className="font-heading font-bold text-lg text-[#000a1e]">No clubs found</h3>
            <p className="text-xs text-gray-500 mt-1">Try switching tabs or searching for a different keyword.</p>
          </div>
        ) : (
          filteredClubs.map((club) => (
            <div
              key={club.id}
              className="bg-white rounded-2xl border border-[#e2e2e5] shadow-campus hover:shadow-campus-lg transition-all duration-200 overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Banner & Logo Header */}
                <div className="relative h-28 bg-gray-100">
                  <img src={club.bannerUrl} alt={club.name} className="w-full h-full object-cover" />
                  <div className="absolute -bottom-5 left-4 border-2 border-white rounded-2xl overflow-hidden w-14 h-14 bg-white shadow-md">
                    <img src={club.logoUrl} alt={club.name} className="w-full h-full object-cover" />
                  </div>
                  <span className="absolute top-3 right-3 bg-white/90 text-[#000a1e] font-bold text-[10px] px-2.5 py-0.5 rounded-full shadow-xs">
                    {club.category}
                  </span>
                </div>

                {/* Club Details */}
                <div className="pt-7 px-4 pb-3 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-heading font-bold text-base text-[#000a1e]">{club.name}</h3>
                  </div>
                  <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">{club.description}</p>

                  {/* Schedule & Meeting Info */}
                  <div className="bg-[#f3f3f6] p-2.5 rounded-xl space-y-1 text-xs text-gray-700 mt-2">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-[#002147]" />
                      <span>{club.meetingTime}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#002147]" />
                      <span className="truncate">{club.location}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="px-4 py-3 bg-[#f9f9fc] border-t border-[#eeeef0] flex items-center justify-between">
                <div className="flex items-center gap-1 text-xs text-gray-600 font-medium">
                  <Users className="w-3.5 h-3.5 text-[#74777f]" />
                  <span>
                    <strong className="text-[#000a1e]">{club.membersCount}</strong> members
                  </span>
                </div>

                <button
                  onClick={() => toggleJoinClub(club.id)}
                  className={`px-4 py-1.5 rounded-lg font-bold text-xs transition-all ${
                    club.isJoined
                      ? 'bg-emerald-50 text-emerald-700 border border-emerald-300 hover:bg-emerald-100'
                      : 'bg-[#000a1e] text-[#fcd400] hover:bg-[#002147]'
                  }`}
                >
                  {club.isJoined ? '✓ Joined Member' : '+ Join Club'}
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Start New Club Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-campus-lg border border-[#e2e2e5]">
            <div className="flex items-center justify-between mb-4 border-b border-[#eeeef0] pb-3">
              <h3 className="font-heading font-extrabold text-lg text-[#000a1e]">
                Register New Student Club
              </h3>
              <button onClick={() => setShowCreateModal(false)} className="text-gray-400 hover:text-gray-600">
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateClub} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-[#000a1e] mb-1">Club Name</label>
                <input
                  type="text"
                  required
                  value={newClubName}
                  onChange={(e) => setNewClubName(e.target.value)}
                  placeholder="e.g. AI & Robotics Society"
                  className="w-full bg-[#f9f9fc] border border-[#c4c6cf] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#002147]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#000a1e] mb-1">Category</label>
                <select
                  value={newClubCategory}
                  onChange={(e) => setNewClubCategory(e.target.value as any)}
                  className="w-full bg-[#f9f9fc] border border-[#c4c6cf] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#002147]"
                >
                  <option value="Tech & Engineering">Tech & Engineering</option>
                  <option value="Arts & Culture">Arts & Culture</option>
                  <option value="Academic & Career">Academic & Career</option>
                  <option value="Sports & Wellness">Sports & Wellness</option>
                  <option value="Social Cause">Social Cause</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-[#000a1e] mb-1">Description & Goals</label>
                <textarea
                  required
                  rows={3}
                  value={newClubDesc}
                  onChange={(e) => setNewClubDesc(e.target.value)}
                  placeholder="Briefly describe what your club does and who should join..."
                  className="w-full bg-[#f9f9fc] border border-[#c4c6cf] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#002147]"
                ></textarea>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-[#000a1e] mb-1">Meeting Time</label>
                  <input
                    type="text"
                    value={newClubSchedule}
                    onChange={(e) => setNewClubSchedule(e.target.value)}
                    placeholder="e.g. Wed @ 6:00 PM"
                    className="w-full bg-[#f9f9fc] border border-[#c4c6cf] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#002147]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-[#000a1e] mb-1">Location / Room</label>
                  <input
                    type="text"
                    value={newClubLocation}
                    onChange={(e) => setNewClubLocation(e.target.value)}
                    placeholder="e.g. Turing Hall 102"
                    className="w-full bg-[#f9f9fc] border border-[#c4c6cf] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#002147]"
                  />
                </div>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 text-gray-600 hover:text-[#000a1e]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#000a1e] text-[#fcd400] font-bold px-4 py-2 rounded-lg hover:bg-[#002147]"
                >
                  Create Club
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
