
import React, { createContext, useContext, useEffect, useState } from 'react';
import { MemoryRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { useStore } from './store';
import { SiteData } from './types';
import Home from './pages/Home';
import Menu from './pages/Menu';
import MenuItemDetail from './pages/MenuItemDetail';
import About from './pages/About';
import Reservations from './pages/Reservations';
import Contact from './pages/Contact';
import AdminDashboard from './pages/Admin/Dashboard';

interface StoreContextType {
  data: SiteData;
  updateData: (updater: (prev: SiteData) => SiteData) => void;
  saveToDisk: () => Promise<void>;
  isLoading: boolean;
}

const StoreContext = createContext<StoreContextType | null>(null);

export const useSiteData = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useSiteData must be used within StoreProvider");
  return context;
};

const Header = () => {
  const { data } = useSiteData();
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const isAdmin = location.pathname.startsWith('/admin');

  // Close mobile menu on location change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  if (isAdmin) return null;

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Menu', path: '/menu' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header 
      className="flex items-center justify-between whitespace-nowrap border-b border-solid border-white/10 px-6 py-4 md:px-10 sticky top-0 z-50 transition-all duration-300"
      style={{ backgroundColor: 'var(--bg-dark)' }}
    >
      <Link to="/" className="flex items-center gap-3 text-white z-50">
        <div className="size-8 text-[var(--primary-color)] transition-transform hover:scale-110">
          <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
            <path clipRule="evenodd" d="M39.475 21.6262C40.358 21.4363 40.6863 21.5589 40.7581 21.5934C40.7876 21.655 40.8547 21.857 40.8082 22.3336C40.7408 23.0255 40.4502 24.0046 39.8572 25.2301C38.6799 27.6631 36.5085 30.6631 33.5858 33.5858C30.6631 36.5085 27.6632 38.6799 25.2301 39.8572C24.0046 40.4502 23.0255 40.7407 22.3336 40.8082C21.8571 40.8547 21.6551 40.7875 21.5934 40.7581C21.5589 40.6863 21.4363 40.358 21.6262 39.475C21.8562 38.4054 22.4689 36.9657 23.5038 35.2817C24.7575 33.2417 26.5497 30.9744 28.7621 28.762C30.9744 26.5497 33.2417 24.7574 35.2817 23.5037C36.9657 22.4689 38.4054 21.8562 39.475 21.6262ZM4.41189 29.2403L18.7597 43.5881C19.8813 44.7097 21.4027 44.9179 22.7217 44.7893C24.0585 44.659 25.5148 44.1631 26.9723 43.4579C29.9052 42.0387 33.2618 39.5667 36.4142 36.4142C39.5667 33.2618 42.0387 29.9052 43.4579 26.9723C44.1631 25.5148 44.659 24.0585 44.7893 22.7217C44.9179 21.4027 44.7097 19.8813 43.5881 18.7597L29.2403 4.41187C27.8527 3.02428 25.8765 3.02573 24.2861 3.36776C22.6081 3.72863 20.7334 4.58419 18.8396 5.74801C16.4978 7.18716 13.9881 9.18353 11.5858 11.5858C9.18354 13.988 7.18717 16.4978 5.74802 18.8396C4.58421 20.7334 3.72865 22.6081 3.36778 24.2861C3.02574 25.8765 3.02429 27.8527 4.41189 29.2403Z" fillRule="evenodd"></path>
          </svg>
        </div>
        <h2 className="text-white text-xl font-bold leading-tight tracking-[-0.015em] uppercase">Fiesta Cafe</h2>
      </Link>

      {/* Desktop Nav */}
      <div className="hidden md:flex flex-1 justify-end gap-8">
        <div className="flex items-center gap-9">
          {navLinks.map(link => (
            <Link 
              key={link.path} 
              to={link.path} 
              className={`text-sm font-bold leading-normal transition-colors uppercase tracking-widest ${location.pathname === link.path ? 'text-[var(--primary-color)]' : 'text-white hover:text-[var(--primary-color)]'}`}
            >
              {link.name}
            </Link>
          ))}
        </div>
        <Link 
          to="/reservations" 
          className="flex min-w-[140px] items-center justify-center overflow-hidden h-11 px-6 bg-[var(--primary-color)] text-white text-sm font-bold leading-normal tracking-[0.1em] uppercase hover:brightness-110 transition-all shadow-xl shadow-orange-950/20 active:scale-95"
          style={{ borderRadius: 'var(--border-radius)' }}
        >
          Book Now
        </Link>
      </div>

      {/* Mobile Hamburger Toggle */}
      <button 
        className="md:hidden text-white z-50 p-2 focus:outline-none"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        <span className="material-symbols-outlined text-3xl">
          {isMobileMenuOpen ? 'close' : 'menu'}
        </span>
      </button>

      {/* Polished Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 z-40 md:hidden bg-stone-950 transition-all duration-500 ease-in-out flex flex-col items-center justify-center gap-8 ${isMobileMenuOpen ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0'}`}
        style={{ backgroundColor: 'var(--bg-dark)' }}
      >
        {navLinks.map((link, idx) => (
          <Link 
            key={link.path} 
            to={link.path} 
            style={{ transitionDelay: `${idx * 50}ms` }}
            className={`text-2xl font-bold uppercase tracking-[0.2em] transition-all transform ${isMobileMenuOpen ? 'translate-y-0' : 'translate-y-10'} ${location.pathname === link.path ? 'text-[var(--primary-color)] scale-110' : 'text-white hover:text-[var(--primary-color)]'}`}
          >
            {link.name}
          </Link>
        ))}
        <Link 
          to="/reservations" 
          className={`mt-4 flex w-64 items-center justify-center h-14 bg-[var(--primary-color)] text-white text-lg font-bold uppercase tracking-[0.2em] transition-all transform duration-700 shadow-2xl shadow-orange-950/40 ${isMobileMenuOpen ? 'translate-y-0' : 'translate-y-10'}`}
          style={{ borderRadius: 'var(--border-radius)' }}
        >
          Book Now
        </Link>
      </div>
    </header>
  );
};

const Footer = () => {
  const { data } = useSiteData();
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  if (isAdmin) return null;

  return (
    <footer 
      className="mt-16 border-t border-solid border-white/10 px-6 py-12 md:px-10 text-gray-400 transition-colors"
      style={{ backgroundColor: 'var(--bg-dark)' }}
    >
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12 text-center md:text-left max-w-6xl mx-auto">
        <div className="space-y-4">
          <div className="flex items-center justify-center md:justify-start gap-3 text-white">
            <div className="size-6 text-[var(--primary-color)]">
              <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                <path d="M39.475 21.6262C40.358 21.4363 40.6863 21.5589 40.7581 21.5934C40.7876 21.655 40.8547 21.857 40.8082 22.3336C40.7408 23.0255 40.4502 24.0046 39.8572 25.2301C38.6799 27.6631 36.5085 30.6631 33.5858 33.5858C30.6631 36.5085 27.6632 38.6799 25.2301 39.8572C24.0046 40.4502 23.0255 40.7407 22.3336 40.8082C21.8571 40.8547 21.6551 40.7875 21.5934 40.7581C21.5589 40.6863 21.4363 40.358 21.6262 39.475C21.8562 38.4054 22.4689 36.9657 23.5038 35.2817C24.7575 33.2417 26.5497 30.9744 28.7621 28.762C30.9744 26.5497 33.2417 24.7574 35.2817 23.5037C36.9657 22.4689 38.4054 21.8562 39.475 21.6262ZM4.41189 29.2403L18.7597 43.5881C19.8813 44.7097 21.4027 44.9179 22.7217 44.7893C24.0585 44.659 25.5148 44.1631 26.9723 43.4579C29.9052 42.0387 33.2618 39.5667 36.4142 36.4142C39.5667 33.2618 42.0387 29.9052 43.4579 26.9723C44.1631 25.5148 44.659 24.0585 44.7893 22.7217C44.9179 21.4027 44.7097 19.8813 43.5881 18.7597L29.2403 4.41187C27.8527 3.02428 25.8765 3.02573 24.2861 3.36776C22.6081 3.72863 20.7334 4.58419 18.8396 5.74801C16.4978 7.18716 13.9881 9.18353 11.5858 11.5858C9.18354 13.988 7.18717 16.4978 5.74802 18.8396C4.58421 20.7334 3.72865 22.6081 3.36778 24.2861C3.02574 25.8765 3.02429 27.8527 4.41189 29.2403Z" fill="currentColor"></path>
              </svg>
            </div>
            <h3 className="font-bold text-xl uppercase tracking-tighter">Fiesta Cafe</h3>
          </div>
          <p className="text-sm max-w-xs mx-auto md:mx-0 leading-relaxed">Experience a symphony of flavors crafted with tradition and modern innovation in the heart of the city.</p>
          <div className="pt-2">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-white">123 Culinary Lane, Foodie City, 10101</p>
            <p className="text-xs text-stone-500 uppercase tracking-widest mt-1">contact@fiestacafe.com | (555) 123-4567</p>
          </div>
        </div>
        <div>
          <h3 className="font-bold text-lg text-white mb-6 uppercase tracking-widest">Opening Hours</h3>
          <div className="space-y-3">
            <div>
              <p className="text-xs font-bold uppercase text-[var(--primary-color)]">Weekday Service</p>
              <p className="text-sm text-stone-300">{data.hours.weekday}</p>
            </div>
            <div>
              <p className="text-xs font-bold uppercase text-[var(--primary-color)]">Weekend Service</p>
              <p className="text-sm text-stone-300">{data.hours.weekend}</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-center md:items-start">
          <h3 className="font-bold text-lg text-white mb-6 uppercase tracking-widest">Connect</h3>
          <div className="flex gap-6">
            <a href="#" className="hover:text-[var(--primary-color)] transition-colors font-bold uppercase text-xs tracking-widest">Instagram</a>
            <a href="#" className="hover:text-[var(--primary-color)] transition-colors font-bold uppercase text-xs tracking-widest">Facebook</a>
            <a href="#" className="hover:text-[var(--primary-color)] transition-colors font-bold uppercase text-xs tracking-widest">Twitter</a>
          </div>
          <div className="mt-12">
            <Link 
              to="/admin" 
              className="text-lg uppercase tracking-[0.2em] font-bold" 
              style={{ color: 'var(--primary-color)', opacity: 0.05 }}
            >
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
      <div className="mt-16 pt-8 border-t border-solid border-white/5 text-center text-[10px] uppercase tracking-widest opacity-30">
        <p>© 2024 Fiesta Cafe. Culinary Tradition & Modern Excellence.</p>
      </div>
    </footer>
  );
};

const App: React.FC = () => {
  const { data, updateData, saveToDisk, isLoading } = useStore();

  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--primary-color', data.design.primaryColor);
    root.style.setProperty('--bg-dark', data.design.backgroundColor);
    root.style.setProperty('--border-radius', data.design.borderRadius || '0.5rem');
    root.style.setProperty('--font-family', data.design.fontFamily || "'Work Sans', sans-serif");
  }, [data.design]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#221510] flex flex-col items-center justify-center gap-4">
        <div className="animate-spin size-10 border-[3px] border-[#ec4913] border-t-transparent rounded-full"></div>
        <p className="text-[#ec4913] text-xs font-bold uppercase tracking-[0.3em] animate-pulse">Loading Kitchen...</p>
      </div>
    );
  }

  return (
    <StoreContext.Provider value={{ data, updateData, saveToDisk, isLoading }}>
      <MemoryRouter>
        <div 
          className="min-h-screen flex flex-col transition-colors duration-300 overflow-x-hidden"
          style={{ backgroundColor: 'var(--bg-dark)', fontFamily: 'var(--font-family)' }}
        >
          <Header />
          <main className="flex-1 relative">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
              <Route path="/menu/:id" element={<MenuItemDetail />} />
              <Route path="/about" element={<About />} />
              <Route path="/reservations" element={<Reservations />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/admin/*" element={<AdminDashboard />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </MemoryRouter>
    </StoreContext.Provider>
  );
};

export default App;
