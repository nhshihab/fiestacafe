
import React, { useState } from 'react';
import { useSiteData } from '../App';

const Contact = () => {
  const { data, updateData } = useSiteData();
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newSub = {
      id: Date.now().toString(),
      name: formData.get('name') as string,
      email: formData.get('email') as string,
      message: formData.get('message') as string,
      date: new Date().toISOString()
    };
    updateData(prev => ({
      ...prev,
      contactSubmissions: [newSub, ...prev.contactSubmissions]
    }));
    setSubmitted(true);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 md:py-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h1 className="text-white text-5xl font-bold mb-6">Contact Us</h1>
          <p className="text-gray-400 mb-10">We'd love to hear from you. Whether you have a question about our menu, reservations, or events, our team is here to help.</p>
          
          <div className="space-y-8 mb-12">
            <div className="flex items-start gap-4">
              <span className="material-symbols-outlined text-[var(--primary-color)]">location_on</span>
              <div>
                <h3 className="text-white font-bold">Location</h3>
                <p className="text-gray-400 text-sm">123 Flavor Street, Culinary City, CA 90210</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="material-symbols-outlined text-[var(--primary-color)]">schedule</span>
              <div>
                <h3 className="text-white font-bold">Opening Hours</h3>
                <p className="text-gray-400 text-sm">{data.hours.weekday}</p>
                <p className="text-gray-400 text-sm">{data.hours.weekend}</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <span className="material-symbols-outlined text-[var(--primary-color)]">mail</span>
              <div>
                <h3 className="text-white font-bold">Contact</h3>
                <p className="text-gray-400 text-sm">contact@fiestacafe.com</p>
                <p className="text-gray-400 text-sm">(123) 456-7890</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white/5 p-8 border border-white/10 shadow-2xl" style={{ borderRadius: 'var(--border-radius)' }}>
          {submitted ? (
            <div className="text-center py-20">
              <span className="material-symbols-outlined text-green-500 text-5xl mb-4">send</span>
              <h2 className="text-white text-2xl font-bold">Message Sent!</h2>
              <p className="text-gray-400 mt-2">We'll get back to you as soon as possible.</p>
              <button onClick={() => setSubmitted(false)} className="mt-6 text-[var(--primary-color)] font-bold hover:underline">Send another message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <label className="block">
                <span className="text-gray-300 text-sm mb-1 block font-medium">Your Name</span>
                <input required name="name" type="text" className="w-full bg-black/40 border-white/10 rounded-lg text-white focus:ring-[var(--primary-color)] focus:border-[var(--primary-color)] outline-none" />
              </label>
              <label className="block">
                <span className="text-gray-300 text-sm mb-1 block font-medium">Email Address</span>
                <input required name="email" type="email" className="w-full bg-black/40 border-white/10 rounded-lg text-white focus:ring-[var(--primary-color)] focus:border-[var(--primary-color)] outline-none" />
              </label>
              <label className="block">
                <span className="text-gray-300 text-sm mb-1 block font-medium">Your Message</span>
                <textarea required name="message" rows={5} className="w-full bg-black/40 border-white/10 rounded-lg text-white focus:ring-[var(--primary-color)] focus:border-[var(--primary-color)] outline-none" />
              </label>
              <button className="w-full py-4 bg-[var(--primary-color)] text-white font-bold rounded-xl hover:opacity-90 transition-all text-lg shadow-xl shadow-orange-900/10">
                Send Message
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default Contact;
