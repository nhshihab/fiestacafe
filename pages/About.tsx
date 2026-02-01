
import React from 'react';
import { useSiteData } from '../App';

const About = () => {
  const { data } = useSiteData();
  const { homepage } = data;

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 md:py-24">
      <h1 className="text-white text-5xl md:text-6xl font-bold text-center mb-16 leading-tight max-w-4xl mx-auto">
        Crafted with Passion: The Story of Fiesta Cafe
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mb-24">
        <div className="lg:col-span-3">
          <h2 className="text-white text-3xl font-bold mb-6">A Legacy of Flavor</h2>
          <div className="space-y-6 text-gray-400 text-lg leading-relaxed">
            <p>{homepage.aboutText1}</p>
            <p>{homepage.aboutText2}</p>
            <p>From our warm, inviting ambiance to our meticulously curated menu, every detail at Fiesta Cafe is designed to transport you. Our mission is to provide an unforgettable experience where every guest feels like family, and every plate tells a story of passion and dedication.</p>
          </div>
        </div>
        <div className="lg:col-span-2">
           <div className="overflow-hidden aspect-square shadow-2xl" style={{ borderRadius: 'var(--border-radius)' }}>
             <img src={homepage.aboutImage} alt="Restaurant interior" className="w-full h-full object-cover" />
           </div>
        </div>
      </div>

      <div className="bg-white/5 p-8 md:p-12 flex flex-col md:flex-row items-center gap-12" style={{ borderRadius: 'var(--border-radius)' }}>
        <div 
          className="size-48 md:size-64 shrink-0 rounded-full overflow-hidden border-4" 
          style={{ borderColor: 'var(--primary-color)' }}
        >
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDQSqFmJBy2iuVNUcxWsiMc7idI-eusPeEEEGsmG2cPbyRBL77OnA7X0-zLkz-suBWjEVaNeTRoGOwdwtTaBb6Mii6LS7yeOAq3wDG-Kwhp86J5184p9Ty3831fFpYT6wqBpkzeW-XzN9YLlw_-8-yNwcDpmPvcPFbnxbUbvM9XXX2zbBk3AGBQxcKfLcD8FdXAZ_feubOhaiWazGlBi8FW_rFHn734cT250If8w0qxOhFtc28rLLQRqwQnsKUOSzEFRizH8DT8zmxU" alt="Chef" className="w-full h-full object-cover" />
        </div>
        <div>
          <h3 className="text-white text-3xl font-bold">Chef Alejandro Vargas</h3>
          <p className="text-[var(--primary-color)] font-bold mb-4 uppercase text-sm tracking-widest">Head Chef & Co-Founder</p>
          <p className="text-gray-300 text-xl italic mb-6">"Food is memory. Every ingredient has a story, every dish a soul. My passion is to bring those stories to your plate."</p>
          <p className="text-gray-400 leading-relaxed">With over twenty years of experience in Michelin-starred kitchens across the globe, Chef Alejandro brings a world of expertise and a heart full of passion to Fiesta Cafe.</p>
        </div>
      </div>
    </div>
  );
};

export default About;
