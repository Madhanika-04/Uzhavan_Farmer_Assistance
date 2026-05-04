import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminPage = () => {
  const navigate = useNavigate();
  const [alertType, setAlertType] = useState('weather');
  const [title, setTitle] = useState('');
  const [message, setMessage] = useState('');

  const stats = [
    { label: 'Registered Farmers', value: '1,248', icon: 'groups', color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Alerts Sent', value: '56', icon: 'forward_to_inbox', color: 'text-green-600', bg: 'bg-green-50' },
    { label: 'Active Warnings', value: '3', icon: 'warning', color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'System Health', value: '99%', icon: 'bolt', color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  const handleBroadcast = (e) => {
    e.preventDefault();
    alert(`Broadcasting ${alertType} alert: ${title}`);
    setTitle('');
    setMessage('');
  };

  return (
    <div className="bg-surface text-on-surface font-body min-h-screen pb-32">
      {/* TopAppBar */}
      <header className="fixed top-0 left-0 w-full z-50 bg-stone-900 flex justify-between items-center px-6 py-4 border-b border-stone-800">
        <div className="flex items-center gap-3" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
          <span className="material-symbols-outlined text-green-400 text-3xl">agriculture</span>
          <h1 className="text-white font-extrabold tracking-tighter font-headline text-2xl" style={{ textShadow: '0 0 10px rgba(74, 222, 128, 0.5)' }}>
            Uzhavan Admin
          </h1>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden md:block text-stone-400 font-bold text-xs uppercase tracking-widest">Control Center</span>
          <button className="text-stone-400 hover:bg-stone-800 rounded-full p-2 transition-colors">
            <span className="material-symbols-outlined">account_circle</span>
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 pt-24 space-y-10">
        {/* Page Header */}
        <section>
          <h2 className="font-headline font-extrabold text-4xl tracking-tight text-on-surface mb-2">System Overview</h2>
          <p className="text-on-surface-variant font-medium">Manage alerts and monitor system performance from a single hub.</p>
        </section>

        {/* Stats Bento Grid */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div key={index} className={`${stat.bg} p-8 rounded-xl border border-stone-100 shadow-sm transition-transform hover:scale-[1.02] duration-200`}>
              <div className={`${stat.color} mb-4`}>
                <span className="material-symbols-outlined text-4xl">{stat.icon}</span>
              </div>
              <p className="font-headline font-extrabold text-3xl text-on-surface">{stat.value}</p>
              <p className="text-on-surface-variant font-label text-xs font-bold uppercase tracking-widest mt-1">{stat.label}</p>
            </div>
          ))}
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Broadcast Center (Left Column) */}
          <section className="lg:col-span-2 space-y-6">
            <div className="bg-surface-container-lowest p-10 rounded-xl shadow-xl border border-stone-100">
              <div className="flex items-center gap-3 mb-8">
                <span className="material-symbols-outlined text-primary text-3xl">broadcast_on_home</span>
                <h3 className="font-headline font-bold text-2xl">Broadcast New Alert</h3>
              </div>
              
              <form onSubmit={handleBroadcast} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant">Alert Category</label>
                    <select 
                      value={alertType}
                      onChange={(e) => setAlertType(e.target.value)}
                      className="w-full bg-surface-container-low border-none rounded-xl p-4 font-body font-semibold focus:ring-2 focus:ring-primary transition-all"
                    >
                      <option value="weather">Weather Warning</option>
                      <option value="pest">Pest Outbreak</option>
                      <option value="market">Market Advisory</option>
                      <option value="emergency">Emergency Relief</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant">Priority Level</label>
                    <select className="w-full bg-surface-container-low border-none rounded-xl p-4 font-body font-semibold focus:ring-2 focus:ring-primary transition-all text-red-600">
                      <option value="high">Critical (Immediate Voice & SMS)</option>
                      <option value="medium">Important (App Notification)</option>
                      <option value="low">Standard (Dashboard Only)</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant">Alert Title</label>
                  <input 
                    type="text" 
                    placeholder="E.g., Heavy Rainfall Expected in Delta Region"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                    className="w-full bg-surface-container-low border-none rounded-xl p-4 font-body font-semibold focus:ring-2 focus:ring-primary transition-all"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-bold uppercase tracking-widest text-on-surface-variant">Message Content</label>
                  <textarea 
                    rows="4" 
                    placeholder="Describe the action farmers should take..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    required
                    className="w-full bg-surface-container-low border-none rounded-xl p-4 font-body font-semibold focus:ring-2 focus:ring-primary transition-all resize-none"
                  ></textarea>
                </div>

                <button 
                  type="submit"
                  className="w-full bg-primary text-on-primary font-headline font-bold text-lg py-5 rounded-xl shadow-lg hover:shadow-xl hover:bg-primary-container transition-all active:scale-95 flex items-center justify-center gap-3"
                >
                  <span className="material-symbols-outlined">send</span>
                  Dispatch Alert to All Farmers
                </button>
              </form>
            </div>
          </section>

          {/* Recent Feed (Right Column) */}
          <section className="space-y-6">
            <div className="bg-surface-container-low p-8 rounded-xl h-full border border-stone-100 flex flex-col">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-headline font-bold text-xl">Recent Broadcasts</h3>
                <button className="text-primary text-xs font-bold uppercase tracking-widest hover:underline">View All</button>
              </div>
              
              <div className="space-y-4 flex-grow">
                {[
                  { title: 'Cyclone Warning', time: '2h ago', status: 'Sent', color: 'bg-red-500' },
                  { title: 'Mandi Price Update', time: '5h ago', status: 'Sent', color: 'bg-green-500' },
                  { title: 'New Pest Advisory', time: '1d ago', status: 'Sent', color: 'bg-amber-500' },
                ].map((item, i) => (
                  <div key={i} className="bg-surface-container-lowest p-4 rounded-xl flex items-center justify-between border border-stone-50 transition-colors hover:bg-stone-50">
                    <div className="flex items-center gap-3">
                      <div className={`w-2 h-2 rounded-full ${item.color}`}></div>
                      <div>
                        <p className="font-headline font-bold text-sm text-on-surface">{item.title}</p>
                        <p className="text-[10px] text-on-surface-variant font-medium">{item.time}</p>
                      </div>
                    </div>
                    <span className="material-symbols-outlined text-stone-300 text-sm">chevron_right</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 pt-8 border-t border-stone-200">
                <h4 className="font-headline font-bold text-sm mb-4">Registration Activity</h4>
                <div className="flex items-center justify-between p-4 bg-primary/5 rounded-xl">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-sm">person_add</span>
                    <span className="text-xs font-bold">+12 Farmers today</span>
                  </div>
                  <button className="material-symbols-outlined text-primary text-sm">arrow_forward</button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Admin Bottom Bar (Minimal) */}
      <footer className="fixed bottom-0 left-0 w-full z-50 flex justify-center items-center px-4 pt-3 pb-8 bg-stone-900 shadow-[0_-4px_24px_rgba(0,0,0,0.2)] rounded-t-[3rem]">
        <button onClick={() => navigate('/')} className="flex items-center gap-3 text-stone-400 bg-stone-800 px-8 py-3 rounded-full hover:text-white transition-all active:scale-95">
          <span className="material-symbols-outlined">logout</span>
          <span className="font-['Inter'] font-bold text-[12px] uppercase tracking-widest">Logout to Portal</span>
        </button>
      </footer>
    </div>
  );
};

export default AdminPage;
