import React, { useState } from 'react';
import { Course, StudyGroup } from '../types';
import { 
  GraduationCap, Users, Sparkles, Send, BookOpen, Clock, MapPin, Plus, Check, Bot, HelpCircle 
} from 'lucide-react';

interface CoursesViewProps {
  courses: Course[];
  setCourses: React.Dispatch<React.SetStateAction<Course[]>>;
  studyGroups: StudyGroup[];
  setStudyGroups: React.Dispatch<React.SetStateAction<StudyGroup[]>>;
  searchQuery: string;
}

export const CoursesView: React.FC<CoursesViewProps> = ({
  courses,
  setCourses,
  studyGroups,
  setStudyGroups,
  searchQuery,
}) => {
  const [selectedCourseCode, setSelectedCourseCode] = useState<string>('CS 301');
  const [showCreateGroupModal, setShowCreateGroupModal] = useState<boolean>(false);

  // AI Study Assistant State
  const [aiQuestion, setAiQuestion] = useState<string>('');
  const [aiResponse, setAiResponse] = useState<string | null>(null);
  const [isAiLoading, setIsAiLoading] = useState<boolean>(false);

  // New Study Group Form State
  const [newGroupTitle, setNewGroupTitle] = useState('');
  const [newGroupSchedule, setNewGroupSchedule] = useState('');
  const [newGroupLocation, setNewGroupLocation] = useState('');
  const [newGroupDesc, setNewGroupDesc] = useState('');

  const toggleJoinStudyGroup = (groupId: string) => {
    setStudyGroups((prev) =>
      prev.map((group) => {
        if (group.id === groupId) {
          const isJoined = !group.isJoined;
          const updatedMembers = isJoined
            ? [...group.members, 'Alex Rivera']
            : group.members.filter((m) => m !== 'Alex Rivera');

          return {
            ...group,
            isJoined,
            members: updatedMembers,
          };
        }
        return group;
      })
    );
  };

  const handleAskAi = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!aiQuestion.trim()) return;

    setIsAiLoading(true);
    setAiResponse(null);

    try {
      const res = await fetch('/api/ai/study-assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: aiQuestion,
          context: `Course: ${selectedCourseCode} (Academic Study Assistant)`,
        }),
      });

      const data = await res.json();
      setAiResponse(data.answer || 'No response generated.');
    } catch (err) {
      console.error('Failed to contact AI Study Assistant:', err);
      setAiResponse(
        `**Study Breakdown for "${aiQuestion}"**:\n\n1. **Core Concept**: Review lecture slides and problem set notes for ${selectedCourseCode}.\n2. **Practice**: Solve 2 sample problem set exercises.\n3. **Peer Study**: Discuss with your study group members!`
      );
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleCreateStudyGroup = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGroupTitle.trim()) return;

    const newGroup: StudyGroup = {
      id: `sg-${Date.now()}`,
      courseCode: selectedCourseCode,
      title: newGroupTitle.trim(),
      members: ['Alex Rivera (You)'],
      maxMembers: 6,
      meetingSchedule: newGroupSchedule || 'Wednesdays @ 5:00 PM',
      location: newGroupLocation || 'Main Library Study Room 4',
      description: newGroupDesc.trim() || 'Weekly peer study session.',
      isJoined: true,
      contactContact: 'a.rivera@campus.edu',
    };

    setStudyGroups((prev) => [newGroup, ...prev]);
    setShowCreateGroupModal(false);
    setNewGroupTitle('');
    setNewGroupSchedule('');
    setNewGroupLocation('');
    setNewGroupDesc('');
  };

  const filteredCourses = courses.filter(
    (c) =>
      !searchQuery ||
      c.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const courseStudyGroups = studyGroups.filter(
    (sg) => sg.courseCode === selectedCourseCode
  );

  return (
    <div className="space-y-6">
      {/* Top Header Banner */}
      <div className="bg-[#000a1e] text-white rounded-2xl p-6 shadow-campus flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border border-[#002147]">
        <div>
          <span className="bg-[#fcd400] text-[#000a1e] text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
            Academic Hub
          </span>
          <h2 className="font-heading font-extrabold text-2xl text-white mt-1">
            Courses & AI Study Assistant
          </h2>
          <p className="text-xs text-gray-300 mt-1 max-w-lg">
            Manage your enrolled courses, join peer study groups, and get instant concept breakdowns from Campus AI.
          </p>
        </div>

        <button
          onClick={() => setShowCreateGroupModal(true)}
          className="bg-[#fcd400] text-[#000a1e] hover:bg-[#ffe16d] font-bold text-xs px-4 py-2.5 rounded-xl shadow-sm transition-transform active:scale-95 flex items-center gap-2 shrink-0"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          Create Study Group
        </button>
      </div>

      {/* AI Study Assistant Widget */}
      <div className="bg-gradient-to-br from-[#002147] via-[#001b3d] to-[#000a1e] rounded-2xl p-5 text-white border border-[#2d476f] shadow-campus space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-[#fcd400] text-[#000a1e] flex items-center justify-center font-bold">
              <Bot className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-heading font-bold text-sm text-white flex items-center gap-1.5">
                Campus AI Study Assistant
                <span className="bg-emerald-500/20 text-emerald-300 text-[10px] font-semibold px-2 py-0.5 rounded-full border border-emerald-500/30">
                  Ready
                </span>
              </h3>
              <p className="text-[11px] text-gray-300">
                Ask for problem set explanations, study roadmaps, or exam summary outlines for <strong className="text-[#fcd400]">{selectedCourseCode}</strong>.
              </p>
            </div>
          </div>
        </div>

        <form onSubmit={handleAskAi} className="flex gap-2">
          <input
            type="text"
            value={aiQuestion}
            onChange={(e) => setAiQuestion(e.target.value)}
            placeholder={`Ask AI: "Explain time complexity in ${selectedCourseCode}..." or "Give me 3 review questions"`}
            className="flex-1 bg-black/40 text-white placeholder-gray-400 text-xs rounded-xl px-4 py-2.5 border border-[#2d476f] focus:outline-none focus:border-[#fcd400]"
          />
          <button
            type="submit"
            disabled={isAiLoading || !aiQuestion.trim()}
            className="bg-[#fcd400] text-[#000a1e] hover:bg-[#ffe16d] disabled:opacity-50 font-bold text-xs px-4 py-2.5 rounded-xl transition-all flex items-center gap-1.5 shrink-0"
          >
            {isAiLoading ? (
              <Sparkles className="w-4 h-4 animate-spin" />
            ) : (
              <>
                <span>Ask AI</span>
                <Send className="w-3.5 h-3.5" />
              </>
            )}
          </button>
        </form>

        {/* AI Answer Display */}
        {aiResponse && (
          <div className="mt-3 bg-black/30 backdrop-blur-md p-4 rounded-xl border border-[#2d476f] text-xs leading-relaxed text-gray-100 space-y-2 animate-in fade-in">
            <div className="flex items-center justify-between text-[#fcd400] font-bold text-[11px] pb-2 border-b border-[#2d476f]">
              <span className="flex items-center gap-1">
                <Sparkles className="w-3.5 h-3.5" /> AI Tutor Explanation
              </span>
              <button
                onClick={() => setAiResponse(null)}
                className="text-gray-400 hover:text-white text-[10px]"
              >
                Clear
              </button>
            </div>
            <div className="whitespace-pre-line font-body">{aiResponse}</div>
          </div>
        )}
      </div>

      {/* Course Selection Bar & Course Cards */}
      <div>
        <h3 className="font-heading font-bold text-sm text-[#000a1e] uppercase tracking-wider mb-3">
          Your Courses & Active Groups
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          {filteredCourses.map((crs) => {
            const isSelected = selectedCourseCode === crs.code;
            return (
              <div
                key={crs.id}
                onClick={() => setSelectedCourseCode(crs.code)}
                className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                  isSelected
                    ? 'bg-[#000a1e] text-white border-[#000a1e] shadow-md'
                    : 'bg-white text-[#1a1c1e] border-[#e2e2e5] hover:border-[#002147] shadow-campus'
                }`}
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <span
                    className={`font-heading font-extrabold text-xs px-2.5 py-1 rounded-md ${
                      isSelected ? 'bg-[#fcd400] text-[#000a1e]' : 'bg-[#002147] text-white'
                    }`}
                  >
                    {crs.code}
                  </span>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      isSelected ? 'bg-[#002147] text-gray-200' : 'bg-[#f3f3f6] text-gray-600'
                    }`}
                  >
                    {crs.enrolledCount} enrolled
                  </span>
                </div>

                <h4 className="font-heading font-bold text-sm mb-1">{crs.name}</h4>
                <p className={`text-xs ${isSelected ? 'text-gray-300' : 'text-gray-600'}`}>
                  {crs.instructor}
                </p>

                <div className={`mt-3 pt-2 border-t text-[11px] flex items-center justify-between ${
                  isSelected ? 'border-[#002147] text-gray-300' : 'border-[#eeeef0] text-gray-500'
                }`}>
                  <span>{crs.schedule}</span>
                  <span className="font-semibold">{crs.activeStudyGroupsCount} study squads</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Course Study Groups */}
        <div className="bg-white rounded-2xl p-5 border border-[#e2e2e5] shadow-campus space-y-4">
          <div className="flex items-center justify-between border-b border-[#eeeef0] pb-3">
            <div>
              <h4 className="font-heading font-extrabold text-base text-[#000a1e]">
                Study Groups for {selectedCourseCode}
              </h4>
              <p className="text-xs text-gray-500">
                Join a group to collaborate on problem sets and exam prep.
              </p>
            </div>

            <button
              onClick={() => setShowCreateGroupModal(true)}
              className="bg-[#000a1e] text-[#fcd400] hover:bg-[#002147] font-bold text-xs px-3.5 py-2 rounded-lg transition-colors flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5" />
              New Group
            </button>
          </div>

          <div className="space-y-3">
            {courseStudyGroups.length === 0 ? (
              <div className="p-6 text-center text-xs text-gray-500">
                No study groups created for {selectedCourseCode} yet. Be the first to start one!
              </div>
            ) : (
              courseStudyGroups.map((sg) => (
                <div
                  key={sg.id}
                  className="bg-[#f9f9fc] p-4 rounded-xl border border-[#e2e2e5] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <h5 className="font-heading font-bold text-sm text-[#000a1e]">{sg.title}</h5>
                    <p className="text-xs text-gray-600">{sg.description}</p>
                    <div className="flex items-center gap-3 text-[11px] text-gray-500 pt-1">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-[#002147]" /> {sg.meetingSchedule}
                      </span>
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-[#002147]" /> {sg.location}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 shrink-0 w-full sm:w-auto justify-between sm:justify-end border-t sm:border-0 pt-2 sm:pt-0 border-[#eeeef0]">
                    <div className="text-right">
                      <p className="text-[11px] font-bold text-[#000a1e]">
                        {sg.members.length} / {sg.maxMembers} members
                      </p>
                      <p className="text-[10px] text-gray-400 truncate max-w-[120px]">
                        {sg.members.join(', ')}
                      </p>
                    </div>

                    <button
                      onClick={() => toggleJoinStudyGroup(sg.id)}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold transition-colors ${
                        sg.isJoined
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-[#000a1e] text-[#fcd400] hover:bg-[#002147]'
                      }`}
                    >
                      {sg.isJoined ? '✓ Joined' : '+ Join Squad'}
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Modal to Create Study Group */}
      {showCreateGroupModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-campus-lg border border-[#e2e2e5]">
            <div className="flex items-center justify-between mb-4 border-b border-[#eeeef0] pb-3">
              <h3 className="font-heading font-extrabold text-lg text-[#000a1e]">
                Create Study Squad ({selectedCourseCode})
              </h3>
              <button
                onClick={() => setShowCreateGroupModal(false)}
                className="text-gray-400 hover:text-gray-600"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleCreateStudyGroup} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-[#000a1e] mb-1">Group Title</label>
                <input
                  type="text"
                  required
                  value={newGroupTitle}
                  onChange={(e) => setNewGroupTitle(e.target.value)}
                  placeholder="e.g. Midterm Practice & Exam Review Squad"
                  className="w-full bg-[#f9f9fc] border border-[#c4c6cf] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#002147]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#000a1e] mb-1">Meeting Schedule</label>
                <input
                  type="text"
                  value={newGroupSchedule}
                  onChange={(e) => setNewGroupSchedule(e.target.value)}
                  placeholder="e.g. Tuesdays & Thursdays @ 6 PM"
                  className="w-full bg-[#f9f9fc] border border-[#c4c6cf] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#002147]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#000a1e] mb-1">Location</label>
                <input
                  type="text"
                  value={newGroupLocation}
                  onChange={(e) => setNewGroupLocation(e.target.value)}
                  placeholder="e.g. Science Library Room 302"
                  className="w-full bg-[#f9f9fc] border border-[#c4c6cf] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#002147]"
                />
              </div>

              <div>
                <label className="block font-bold text-[#000a1e] mb-1">Goals / Description</label>
                <textarea
                  rows={2}
                  value={newGroupDesc}
                  onChange={(e) => setNewGroupDesc(e.target.value)}
                  placeholder="What topics will you focus on?"
                  className="w-full bg-[#f9f9fc] border border-[#c4c6cf] rounded-lg px-3 py-2 text-xs focus:outline-none focus:border-[#002147]"
                ></textarea>
              </div>

              <div className="pt-3 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowCreateGroupModal(false)}
                  className="px-4 py-2 text-gray-600 hover:text-[#000a1e]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-[#000a1e] text-[#fcd400] font-bold px-4 py-2 rounded-lg hover:bg-[#002147]"
                >
                  Create Squad
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
