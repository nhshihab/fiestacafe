
import React, { useState, useEffect } from 'react';
import { useSiteData } from '../App';
import { Link } from 'react-router-dom';

const Home = () => {
  const { data } = useSiteData();
  const { homepage, menu } = data;
  const [scrollY, setScrollY] = useState(0);
  
  // Parallax scroll listener
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Slideshow Configuration: Showing 2 items at once
  // "Transition Duration" (Interval) set to 1200ms
  const slideInterval = 1200; 
  const gap = 20; // 20px gap
  // "Transition Speed" (Animation) restored to 500ms as before
  const transitionSpeed = 500; 
  
  const [extendedMenu, setExtendedMenu] = useState([...menu, ...menu, ...menu]);
  const [currentIndex, setCurrentIndex] = useState(menu.length); 
  const [isTransitioning, setIsTransitioning] = useState(true);

  useEffect(() => {
    setExtendedMenu([...menu, ...menu, ...menu]);
  }, [menu]);

  useEffect(() => {
    const interval = setInterval(() => {
      handleNext();
    }, slideInterval);
    return () => clearInterval(interval);
  }, [currentIndex, menu.length, slideInterval]);

  const handleNext = () => {
    if (currentIndex >= menu.length * 2 - 1) {
      setIsTransitioning(true);
      setCurrentIndex(prev => prev + 1);
      setTimeout(() => {
        setIsTransitioning(false);
        setCurrentIndex(menu.length);
      }, transitionSpeed); 
    } else {
      setIsTransitioning(true);
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex <= menu.length) {
      setIsTransitioning(true);
      setCurrentIndex(prev => prev - 1);
      setTimeout(() => {
        setIsTransitioning(false);
        setCurrentIndex(menu.length * 2 - 1);
      }, transitionSpeed); 
    } else {
      setIsTransitioning(true);
      setCurrentIndex(prev => prev - 1);
    }
  };

  const goToSlide = (idx: number) => {
    setIsTransitioning(true);
    setCurrentIndex(menu.length + idx);
  };

  return (
    <div className="flex flex-col">
      {/* Reduced Hero Section with typical Parallax Effect */}
      <section className="relative h-[380px] md:h-[500px] flex flex-col justify-center items-center px-4 md:px-10 overflow-hidden">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ 
            backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.7)), url(${homepage.heroImage})`,
            transform: `translateY(${scrollY * 0.3}px)`,
            height: '130%', // Overflow to prevent gaps when translating
            top: '-15%'
          }}
        />
        <div className="relative z-10 max-w-5xl mx-auto w-full text-center">
          <h1 className="text-white text-4xl md:text-7xl font-bold mb-4 leading-[1.1] tracking-tighter">
            {homepage.heroTitle}
          </h1>
          <p className="text-white/80 text-base md:text-lg mb-8 max-w-xl mx-auto font-medium">
            {homepage.heroSubtitle}
          </p>
          <Link 
            to="/reservations" 
            className="inline-flex items-center px-8 py-4 bg-[var(--primary-color)] text-white font-bold uppercase tracking-[0.2em] text-xs rounded-[var(--border-radius)] hover:brightness-110 transition-all shadow-2xl shadow-orange-950/40 active:scale-95"
          >
            Explore & Book
          </Link>
        </div>
      </section>

      {/* Signature Creations Slideshow Section - Showing 2 items */}
      <section className="bg-[var(--bg-dark)] pt-20 pb-4 px-6 md:px-12">
        <div className="max-w-[1200px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
            <div className="space-y-2">
              <h2 className="text-white text-4xl font-bold leading-tight tracking-tight">Our Signature Creations</h2>
              <p style={{ color: 'rgb(255 255 255 / 0.7)' }} className="text-lg font-medium">Indulge in our carefully curated selection of dishes.</p>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={handlePrev}
                className="size-12 rounded-full border border-stone-700 flex items-center justify-center text-white hover:bg-stone-800 transition-all active:scale-90"
              >
                <span className="material-symbols-outlined text-xl">arrow_back</span>
              </button>
              <button 
                onClick={handleNext}
                className="size-12 rounded-full border border-stone-700 flex items-center justify-center text-white hover:bg-stone-800 transition-all active:scale-90"
              >
                <span className="material-symbols-outlined text-xl">arrow_forward</span>
              </button>
            </div>
          </div>

          <div className="relative overflow-hidden">
            <div 
              className={`flex ${isTransitioning ? 'transition-transform duration-[500ms] cubic-bezier(0.4, 0, 0.2, 1)' : ''}`}
              style={{ 
                transform: `translateX(calc(-${currentIndex * 50}% - ${currentIndex * (gap / 2)}px))`,
                gap: `${gap}px`
              }}
            >
              {extendedMenu.map((item, index) => (
                <div 
                  key={`${item.id}-${index}`} 
                  className="w-[calc(50%-10px)] min-w-[calc(50%-10px)] flex-shrink-0 group/card"
                >
                  <Link 
                    to={`/menu/${item.id}`}
                    className="relative aspect-[16/11] md:aspect-[16/10] overflow-hidden bg-stone-900 shadow-2xl flex flex-col justify-end group-hover/card:ring-1 ring-[var(--primary-color)]/20 transition-all block"
                    style={{ borderRadius: '1.5rem' }}
                  >
                    <img 
                      src={item.imageUrl} 
                      alt={item.name} 
                      className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover/card:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-95" />
                    
                    <div className="relative p-6 md:p-10 pb-10 flex flex-col">
                      <div className="mb-3">
                        <span className="bg-[var(--primary-color)] text-white px-3 py-1.5 text-[10px] font-bold uppercase tracking-widest" style={{ borderRadius: '4px' }}>
                          {item.category.toUpperCase()}
                        </span>
                      </div>
                      <h3 className="text-white text-2xl md:text-3xl font-bold mb-2 tracking-tight group-hover/card:text-[var(--primary-color)] transition-colors line-clamp-1">{item.name}</h3>
                      <p className="text-stone-300 text-xs md:text-sm leading-relaxed line-clamp-2 opacity-80 mb-4">
                        {item.description}
                      </p>
                      
                      <div className="flex items-baseline gap-2">
                        <span className="text-stone-500 text-[10px] font-bold uppercase tracking-widest">Price</span>
                        <span className="text-[var(--primary-color)] font-bold text-xl md:text-2xl">${item.price.toFixed(2)}</span>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>

            {/* Pagination Indicators */}
            <div className="absolute bottom-6 right-12 flex gap-2 z-10">
              {menu.map((_, i) => (
                <button
                  key={i}
                  onClick={() => goToSlide(i)}
                  className={`h-1 transition-all duration-300 rounded-full ${
                    (currentIndex % menu.length) === i 
                      ? 'w-8 bg-[var(--primary-color)]' 
                      : 'w-4 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="bg-stone-900/20 py-16 px-4 border-t border-white/5">
        <div className="max-w-2xl mx-auto text-center space-y-8">
          <div className="flex justify-center gap-1.5">
            {[1,2,3,4,5].map(i => (
              <span 
                key={i} 
                className="material-symbols-outlined text-[var(--primary-color)] text-3xl"
                style={{ fontVariationSettings: "'FILL' 1, 'wght' 400, 'GRAD' 0, 'opsz' 24" }}
              >
                star
              </span>
            ))}
          </div>
          <blockquote className="text-white text-2xl md:text-3xl font-serif italic leading-relaxed opacity-90">
            "{homepage.testimonialText}"
          </blockquote>
          <div className="pt-4 border-t border-white/10 w-24 mx-auto">
            <cite className="text-stone-500 font-bold uppercase tracking-[0.4em] not-italic text-[10px]">
              {homepage.testimonialAuthor}
            </cite>
          </div>
        </div>
      </section>

      {/* Call to Action - Bright Aesthetic Button */}
      <section className="py-20 text-center">
        <Link 
          to="/menu" 
          className="relative px-14 py-5 border border-white/40 text-white/80 hover:text-white hover:border-white active:text-white transition-all duration-300 font-bold uppercase tracking-[0.4em] text-[11px] inline-block"
          style={{ borderRadius: 'var(--border-radius)' }}
        >
          Explore Full Menu
        </Link>
      </section>
    </div>
  );
};

export default Home;
