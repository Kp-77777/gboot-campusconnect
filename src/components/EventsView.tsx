import React, { useState } from 'react';
import { CampusEvent } from '../types';
import { 
  Calendar as CalendarIcon, Clock, MapPin, Users, Check, Sparkles, Filter, Plus, Share2, Info 
} from 'lucide-react';

interface EventsViewProps {
  events: CampusEvent[];
  setEvents: React.Dispatch<React.SetStateAction<CampusEvent[]>>;
  searchQuery: string;
}

export const EventsView: React.FC<EventsViewProps> = ({ events, setEvents, searchQuery }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedEventModal, setSelectedEventModal] = useState<CampusEvent | null>(null);
  const [rsvpToast, setRsvpToast] = useState<string | null>(null);

  const categories = ['All', 'Academic', 'Social', 'Career', 'Sports'];

  const toggleRSVP = (eventId: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setEvents((prev) =>
      prev.map((event) => {
        if (event.id === eventId) {
          const isAttending = !event.isAttending;
          const newCount = isAttending ? event.attendeeCount + 1 : event.attendeeCount - 1;
          
          const statusText = isAttending
            ? `You're going to "${event.title}"!`
            : `RSVP cancelled for "${event.title}".`;
          setRsvpToast(statusText);
          setTimeout(() => setRsvpToast(null), 3000);

          return {
            ...event,
            isAttending,
            attendeeCount: newCount,
          };
        }
        return event;
      })
    );
  };

  const filteredEvents = events.filter((event) => {
    const matchesCat = selectedCategory === 'All' || event.category === selectedCategory;
    const matchesSearch =
      !searchQuery ||
      event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      event.organizer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Page Header Banner */}
      <div className="bg-gradient-to-r from-[#000a1e] to-[#002147] rounded-2xl p-6 text-white shadow-campus flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="bg-[#fcd400] text-[#000a1e] text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Campus Calendar
            </span>
            <span className="text-gray-300 text-xs">Spring Term 2026</span>
          </div>
          <h2 className="font-heading font-extrabold text-2xl text-white">Campus Events & RSVPs</h2>
          <p className="text-xs text-gray-300 mt-1 max-w-lg">
            Discover hackathons, guest keynotes, concerts, and intramurals. RSVP to hold your spot and receive calendar updates.
          </p>
        </div>

        <button
          onClick={() => {
            alert('Host an event request submitted to Campus Activities Board!');
          }}
          className="bg-[#fcd400] text-[#000a1e] hover:bg-[#ffe16d] font-bold text-xs px-4 py-2.5 rounded-xl shadow-sm transition-transform active:scale-95 flex items-center gap-2 shrink-0"
        >
          <Plus className="w-4 h-4 stroke-[2.5]" />
          Submit Event Proposal
        </button>
      </div>

      {/* RSVP Confirmation Toast */}
      {rsvpToast && (
        <div className="bg-emerald-600 text-white text-xs font-semibold px-4 py-3 rounded-xl shadow-md flex items-center gap-2 animate-bounce">
          <Check className="w-4 h-4" />
          <span>{rsvpToast}</span>
        </div>
      )}

      {/* Category Pills Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        <Filter className="w-4 h-4 text-[#74777f] shrink-0" />
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
              selectedCategory === cat
                ? 'bg-[#000a1e] text-[#fcd400]'
                : 'bg-white text-[#44474e] hover:bg-[#eeeef0] border border-[#e2e2e5]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Events Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {filteredEvents.length === 0 ? (
          <div className="col-span-full bg-white rounded-2xl p-10 text-center border border-[#e2e2e5]">
            <CalendarIcon className="w-10 h-10 text-gray-300 mx-auto mb-3" />
            <h3 className="font-heading font-bold text-lg text-[#000a1e]">No events match your search</h3>
            <p className="text-xs text-gray-500 mt-1">Try selecting a different category filter or clearing your search.</p>
          </div>
        ) : (
          filteredEvents.map((evt) => (
            <div
              key={evt.id}
              onClick={() => setSelectedEventModal(evt)}
              className="bg-white rounded-2xl border border-[#e2e2e5] shadow-campus hover:shadow-campus-lg transition-all duration-200 overflow-hidden cursor-pointer group flex flex-col justify-between"
            >
              <div>
                {/* Event Cover Image & Date Overlay */}
                <div className="relative h-44 overflow-hidden bg-gray-100">
                  <img
                    src={evt.imageUrl}
                    alt={evt.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-3 left-3 bg-[#000a1e]/90 backdrop-blur-md text-white rounded-xl px-3 py-1.5 text-center shadow-md">
                    <p className="text-[10px] font-bold text-[#fcd400] uppercase">
                      {evt.date.split(' ')[0]}
                    </p>
                    <p className="text-sm font-extrabold font-heading">
                      {evt.date.split(' ')[1]?.replace(',', '')}
                    </p>
                  </div>

                  <span className="absolute top-3 right-3 bg-white/95 text-[#000a1e] font-bold text-[10px] px-2.5 py-1 rounded-full shadow-sm">
                    {evt.category}
                  </span>
                </div>

                {/* Content */}
                <div className="p-4 space-y-2">
                  <p className="text-[11px] font-bold text-[#002147] tracking-wide uppercase">
                    {evt.organizer}
                  </p>
                  <h3 className="font-heading font-bold text-base text-[#000a1e] group-hover:text-[#002147] transition-colors leading-snug">
                    {evt.title}
                  </h3>
                  <p className="text-xs text-gray-600 font-body line-clamp-2 leading-relaxed">
                    {evt.description}
                  </p>

                  <div className="pt-2 space-y-1 text-xs text-gray-600">
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-[#002147]" />
                      <span>{evt.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#002147]" />
                      <span className="truncate">{evt.location}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Bottom Footer & RSVP Action */}
              <div className="px-4 py-3 bg-[#f9f9fc] border-t border-[#eeeef0] flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs text-gray-600 font-medium">
                  <Users className="w-3.5 h-3.5 text-[#74777f]" />
                  <span>
                    <strong className="text-[#000a1e]">{evt.attendeeCount}</strong> students going
                  </span>
                </div>

                <button
                  onClick={(e) => toggleRSVP(evt.id, e)}
                  className={`px-3.5 py-1.5 rounded-lg font-bold text-xs transition-all ${
                    evt.isAttending
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700'
                      : 'bg-[#000a1e] text-[#fcd400] hover:bg-[#002147]'
                  }`}
                >
                  {evt.isAttending ? '✓ Going' : '+ RSVP'}
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Event Details Modal */}
      {selectedEventModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-campus-lg border border-[#e2e2e5] animate-in fade-in zoom-in duration-200">
            <div className="relative h-48">
              <img
                src={selectedEventModal.imageUrl}
                alt={selectedEventModal.title}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedEventModal(null)}
                className="absolute top-3 right-3 bg-black/60 text-white rounded-full p-1.5 hover:bg-black"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <span className="bg-[#f0f4fa] text-[#002147] text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase">
                  {selectedEventModal.category} • Organized by {selectedEventModal.organizer}
                </span>
                <h3 className="font-heading font-extrabold text-xl text-[#000a1e] mt-2">
                  {selectedEventModal.title}
                </h3>
              </div>

              <div className="bg-[#f3f3f6] p-3.5 rounded-xl space-y-2 text-xs text-[#1a1c1e]">
                <div className="flex items-center gap-2">
                  <CalendarIcon className="w-4 h-4 text-[#002147]" />
                  <span className="font-semibold">{selectedEventModal.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-[#002147]" />
                  <span>{selectedEventModal.time}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#002147]" />
                  <span className="font-medium">{selectedEventModal.location}</span>
                </div>
              </div>

              <div>
                <h4 className="font-bold text-xs text-[#000a1e] uppercase tracking-wider mb-1">
                  About Event
                </h4>
                <p className="text-xs text-gray-700 leading-relaxed font-body">
                  {selectedEventModal.description}
                </p>
              </div>

              {/* Tags */}
              <div className="flex gap-1.5 flex-wrap">
                {selectedEventModal.tags.map((t) => (
                  <span key={t} className="bg-[#eeeef0] text-[#000a1e] text-[10px] font-bold px-2 py-0.5 rounded-md">
                    #{t}
                  </span>
                ))}
              </div>

              <div className="pt-2 flex items-center justify-between border-t border-[#eeeef0]">
                <div className="text-xs text-gray-600">
                  <strong className="text-[#000a1e]">{selectedEventModal.attendeeCount}</strong> RSVP'd
                </div>

                <button
                  onClick={() => {
                    toggleRSVP(selectedEventModal.id);
                    setSelectedEventModal(null);
                  }}
                  className={`px-5 py-2.5 rounded-xl font-bold text-xs ${
                    selectedEventModal.isAttending
                      ? 'bg-emerald-600 text-white'
                      : 'bg-[#000a1e] text-[#fcd400] hover:bg-[#002147]'
                  }`}
                >
                  {selectedEventModal.isAttending ? '✓ Change RSVP (Attending)' : 'RSVP Now'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
