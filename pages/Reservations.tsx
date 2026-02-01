
import React, { useState } from 'react';
import { useSiteData } from '../App';
import { Reservation } from '../types';

const Reservations = () => {
  const { updateData } = useSiteData();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '19:00',
    guests: 2,
    requests: ''
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      // 1. Submit to Formspree
      const response = await fetch("https://formspree.io/f/xykgvbab", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          ...formData,
          _subject: `New Reservation Request - ${formData.name}`,
        })
      });

      if (response.ok) {
        // 2. Also log to internal system
        const newReservation: Reservation = {
          ...formData,
          id: Math.random().toString(36).substr(2, 9),
          status: 'pending',
          createdAt: new Date().toISOString()
        };

        updateData(prev => ({
          ...prev,
          reservations: [newReservation, ...prev.reservations]
        }));

        setSubmitted(true);
      } else {
        alert("There was an issue submitting your request. Please try again or call us.");
      }
    } catch (err) {
      console.error("Submission error:", err);
      alert("Something went wrong. Please check your connection.");
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-32 text-center">
        <div className="size-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
          <span className="material-symbols-outlined text-4xl">check_circle</span>
        </div>
        <h1 className="text-white text-4xl font-bold mb-4">Table Reserved!</h1>
        <p className="text-gray-400 mb-8">Thank you, {formData.name}. We've received your request and will send a confirmation to {formData.email} shortly.</p>
        <button onClick={() => setSubmitted(false)} className="text-[var(--primary-color)] font-bold hover:underline">Make another reservation</button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12 md:py-24">
      <div className="text-center mb-12">
        <h1 className="text-white text-4xl md:text-5xl font-bold mb-4">Book Your Table</h1>
        <p className="text-gray-400">Join us for an unforgettable dining experience.</p>
      </div>

      <div className="bg-white/5 p-8 border border-white/10" style={{ borderRadius: 'var(--border-radius)' }}>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="col-span-1 md:col-span-2">
            <h2 className="text-white text-xl font-bold mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-[var(--primary-color)]">event</span>
              Reservation Details
            </h2>
          </div>

          <label className="block">
            <span className="text-gray-300 text-sm mb-1 block font-medium">Date</span>
            <input 
              required
              type="date" 
              name="date"
              className="w-full bg-black/40 border-white/10 rounded-lg text-white focus:ring-[var(--primary-color)] focus:border-[var(--primary-color)] outline-none"
              value={formData.date}
              onChange={e => setFormData({...formData, date: e.target.value})}
            />
          </label>

          <label className="block">
            <span className="text-gray-300 text-sm mb-1 block font-medium">Time</span>
            <select 
              name="time"
              className="w-full bg-black/40 border-white/10 rounded-lg text-white focus:ring-[var(--primary-color)] focus:border-[var(--primary-color)] outline-none"
              value={formData.time}
              onChange={e => setFormData({...formData, time: e.target.value})}
            >
              {['17:00', '17:30', '18:00', '18:30', '19:00', '19:30', '20:00', '20:30', '21:00', '21:30', '22:00'].map(t => (
                <option key={t} value={t} className="bg-stone-900">{t}</option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="text-gray-300 text-sm mb-1 block font-medium">Number of Guests</span>
            <input 
              required
              name="guests"
              type="number" min="1" max="20"
              className="w-full bg-black/40 border-white/10 rounded-lg text-white focus:ring-[var(--primary-color)] focus:border-[var(--primary-color)] outline-none"
              value={formData.guests}
              onChange={e => setFormData({...formData, guests: parseInt(e.target.value)})}
            />
          </label>

          <div className="col-span-1 md:col-span-2 mt-4">
            <h2 className="text-white text-xl font-bold mb-4 flex items-center gap-2">
              <span className="material-symbols-outlined text-[var(--primary-color)]">person</span>
              Contact Info
            </h2>
          </div>

          <label className="block">
            <span className="text-gray-300 text-sm mb-1 block font-medium">Full Name</span>
            <input 
              required
              name="name"
              type="text" 
              className="w-full bg-black/40 border-white/10 rounded-lg text-white focus:ring-[var(--primary-color)] focus:border-[var(--primary-color)] outline-none"
              placeholder="John Doe"
              value={formData.name}
              onChange={e => setFormData({...formData, name: e.target.value})}
            />
          </label>

          <label className="block">
            <span className="text-gray-300 text-sm mb-1 block font-medium">Email Address</span>
            <input 
              required
              name="email"
              type="email" 
              className="w-full bg-black/40 border-white/10 rounded-lg text-white focus:ring-[var(--primary-color)] focus:border-[var(--primary-color)] outline-none"
              placeholder="john@example.com"
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
            />
          </label>

          <label className="block col-span-1 md:col-span-2">
            <span className="text-gray-300 text-sm mb-1 block font-medium">Special Requests (Optional)</span>
            <textarea 
              name="requests"
              rows={3}
              className="w-full bg-black/40 border-white/10 rounded-lg text-white focus:ring-[var(--primary-color)] focus:border-[var(--primary-color)] outline-none"
              placeholder="Anniversaries, dietary restrictions..."
              value={formData.requests}
              onChange={e => setFormData({...formData, requests: e.target.value})}
            />
          </label>

          <div className="col-span-1 md:col-span-2 pt-4">
            <button 
              type="submit" 
              disabled={submitting}
              className="w-full py-4 bg-[var(--primary-color)] text-white font-bold rounded-xl hover:opacity-90 disabled:opacity-50 transition-all text-lg shadow-xl shadow-orange-900/10 flex items-center justify-center gap-2"
            >
              {submitting ? (
                <>
                  <div className="size-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Processing...
                </>
              ) : 'Confirm Reservation'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Reservations;
