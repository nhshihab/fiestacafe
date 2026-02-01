
import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useSiteData } from '../App';

const MenuItemDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { data } = useSiteData();
  const navigate = useNavigate();
  
  const item = data.menu.find(m => m.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!item) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6">
        <h2 className="text-white text-3xl font-bold mb-4 uppercase tracking-tighter">Dish Not Found</h2>
        <p className="text-stone-500 mb-8 uppercase tracking-widest text-xs">The delicacy you're looking for might be out of season.</p>
        <Link to="/menu" className="bg-[var(--primary-color)] text-white px-8 py-4 font-bold uppercase tracking-widest text-xs rounded-lg shadow-xl shadow-orange-900/20">
          Return to Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-16">
      {/* Back Navigation */}
      <div className="mb-6 md:mb-10">
        <Link to="/menu" className="inline-flex items-center gap-2 text-stone-500 hover:text-white transition-colors group">
          <span className="material-symbols-outlined text-lg group-hover:-translate-x-1 transition-transform">arrow_back</span>
          <span className="font-bold uppercase tracking-[0.2em] text-[10px] sm:text-xs">Back to Menu</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 lg:gap-24 items-start">
        {/* Left Column: Image Display */}
        <div className="relative group w-full max-w-2xl mx-auto lg:mx-0">
          <div 
            className="aspect-[4/5] sm:aspect-square lg:aspect-[4/5] overflow-hidden shadow-2xl relative z-10"
            style={{ borderRadius: 'var(--border-radius)' }}
          >
            <img 
              src={item.imageUrl} 
              alt={item.name} 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-60" />
          </div>
          
          {/* Visual Accents */}
          <div 
            className="absolute -inset-3 sm:-inset-4 border border-[var(--primary-color)]/20 -z-0 opacity-40 group-hover:scale-105 transition-transform duration-700 hidden sm:block"
            style={{ borderRadius: 'var(--border-radius)' }}
          />
          <div className="absolute -top-6 -right-6 size-40 bg-[var(--primary-color)]/5 blur-3xl rounded-full opacity-50" />
          <div className="absolute -bottom-10 -left-10 size-56 bg-white/5 blur-3xl rounded-full opacity-30" />
        </div>

        {/* Right Column: Content Display */}
        <div className="flex flex-col space-y-6 md:space-y-10 py-2">
          <div className="space-y-4 md:space-y-6">
            <div className="flex items-center gap-3">
              <span className="bg-[var(--primary-color)]/10 text-[var(--primary-color)] px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-[0.2em] whitespace-nowrap">
                {item.category}
              </span>
              <div className="h-px flex-1 bg-white/10" />
            </div>
            
            <h1 className="text-white text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter leading-[1.1] md:leading-tight">
              {item.name}
            </h1>
            
            <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
              <span className="text-3xl sm:text-4xl font-bold text-[var(--primary-color)]">${item.price.toFixed(2)}</span>
              <span className="text-stone-500 uppercase text-[10px] sm:text-xs tracking-widest font-bold border-l border-white/10 pl-4">Chef's Signature Selection</span>
            </div>

            <div className="space-y-6">
              <p className="text-stone-200 text-lg sm:text-xl md:text-2xl leading-relaxed font-medium italic font-serif">
                "{item.description}"
              </p>
              
              <div className="pt-4 md:pt-8 space-y-6">
                <p className="text-stone-400 text-sm sm:text-base leading-relaxed max-w-xl">
                  At Fiesta Cafe, we believe the quality of ingredients defines the soul of a dish. This {item.name.toLowerCase()} is prepared daily using locally sourced produce and premium spices, ensuring an authentic explosion of flavors in every bite.
                </p>
                
                <div className="grid grid-cols-2 gap-4 border-y border-white/5 py-6 md:py-10">
                  <div className="space-y-1">
                    <p className="text-[10px] sm:text-xs text-stone-500 uppercase tracking-widest font-bold">Preparation</p>
                    <p className="text-white text-xs sm:text-sm font-bold uppercase tracking-tight">Artisan Hand-Crafted</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] sm:text-xs text-stone-500 uppercase tracking-widest font-bold">Serving</p>
                    <p className="text-white text-xs sm:text-sm font-bold uppercase tracking-tight">Fresh to Order</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 pt-4 md:pt-8">
            <Link 
              to="/reservations" 
              className="flex-[2] bg-[var(--primary-color)] text-white text-center py-5 md:py-6 font-bold uppercase tracking-[0.2em] text-xs sm:text-sm shadow-2xl shadow-orange-950/40 hover:brightness-110 active:scale-95 transition-all"
              style={{ borderRadius: 'var(--border-radius)' }}
            >
              Book a Table
            </Link>
            <button 
              onClick={() => navigate('/menu')}
              className="flex-1 px-8 py-5 md:py-6 border border-white/10 text-stone-400 hover:text-white hover:border-white/40 transition-all font-bold uppercase tracking-[0.2em] text-xs sm:text-sm bg-white/5"
              style={{ borderRadius: 'var(--border-radius)' }}
            >
              Back
            </button>
          </div>
        </div>
      </div>

      {/* Decorative Bottom Section */}
      <section className="mt-20 md:mt-32 pt-16 border-t border-white/5 text-center relative overflow-hidden">
        {/* Background Large Text (Responsive hiding/showing) */}
        <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 -z-10 pointer-events-none select-none opacity-5 hidden md:block">
          <h2 className="text-white text-[12vw] font-black uppercase tracking-tighter whitespace-nowrap">
            {item.name} • {item.name} • {item.name}
          </h2>
        </div>

        <div className="max-w-3xl mx-auto px-4 relative z-10">
          <span className="material-symbols-outlined text-[var(--primary-color)] text-4xl sm:text-5xl mb-6">restaurant</span>
          <p className="text-stone-300 text-xs sm:text-sm uppercase tracking-[0.4em] font-bold mb-8">The Art of Fine Dining</p>
          <p className="text-stone-500 text-sm sm:text-base italic leading-relaxed font-serif">
            "We don't just serve food; we serve memories on a plate. Each element of our {item.name.toLowerCase()} is designed to complement the other, creating a symphony of textures, temperatures, and tastes that linger long after the final bite."
          </p>
        </div>
      </section>
    </div>
  );
};

export default MenuItemDetail;
