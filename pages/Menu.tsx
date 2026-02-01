
import React, { useState } from 'react';
import { useSiteData } from '../App';
import { CATEGORIES } from '../constants';
import { Link } from 'react-router-dom';

const Menu = () => {
  const { data } = useSiteData();
  const [activeCategory, setActiveCategory] = useState<string>('All');

  const filteredItems = activeCategory === 'All' 
    ? data.menu 
    : data.menu.filter(item => item.category === activeCategory);

  return (
    <div className="max-w-6xl mx-auto px-4 py-12">
      <div className="text-center mb-12">
        <h1 className="text-white text-5xl font-bold mb-4">Our Menu</h1>
        <p className="text-gray-400">Crafted with passion, served with elegance.</p>
      </div>

      {/* Filter Chips */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        <button 
          onClick={() => setActiveCategory('All')}
          className={`px-6 py-2 rounded-full font-bold transition-all ${activeCategory === 'All' ? 'bg-[var(--primary-color)] text-white shadow-lg shadow-orange-900/20' : 'bg-white/10 text-gray-300 hover:bg-white/20'}`}
        >
          All
        </button>
        {CATEGORIES.map(cat => (
          <button 
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-6 py-2 rounded-full font-bold transition-all ${activeCategory === cat ? 'bg-[var(--primary-color)] text-white shadow-lg shadow-orange-900/20' : 'bg-white/10 text-gray-300 hover:bg-white/20'}`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Menu Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredItems.map(item => (
          <Link key={item.id} to={`/menu/${item.id}`} className="group block">
            <div className="aspect-[3/4] overflow-hidden mb-4 relative shadow-2xl transition-transform duration-500 group-hover:-translate-y-2" style={{ borderRadius: 'var(--border-radius)' }}>
              <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute top-4 right-4 bg-[var(--primary-color)] text-white px-3 py-1 rounded-full font-bold text-sm shadow-lg">
                ${item.price}
              </div>
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <span className="text-white font-bold uppercase tracking-widest text-xs border border-white/40 px-4 py-2 bg-black/20 backdrop-blur-sm">View Details</span>
              </div>
            </div>
            <h3 className="text-white text-xl font-bold mb-1 group-hover:text-[var(--primary-color)] transition-colors">{item.name}</h3>
            <p className="text-gray-400 text-sm leading-relaxed line-clamp-2">{item.description}</p>
          </Link>
        ))}
      </div>

      {filteredItems.length === 0 && (
        <div className="text-center py-20 text-gray-500 italic">
          No items found in this category yet.
        </div>
      )}
    </div>
  );
};

export default Menu;
