
import React, { useState, useEffect } from 'react';
import { useSiteData } from '../../App';
import { CATEGORIES } from '../../constants';
import { MenuItem, BlogPost, Category, Reservation, SEOConfig } from '../../types';
import { Link, Routes, Route, useNavigate, NavLink as RouterNavLink, useLocation } from 'react-router-dom';

const PasswordGate = ({ onAuth }: { onAuth: () => void }) => {
  const { data } = useSiteData();
  const navigate = useNavigate();
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === data.adminPassword) {
      onAuth();
    } else {
      setError(true);
      setTimeout(() => navigate('/'), 1200);
    }
  };

  return (
    <div className="fixed inset-0 bg-stone-950 z-[999] flex items-center justify-center p-4">
      <div className="max-w-sm w-full bg-stone-900 p-8 rounded-2xl border border-white/10 shadow-2xl text-center">
        <span className="material-symbols-outlined text-[var(--primary-color)] text-5xl mb-4">lock</span>
        <h2 className="text-2xl font-bold text-white mb-2">Admin Portal</h2>
        <p className="text-stone-500 text-sm mb-6">Please enter your access code</p>
        <form onSubmit={handleSubmit} className="space-y-4">
          <input 
            autoFocus
            type="password"
            placeholder="••••••"
            className={`w-full bg-black/40 border ${error ? 'border-red-500' : 'border-white/10'} rounded-lg text-white text-center text-xl tracking-widest p-3 focus:ring-[var(--primary-color)] focus:border-[var(--primary-color)] outline-none transition-colors`}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          {error && <p className="text-red-500 text-xs font-bold uppercase animate-pulse">Access Denied. Redirecting...</p>}
          <button type="submit" className="w-full py-3 bg-[var(--primary-color)] text-white font-bold rounded-lg hover:opacity-90 transition-opacity uppercase tracking-widest text-sm shadow-xl shadow-orange-900/10">
            Unlock
          </button>
        </form>
        <button onClick={() => navigate('/')} className="mt-6 text-stone-500 hover:text-white text-sm transition-colors">
          Return to Site
        </button>
      </div>
    </div>
  );
};

const AdminLayout = ({ children }: { children?: React.ReactNode }) => {
  const { saveToDisk } = useSiteData();
  const navigate = useNavigate();
  const location = useLocation();
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    setIsSidebarOpen(false);
  }, [location]);

  const handleSaveAndExit = async () => {
    setSaveStatus('saving');
    try {
      await saveToDisk();
      setSaveStatus('saved');
      setTimeout(() => {
        navigate('/');
      }, 1000);
    } catch (e) {
      setSaveStatus('idle');
      console.error("Save process failed:", e);
    }
  };

  return (
    <div className="flex flex-col h-screen md:flex-row bg-stone-950 text-stone-200 overflow-hidden font-sans">
      {/* Mobile Top Header */}
      <div className="md:hidden flex items-center justify-between p-4 bg-stone-900 border-b border-white/5 z-50">
        <div className="flex items-center gap-2">
          <button onClick={() => setIsSidebarOpen(true)} className="p-1">
            <span className="material-symbols-outlined text-white">menu</span>
          </button>
          <h2 className="font-bold text-white text-sm uppercase tracking-tighter">Fiesta Admin</h2>
        </div>
        <button 
          onClick={handleSaveAndExit} 
          className="bg-[var(--primary-color)] text-white px-3 py-1 text-[10px] font-bold uppercase rounded"
        >
          {saveStatus === 'saved' ? 'Saved' : saveStatus === 'saving' ? 'Saving' : 'Save'}
        </button>
      </div>

      {/* Sidebar (Desktop) / Drawer (Mobile) */}
      <aside 
        className={`fixed inset-y-0 left-0 w-64 bg-stone-900 border-r border-white/5 flex flex-col z-[60] transition-transform duration-300 md:relative md:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}
      >
        <div className="p-6 border-b border-white/5 flex items-center justify-between">
          <h2 className="font-bold text-white text-xl uppercase tracking-tighter">Admin Panel</h2>
          <div className="flex gap-2 items-center">
            <button 
              onClick={handleSaveAndExit} 
              disabled={saveStatus === 'saving'}
              className={`hidden md:block px-3 py-1.5 rounded text-[10px] font-bold uppercase tracking-widest transition-all ${
                saveStatus === 'saved' ? 'bg-green-500 text-white' : 
                saveStatus === 'saving' ? 'bg-stone-700 text-stone-400 cursor-not-allowed' : 
                'bg-[var(--primary-color)] text-white hover:scale-105 active:scale-95 shadow-lg shadow-orange-900/10'
              }`}
            >
              {saveStatus === 'saved' ? 'Saved!' : saveStatus === 'saving' ? 'Saving...' : 'Save'}
            </button>
            <button onClick={() => setIsSidebarOpen(false)} className="md:hidden text-stone-400 hover:text-white">
              <span className="material-symbols-outlined">close</span>
            </button>
          </div>
        </div>
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto custom-scrollbar">
          <NavLink icon="dashboard" label="Overview" to="/admin" end />
          <NavLink icon="restaurant_menu" label="Menu Items" to="/admin/menu" />
          <NavLink icon="calendar_month" label="Reservations" to="/admin/reservations" />
          <NavLink icon="article" label="Blog & CMS" to="/admin/cms" />
          <NavLink icon="palette" label="Design Settings" to="/admin/design" />
          <NavLink icon="settings" label="Site Config" to="/admin/config" />
          <NavLink icon="home" label="Homepage Editor" to="/admin/homepage" />
          <NavLink icon="security" label="Security" to="/admin/security" />
        </nav>
      </aside>

      {/* Overlay for mobile sidebar */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[55] md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar relative">
        {children}
      </main>
    </div>
  );
};

const NavLink = ({ icon, label, to, end }: { icon: string, label: string, to: string, end?: boolean }) => (
  <RouterNavLink 
    to={to} 
    end={end}
    className={({ isActive }) => `flex items-center gap-3 p-3 rounded-lg transition-all group ${isActive ? 'bg-[var(--primary-color)]/20 text-[var(--primary-color)]' : 'hover:bg-white/5'}`}
  >
    <span className={`material-symbols-outlined transition-colors group-hover:text-[var(--primary-color)]`}>{icon}</span>
    <span className="font-medium text-sm">{label}</span>
  </RouterNavLink>
);

const SecuritySettings = () => {
  const { data, updateData } = useSiteData();
  const [newPass, setNewPass] = useState(data.adminPassword);

  const updatePass = () => {
    updateData(prev => ({ ...prev, adminPassword: newPass }));
    alert("Draft updated. Click 'Save' in the sidebar to push live.");
  };

  return (
    <div className="space-y-6 max-w-md">
      <h1 className="text-2xl md:text-3xl font-bold text-white">Security Settings</h1>
      <div className="bg-stone-900 p-6 rounded-xl border border-white/5 space-y-4">
        <label className="block">
          <span className="text-sm text-stone-400 block mb-1">Admin Access Code</span>
          <input 
            type="text"
            className="w-full bg-black/40 border-white/10 rounded p-3 text-white focus:border-[var(--primary-color)] outline-none" 
            value={newPass}
            onChange={e => setNewPass(e.target.value)}
          />
        </label>
        <button 
          onClick={updatePass}
          className="bg-[var(--primary-color)] text-white font-bold py-3 px-6 rounded-lg hover:opacity-90 transition-opacity shadow-lg shadow-orange-900/10 w-full"
        >
          Update Access Code
        </button>
      </div>
    </div>
  );
};

const Overview = () => {
  const { data } = useSiteData();
  const pendingReservations = data.reservations.filter(r => r.status === 'pending');
  return (
    <div className="space-y-8">
      <h1 className="text-2xl md:text-3xl font-bold text-white">Dashboard Overview</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-6">
        <StatCard title="Bookings" value={data.reservations.length.toString()} icon="calendar_today" />
        <StatCard title="Pending" value={pendingReservations.length.toString()} icon="pending" color="text-yellow-500" />
        <StatCard title="Menu Items" value={data.menu.length.toString()} icon="restaurant" />
        <StatCard title="Posts" value={data.blog.length.toString()} icon="newspaper" />
      </div>

      <div className="bg-stone-900 rounded-xl p-4 md:p-6 border border-white/5">
        <h2 className="text-xl font-bold text-white mb-4">Quick Tasks</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Link to="/admin/menu" className="p-4 rounded-lg bg-[var(--primary-color)]/10 border border-[var(--primary-color)]/20 text-[var(--primary-color)] hover:bg-[var(--primary-color)]/20 transition-all text-center font-bold text-sm">Add New Dish</Link>
          <Link to="/admin/reservations" className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-500 hover:bg-blue-500/20 transition-all text-center font-bold text-sm">Review Bookings</Link>
          <Link to="/admin/cms" className="p-4 rounded-lg bg-green-500/10 border border-green-500/20 text-green-500 hover:bg-green-500/20 transition-all text-center font-bold text-sm">Post Update</Link>
        </div>
      </div>
    </div>
  );
};

const StatCard = ({ title, value, icon, color = "text-[var(--primary-color)]" }: any) => (
  <div className="bg-stone-900 border border-white/5 rounded-xl p-4 md:p-6 shadow-sm flex flex-col justify-between">
    <div className="flex justify-between items-start mb-2 md:mb-4">
      <span className={`material-symbols-outlined ${color} text-2xl md:text-3xl`}>{icon}</span>
    </div>
    <div>
      <div className="text-xl md:text-2xl font-bold text-white">{value}</div>
      <div className="text-stone-500 text-[10px] md:text-sm font-medium uppercase tracking-wider">{title}</div>
    </div>
  </div>
);

const MenuManager = () => {
  const { data, updateData } = useSiteData();
  const [editingItem, setEditingItem] = useState<Partial<MenuItem> | null>(null);

  const saveItem = () => {
    if (!editingItem) return;
    updateData(prev => {
      const items = [...prev.menu];
      if (editingItem.id) {
        const idx = items.findIndex(i => i.id === editingItem.id);
        items[idx] = editingItem as MenuItem;
      } else {
        items.push({ ...editingItem, id: Date.now().toString() } as MenuItem);
      }
      return { ...prev, menu: items };
    });
    setEditingItem(null);
  };

  const deleteItem = (id: string) => {
    if (confirm("Delete this item?")) {
      updateData(prev => ({ ...prev, menu: prev.menu.filter(i => i.id !== id) }));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl md:text-3xl font-bold text-white">Menu Manager</h1>
        <button 
          onClick={() => setEditingItem({ name: '', description: '', price: 0, category: 'Main Courses', imageUrl: 'https://picsum.photos/400/300' })}
          className="bg-[var(--primary-color)] px-4 py-2 rounded-lg text-white font-bold hover:opacity-90 shadow-lg shadow-orange-900/10 w-full sm:w-auto"
        >
          Add Item
        </button>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4">
        {data.menu.map(item => (
          <div key={item.id} className="bg-stone-900 p-3 md:p-4 rounded-xl border border-white/5 flex items-center gap-4 group hover:border-[var(--primary-color)]/30 transition-colors">
            <img src={item.imageUrl} className="size-14 md:size-20 rounded-lg object-cover bg-stone-800" />
            <div className="flex-1 min-w-0">
              <h3 className="font-bold text-white text-sm md:text-base truncate">{item.name}</h3>
              <p className="text-stone-500 text-xs line-clamp-1">{item.description}</p>
              <div className="flex gap-2 mt-1">
                <span className="text-[9px] md:text-[10px] bg-white/5 px-2 py-0.5 rounded text-stone-400 uppercase font-bold">{item.category}</span>
                <span className="text-[9px] md:text-[10px] text-[var(--primary-color)] font-bold">${item.price}</span>
              </div>
            </div>
            <div className="flex gap-1">
              <button onClick={() => setEditingItem(item)} className="p-2 hover:bg-white/10 rounded-lg text-blue-400">
                <span className="material-symbols-outlined text-xl">edit</span>
              </button>
              <button onClick={() => deleteItem(item.id)} className="p-2 hover:bg-white/10 rounded-lg text-red-400">
                <span className="material-symbols-outlined text-xl">delete</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {editingItem && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-[100]">
          <div className="bg-stone-900 rounded-2xl p-6 md:p-8 max-w-lg w-full border border-white/10 shadow-2xl space-y-4 max-h-[90vh] overflow-y-auto">
            <h2 className="text-xl md:text-2xl font-bold text-white">{editingItem.id ? 'Edit Dish' : 'New Dish'}</h2>
            <div className="space-y-4">
              <input 
                placeholder="Dish Name" 
                className="w-full bg-black/40 border border-white/10 rounded-lg text-white p-3 focus:border-[var(--primary-color)] outline-none" 
                value={editingItem.name}
                onChange={e => setEditingItem({...editingItem, name: e.target.value})}
              />
              <textarea 
                placeholder="Description" 
                className="w-full bg-black/40 border border-white/10 rounded-lg text-white p-3 focus:border-[var(--primary-color)] outline-none" 
                value={editingItem.description}
                onChange={e => setEditingItem({...editingItem, description: e.target.value})}
              />
              <div className="grid grid-cols-2 gap-4">
                <input 
                  type="number"
                  placeholder="Price" 
                  className="w-full bg-black/40 border border-white/10 rounded-lg text-white p-3 focus:border-[var(--primary-color)] outline-none" 
                  value={editingItem.price}
                  onChange={e => setEditingItem({...editingItem, price: parseFloat(e.target.value)})}
                />
                <select 
                  className="w-full bg-black/40 border border-white/10 rounded-lg text-white p-3 focus:border-[var(--primary-color)] outline-none"
                  value={editingItem.category}
                  onChange={e => setEditingItem({...editingItem, category: e.target.value as Category})}
                >
                  {CATEGORIES.map(c => <option key={c} value={c} className="bg-stone-900">{c}</option>)}
                </select>
              </div>
              <input 
                placeholder="Image URL" 
                className="w-full bg-black/40 border border-white/10 rounded-lg text-white p-3 text-xs outline-none" 
                value={editingItem.imageUrl}
                onChange={e => setEditingItem({...editingItem, imageUrl: e.target.value})}
              />
            </div>
            <div className="flex gap-4 pt-4">
              <button onClick={() => setEditingItem(null)} className="flex-1 py-3 bg-white/5 text-white font-bold rounded-lg hover:bg-white/10">Cancel</button>
              <button onClick={saveItem} className="flex-1 py-3 bg-[var(--primary-color)] text-white font-bold rounded-lg hover:opacity-90">Apply</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const ReservationManager = () => {
  const { data, updateData } = useSiteData();

  const updateStatus = (id: string, status: Reservation['status']) => {
    updateData(prev => ({
      ...prev,
      reservations: prev.reservations.map(r => r.id === id ? { ...r, status } : r)
    }));
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl md:text-3xl font-bold text-white">Reservations</h1>
      <div className="bg-stone-900 rounded-xl border border-white/5 shadow-sm overflow-x-auto">
        <table className="w-full text-left min-w-[600px]">
          <thead>
            <tr className="bg-white/5 text-stone-400 text-[10px] uppercase tracking-widest">
              <th className="p-4">Guest</th>
              <th className="p-4">Time & Party</th>
              <th className="p-4">Status</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/5">
            {data.reservations.map(r => (
              <tr key={r.id} className="hover:bg-white/5 transition-colors">
                <td className="p-4">
                  <div className="font-bold text-white text-sm">{r.name}</div>
                  <div className="text-[10px] text-stone-500 uppercase tracking-tight">{r.email}</div>
                </td>
                <td className="p-4">
                  <div className="text-xs font-medium">{r.date} @ {r.time}</div>
                  <div className="text-[10px] text-stone-500 uppercase tracking-widest">{r.guests} guests</div>
                </td>
                <td className="p-4">
                  <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase ${
                    r.status === 'confirmed' ? 'bg-green-500/20 text-green-500' :
                    r.status === 'cancelled' ? 'bg-red-500/20 text-red-500' :
                    'bg-yellow-500/20 text-yellow-500'
                  }`}>
                    {r.status}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex gap-1">
                    {r.status === 'pending' && (
                      <button onClick={() => updateStatus(r.id, 'confirmed')} className="p-1.5 hover:bg-green-500/10 rounded text-green-500" title="Confirm">
                        <span className="material-symbols-outlined text-lg">check</span>
                      </button>
                    )}
                    <button onClick={() => updateStatus(r.id, 'cancelled')} className="p-1.5 hover:bg-red-500/10 rounded text-red-500" title="Cancel">
                      <span className="material-symbols-outlined text-lg">close</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {data.reservations.length === 0 && (
              <tr><td colSpan={4} className="p-12 text-center text-stone-500 italic text-sm">No bookings recorded.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

const DesignSettings = () => {
  const { data, updateData } = useSiteData();

  const updateDesign = (field: string, val: string) => {
    updateData(prev => ({ ...prev, design: { ...prev.design, [field]: val } }));
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <h1 className="text-2xl md:text-3xl font-bold text-white">Visual Customization</h1>
      <div className="bg-stone-900 p-6 rounded-xl border border-white/5 space-y-6 shadow-sm">
        <div>
          <label className="block text-sm text-stone-400 mb-2 font-medium">Primary Theme Color</label>
          <div className="flex gap-4 items-center">
             <input 
              type="color" 
              className="size-10 md:size-12 rounded-lg border-2 border-white/10 bg-transparent cursor-pointer overflow-hidden" 
              value={data.design.primaryColor}
              onChange={e => updateDesign('primaryColor', e.target.value)}
            />
            <input 
              className="bg-black/40 border border-white/10 rounded-lg text-xs md:text-sm flex-1 p-3 text-white outline-none focus:border-[var(--primary-color)]" 
              value={data.design.primaryColor}
              onChange={e => updateDesign('primaryColor', e.target.value)}
            />
          </div>
        </div>
        <div>
          <label className="block text-sm text-stone-400 mb-2 font-medium">Background Contrast</label>
          <div className="flex gap-4 items-center">
             <input 
              type="color" 
              className="size-10 md:size-12 rounded-lg border-2 border-white/10 bg-transparent cursor-pointer overflow-hidden" 
              value={data.design.backgroundColor}
              onChange={e => updateDesign('backgroundColor', e.target.value)}
            />
            <input 
              className="bg-black/40 border border-white/10 rounded-lg text-xs md:text-sm flex-1 p-3 text-white outline-none focus:border-[var(--primary-color)]" 
              value={data.design.backgroundColor}
              onChange={e => updateDesign('backgroundColor', e.target.value)}
            />
          </div>
        </div>
        <div>
          <label className="block text-sm text-stone-400 mb-2 font-medium">Border Radius (e.g., 0.5rem, 12px)</label>
          <input 
            className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-white focus:border-[var(--primary-color)] outline-none" 
            value={data.design.borderRadius}
            onChange={e => updateDesign('borderRadius', e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}

const ConfigSettings = () => {
  const { data, updateData } = useSiteData();

  const updateHours = (field: 'weekday' | 'weekend', val: string) => {
    updateData(prev => ({ ...prev, hours: { ...prev.hours, [field]: val } }));
  };

  const updateSEO = (page: string, field: keyof SEOConfig, val: string) => {
    updateData(prev => ({
      ...prev,
      seo: {
        ...prev.seo,
        [page]: { ...prev.seo[page], [field]: val }
      }
    }));
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <h1 className="text-2xl md:text-3xl font-bold text-white">Site Config</h1>
      
      <section className="bg-stone-900 p-6 rounded-xl border border-white/5 space-y-4 shadow-sm">
        <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
          <span className="material-symbols-outlined text-[var(--primary-color)]">schedule</span>
          Hours Editor
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="block">
            <span className="text-xs text-stone-400 block mb-1">Weekday Hours</span>
            <input 
              className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-sm text-white outline-none focus:border-[var(--primary-color)]" 
              value={data.hours.weekday}
              onChange={e => updateHours('weekday', e.target.value)}
            />
          </label>
          <label className="block">
            <span className="text-xs text-stone-400 block mb-1">Weekend Hours</span>
            <input 
              className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-sm text-white outline-none focus:border-[var(--primary-color)]" 
              value={data.hours.weekend}
              onChange={e => updateHours('weekend', e.target.value)}
            />
          </label>
        </div>
      </section>

      <section className="bg-stone-900 p-6 rounded-xl border border-white/5 space-y-6 shadow-sm">
        <h2 className="text-lg font-bold text-white mb-2 flex items-center gap-2">
          <span className="material-symbols-outlined text-[var(--primary-color)]">search</span>
          SEO Optimization
        </h2>
        {(Object.entries(data.seo) as [string, SEOConfig][]).map(([page, config]) => (
          <div key={page} className="p-4 bg-black/20 rounded-xl border border-white/5 space-y-3">
            <h3 className="text-[var(--primary-color)] font-bold uppercase text-[9px] tracking-widest">{page} Page</h3>
            <label className="block">
              <span className="text-[10px] text-stone-500 block mb-1 uppercase tracking-tight">Title Tag</span>
              <input 
                className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-xs text-white outline-none focus:border-[var(--primary-color)]" 
                value={config.title}
                onChange={e => updateSEO(page, 'title', e.target.value)}
              />
            </label>
            <label className="block">
              <span className="text-[10px] text-stone-500 block mb-1 uppercase tracking-tight">Meta Description</span>
              <textarea 
                className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-xs text-white outline-none focus:border-[var(--primary-color)]" 
                value={config.description}
                onChange={e => updateSEO(page, 'description', e.target.value)}
              />
            </label>
          </div>
        ))}
      </section>
    </div>
  );
};

const HomepageCMS = () => {
  const { data, updateData } = useSiteData();

  const updateField = (field: keyof typeof data.homepage, val: string) => {
    updateData(prev => ({ ...prev, homepage: { ...prev.homepage, [field]: val } }));
  };

  return (
    <div className="space-y-8 max-w-4xl">
      <h1 className="text-2xl md:text-3xl font-bold text-white">Homepage Editor</h1>
      
      <div className="bg-stone-900 p-6 rounded-xl border border-white/5 space-y-8 shadow-sm">
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-white border-b border-white/5 pb-2">Hero Section</h2>
          <label className="block">
            <span className="text-xs text-stone-400 block mb-1">Heading</span>
            <input className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-sm text-white outline-none focus:border-[var(--primary-color)]" value={data.homepage.heroTitle} onChange={e => updateField('heroTitle', e.target.value)} />
          </label>
          <label className="block">
            <span className="text-xs text-stone-400 block mb-1">Subtitle</span>
            <input className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-sm text-white outline-none focus:border-[var(--primary-color)]" value={data.homepage.heroSubtitle} onChange={e => updateField('heroSubtitle', e.target.value)} />
          </label>
          <label className="block">
            <span className="text-xs text-stone-400 block mb-1">Hero Image URL</span>
            <input className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-[10px] text-white outline-none" value={data.homepage.heroImage} onChange={e => updateField('heroImage', e.target.value)} />
          </label>
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-bold text-white border-b border-white/5 pb-2">About Section</h2>
          <label className="block">
            <span className="text-xs text-stone-400 block mb-1">Section Title</span>
            <input className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-sm text-white outline-none focus:border-[var(--primary-color)]" value={data.homepage.aboutTitle} onChange={e => updateField('aboutTitle', e.target.value)} />
          </label>
          <label className="block">
            <span className="text-xs text-stone-400 block mb-1">Text Block 1</span>
            <textarea rows={4} className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-xs text-white outline-none focus:border-[var(--primary-color)]" value={data.homepage.aboutText1} onChange={e => updateField('aboutText1', e.target.value)} />
          </label>
          <label className="block">
            <span className="text-xs text-stone-400 block mb-1">Image URL</span>
            <input className="w-full bg-black/40 border border-white/10 rounded-lg p-3 text-[10px] text-white outline-none" value={data.homepage.aboutImage} onChange={e => updateField('aboutImage', e.target.value)} />
          </label>
        </div>
      </div>
    </div>
  );
};

const BlogManager = () => {
  const { data, updateData } = useSiteData();
  const [editingPost, setEditingPost] = useState<Partial<BlogPost> | null>(null);

  const savePost = () => {
    if (!editingPost) return;
    updateData(prev => {
      const posts = [...prev.blog];
      if (editingPost.id) {
        const idx = posts.findIndex(i => i.id === editingPost.id);
        posts[idx] = editingPost as BlogPost;
      } else {
        posts.push({ ...editingPost, id: Date.now().toString(), date: new Date().toISOString().split('T')[0], published: true } as BlogPost);
      }
      return { ...prev, blog: posts };
    });
    setEditingPost(null);
  };

  const deletePost = (id: string) => {
    if (confirm("Delete this post?")) {
      updateData(prev => ({ ...prev, blog: prev.blog.filter(p => p.id !== id) }));
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-2xl md:text-3xl font-bold text-white">CMS / Blog</h1>
        <button onClick={() => setEditingPost({ title: '', excerpt: '', content: '', imageUrl: 'https://picsum.photos/800/400' })} className="bg-[var(--primary-color)] px-4 py-2 rounded-lg text-white font-bold hover:opacity-90 transition-opacity shadow-lg shadow-orange-900/10 w-full sm:w-auto">
          Create Post
        </button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {data.blog.map(post => (
          <div key={post.id} className="bg-stone-900 rounded-2xl overflow-hidden border border-white/5 flex flex-col hover:border-[var(--primary-color)]/30 transition-colors">
            <img src={post.imageUrl} className="h-32 md:h-40 w-full object-cover bg-stone-800" />
            <div className="p-4 flex flex-col flex-1">
              <div className="flex justify-between items-start mb-2 gap-2">
                <h3 className="font-bold text-white text-sm md:text-base line-clamp-1 flex-1">{post.title}</h3>
                <div className="flex gap-1 shrink-0">
                  <button onClick={() => setEditingPost(post)} className="p-1 hover:bg-white/10 rounded text-blue-400">
                    <span className="material-symbols-outlined text-base">edit</span>
                  </button>
                  <button onClick={() => deletePost(post.id)} className="p-1 hover:bg-white/10 rounded text-red-400">
                    <span className="material-symbols-outlined text-base">delete</span>
                  </button>
                </div>
              </div>
              <p className="text-[10px] text-stone-500 mb-2 font-bold uppercase tracking-tight">{post.date}</p>
              <p className="text-stone-400 text-xs line-clamp-2">{post.excerpt}</p>
            </div>
          </div>
        ))}
      </div>

       {editingPost && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 z-[100]">
          <div className="bg-stone-900 rounded-2xl p-6 md:p-8 max-w-3xl w-full border border-white/10 shadow-2xl space-y-4 max-h-[95vh] overflow-y-auto">
            <h2 className="text-xl font-bold text-white">{editingPost.id ? 'Edit Article' : 'New Article'}</h2>
            <div className="space-y-4">
              <input placeholder="Post Title" className="w-full bg-black/40 border border-white/10 rounded-lg text-white p-3 outline-none focus:border-[var(--primary-color)] text-sm" value={editingPost.title} onChange={e => setEditingPost({...editingPost, title: e.target.value})} />
              <input placeholder="Excerpt" className="w-full bg-black/40 border border-white/10 rounded-lg text-white text-xs p-3 outline-none focus:border-[var(--primary-color)]" value={editingPost.excerpt} onChange={e => setEditingPost({...editingPost, excerpt: e.target.value})} />
              <textarea placeholder="Content..." rows={6} className="w-full bg-black/40 border border-white/10 rounded-lg text-white text-xs p-3 outline-none focus:border-[var(--primary-color)]" value={editingPost.content} onChange={e => setEditingPost({...editingPost, content: e.target.value})} />
              <input placeholder="Image URL" className="w-full bg-black/40 border border-white/10 rounded-lg text-white text-[10px] p-3 outline-none" value={editingPost.imageUrl} onChange={e => setEditingPost({...editingPost, imageUrl: e.target.value})} />
            </div>
            <div className="flex gap-4 pt-4">
              <button onClick={() => setEditingPost(null)} className="flex-1 py-3 bg-white/5 text-white font-bold rounded-lg text-sm hover:bg-white/10">Discard</button>
              <button onClick={savePost} className="flex-1 py-3 bg-[var(--primary-color)] text-white font-bold rounded-lg text-sm hover:opacity-90">Publish</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

const AdminDashboard = () => {
  const [authenticated, setAuthenticated] = useState(false);

  if (!authenticated) {
    return <PasswordGate onAuth={() => setAuthenticated(true)} />;
  }

  return (
    <AdminLayout>
      <Routes>
        <Route path="/" element={<Overview />} />
        <Route path="/menu" element={<MenuManager />} />
        <Route path="/reservations" element={<ReservationManager />} />
        <Route path="/design" element={<DesignSettings />} />
        <Route path="/cms" element={<BlogManager />} />
        <Route path="/config" element={<ConfigSettings />} />
        <Route path="/homepage" element={<HomepageCMS />} />
        <Route path="/security" element={<SecuritySettings />} />
      </Routes>
    </AdminLayout>
  );
};

export default AdminDashboard;
