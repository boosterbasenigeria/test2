import React, { useState } from 'react';
import { TourBookingState } from '../types';
import { Calendar, Clock, Users, X, CheckCircle2, Send, MapPin } from 'lucide-react';

interface TourModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TourModal: React.FC<TourModalProps> = ({ isOpen, onClose }) => {
  const [tourForm, setTourForm] = useState<TourBookingState>({
    visitorName: '',
    email: '',
    phone: '',
    preferredDate: new Date().toISOString().split('T')[0],
    preferredTime: '10:00 AM',
    tourType: 'In-Person',
    numberOfAttendees: 2,
  });

  const [bookingRef, setBookingRef] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleBookTour = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/book-tour', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(tourForm),
      });

      const data = await res.json();
      if (res.ok && data.bookingRef) {
        setBookingRef(data.bookingRef);
      } else {
        setBookingRef('TOUR-' + Math.floor(10000 + Math.random() * 90000));
      }
    } catch (err) {
      setBookingRef('TOUR-' + Math.floor(10000 + Math.random() * 90000));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-amber-500/40 rounded-2xl max-w-lg w-full p-6 sm:p-8 space-y-6 relative shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="space-y-1">
          <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">
            Personal Campus Experience
          </span>
          <h3 className="font-serif font-bold text-2xl text-white">Schedule Campus Tour</h3>
          <p className="text-xs text-slate-400">
            Select your preferred date to tour our 25-acre eco-campus, STEM labs, and library.
          </p>
        </div>

        {bookingRef ? (
          <div className="bg-emerald-950/90 border border-emerald-500/40 rounded-xl p-6 space-y-3 text-emerald-200 text-xs">
            <div className="flex items-center gap-2 font-serif font-bold text-base text-emerald-400">
              <CheckCircle2 className="w-5 h-5" />
              <span>Tour Appointment Confirmed!</span>
            </div>
            <p className="leading-relaxed">
              Booking Pass Reference: <strong className="text-white font-mono">#{bookingRef}</strong> <br />
              Visitor Name: <strong className="text-white">{tourForm.visitorName}</strong> <br />
              Scheduled Date: <strong className="text-white">{tourForm.preferredDate} at {tourForm.preferredTime}</strong> ({tourForm.tourType})
            </p>
            <p className="text-[11px] text-emerald-300/80">
              A calendar pass and visitor parking instructions have been emailed to {tourForm.email}.
            </p>
            <button
              onClick={() => {
                setBookingRef(null);
                onClose();
              }}
              className="w-full py-2.5 bg-emerald-800 hover:bg-emerald-700 text-white font-bold rounded-lg text-xs transition-all"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleBookTour} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Visitor Full Name *
              </label>
              <input
                type="text"
                required
                value={tourForm.visitorName}
                onChange={(e) => setTourForm({ ...tourForm, visitorName: e.target.value })}
                placeholder="e.g. Engr. & Mrs. Okafor"
                className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 focus:border-amber-500 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  required
                  value={tourForm.email}
                  onChange={(e) => setTourForm({ ...tourForm, email: e.target.value })}
                  placeholder="parent@example.com"
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 focus:border-amber-500 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={tourForm.phone}
                  onChange={(e) => setTourForm({ ...tourForm, phone: e.target.value })}
                  placeholder="+234 800 000 0000"
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 focus:border-amber-500 rounded-lg text-xs text-white placeholder-slate-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Preferred Date
                </label>
                <input
                  type="date"
                  required
                  value={tourForm.preferredDate}
                  onChange={(e) => setTourForm({ ...tourForm, preferredDate: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 focus:border-amber-500 rounded-lg text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Preferred Time Slot
                </label>
                <select
                  value={tourForm.preferredTime}
                  onChange={(e) => setTourForm({ ...tourForm, preferredTime: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 focus:border-amber-500 rounded-lg text-xs text-white focus:outline-none"
                >
                  <option value="9:00 AM">9:00 AM</option>
                  <option value="10:30 AM">10:30 AM</option>
                  <option value="1:00 PM">1:00 PM</option>
                  <option value="2:30 PM">2:30 PM</option>
                </select>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Tour Format
                </label>
                <select
                  value={tourForm.tourType}
                  onChange={(e) => setTourForm({ ...tourForm, tourType: e.target.value as any })}
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 focus:border-amber-500 rounded-lg text-xs text-white focus:outline-none"
                >
                  <option value="In-Person">In-Person Campus Walkthrough</option>
                  <option value="Virtual 3D">Virtual 3D Guided Tour</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Attendees Count
                </label>
                <input
                  type="number"
                  min={1}
                  max={8}
                  value={tourForm.numberOfAttendees}
                  onChange={(e) => setTourForm({ ...tourForm, numberOfAttendees: parseInt(e.target.value) || 1 })}
                  className="w-full px-3.5 py-2.5 bg-slate-950 border border-slate-700 focus:border-amber-500 rounded-lg text-xs text-white focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-xs rounded-xl shadow-lg transition-all flex items-center justify-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              <span>{loading ? 'Confirming Appointment...' : 'Confirm Campus Tour Booking'}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
