import React from 'react';
import { useNavigate } from 'react-router-dom';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-surface selection:bg-primary-container selection:text-on-primary-container min-h-screen">
      {/* TopAppBar */}
      <nav className="fixed top-0 left-0 w-full z-50 bg-stone-900 flex justify-between items-center px-6 py-4 border-b border-stone-800">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
          <span className="material-symbols-outlined text-green-400 text-3xl">agriculture</span>
          <h1 className="text-white font-extrabold tracking-tighter font-headline text-2xl" style={{ textShadow: '0 0 10px rgba(74, 222, 128, 0.5)' }}>
            Uzhavan Alert
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <button className="material-symbols-outlined text-stone-400 hover:bg-stone-800 rounded-full p-2 transition-colors active:scale-95 duration-150 ease-in-out">volume_up</button>
        </div>
      </nav>
      <div className="bg-[#e1e3e4] dark:bg-stone-800 h-[2px] w-full"></div>

      <main className="relative overflow-hidden">
        {/* Hero Section */}
        <section className="max-w-7xl mx-auto px-6 pt-24 pb-24 md:pt-32 md:pb-32 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Hero Content */}
          <div className="lg:col-span-7 space-y-8">
            <h1 className="text-on-background font-headline font-extrabold text-5xl md:text-7xl leading-[1.1] tracking-tight">
              Smart Weather Alerts for Farmers
            </h1>
            <p className="text-on-surface-variant font-body text-xl md:text-2xl leading-relaxed max-w-2xl">
              Get real-time crop advice using meteorological data, delivered through app, SMS, and voice alerts.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                onClick={() => navigate('/register')}
                className="bg-gradient-to-r from-primary to-primary-container text-on-primary font-headline font-bold text-lg px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all active:scale-95 flex items-center justify-center gap-3 w-full sm:w-auto"
              >
                Register Now
                <span className="material-symbols-outlined">arrow_forward</span>
              </button>
              <button 
                onClick={() => navigate('/history')}
                className="bg-surface-container-high text-on-surface-variant font-headline font-bold text-lg px-8 py-4 rounded-xl border border-outline-variant/30 hover:bg-surface-container-highest transition-all active:scale-95 flex items-center justify-center gap-3 w-full sm:w-auto"
              >
                View Today's Alerts
                <span className="material-symbols-outlined">notifications</span>
              </button>
            </div>
            <p className="text-sm text-on-surface-variant/80 font-body flex items-center gap-2">
              <span className="material-symbols-outlined text-[16px] text-primary">check_circle</span>
              Works even on basic phones via SMS and voice alerts.
            </p>
            {/* Product Highlights */}
            <div className="flex flex-wrap gap-4 md:gap-6 pt-6">
              <div className="flex items-center gap-3 bg-surface-container-low px-4 py-3 rounded-lg border border-outline-variant/20">
                <span className="material-symbols-outlined text-blue-500">cloud_sync</span>
                <span className="font-headline font-bold text-sm text-on-surface">Real-Time Weather</span>
              </div>
              <div className="flex items-center gap-3 bg-surface-container-low px-4 py-3 rounded-lg border border-outline-variant/20">
                <span className="material-symbols-outlined text-green-500">cell_tower</span>
                <span className="font-headline font-bold text-sm text-on-surface">Multi-Channel Alerts</span>
              </div>
              <div className="flex items-center gap-3 bg-surface-container-low px-4 py-3 rounded-lg border border-outline-variant/20">
                <span className="material-symbols-outlined text-amber-500">translate</span>
                <span className="font-headline font-bold text-sm text-on-surface">Local Language Support</span>
              </div>
            </div>
          </div>
          {/* Hero Visual */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -top-12 -left-12 w-64 h-64 bg-primary/10 rounded-full blur-3xl"></div>
            <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-secondary/10 rounded-full blur-3xl"></div>
            <div className="relative z-10 bg-surface-container-lowest p-4 rounded-xl shadow-2xl overflow-hidden group">
              <img 
                alt="Farmer checking weather" 
                className="w-full h-[500px] object-cover rounded-lg transition-transform duration-700 group-hover:scale-105" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBjZuWtj2LS3wDp442ZSa-Ab9AnRUxdO9G3rBzn6883SqlGjEHXzes_7u7bhw9Tiy7mVqkbVRzBtGCKl-ueuXycbm4w0wDc80n020mxu75sBSM6_TtRqJ0QNV9dZhxmUJ-hBEfa0lkFBPoRLB3IrrlP5nVDwxNY4NzIwsVeABFiqj0B61VC-eGj3J9GwufSGrVQ6Edv6D7n8i0s5m7QrpZwqc41arqTKiEvh1VH-8FYDbn29gIl3xJ-roD1qT4QBYJF94jK4FpctMY"
              />
              {/* Weather Card */}
              <div className="absolute top-8 right-8 bg-white/90 backdrop-blur-md p-4 rounded-xl shadow-xl border border-outline-variant/20 flex flex-col items-center">
                <span className="material-symbols-outlined text-orange-500 text-4xl mb-1" style={{ fontVariationSettings: "'FILL' 1" }}>sunny</span>
                <span className="font-headline font-bold text-lg text-stone-900">Clear Sky</span>
                <span className="font-label text-stone-500 text-[10px] font-bold uppercase tracking-wider">NEXT 48H</span>
              </div>
              
              {/* Voice Indicator */}
              <div className="absolute top-8 left-8 bg-green-500 text-white px-4 py-2 rounded-full shadow-lg flex items-center gap-2 animate-pulse">
                <span className="material-symbols-outlined text-sm">record_voice_over</span>
                <span className="font-bold text-xs uppercase tracking-wider">Voice Sent</span>
              </div>

              {/* Alert Popup */}
              <div className="absolute bottom-12 -left-6 bg-white/95 backdrop-blur-md p-5 rounded-xl shadow-2xl border border-red-100 flex items-center gap-4 max-w-[260px]">
                <div className="bg-red-100 p-3 rounded-full flex-shrink-0 shadow-inner">
                  <span className="material-symbols-outlined text-red-600">rainy</span>
                </div>
                <div>
                  <span className="block font-headline font-bold text-sm text-stone-900">Heavy Rain Alert</span>
                  <span className="block font-body text-xs text-stone-600 mt-0.5 leading-tight">Secure your harvest immediately.</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-surface-container-lowest py-24">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-16">
              <h2 className="font-headline text-3xl md:text-4xl font-extrabold text-on-background">Protect your harvest</h2>
              <p className="mt-4 text-on-surface-variant text-lg">Robust tools designed specifically for real-world farming conditions.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-8">
              <div className="bg-blue-100/50 p-8 rounded-2xl flex flex-col items-start gap-4 border border-blue-200 hover:shadow-lg transition-shadow">
                <div className="bg-blue-100 p-4 rounded-xl shadow-sm">
                  <span className="material-symbols-outlined text-blue-700 text-3xl">wb_sunny</span>
                </div>
                <h3 className="font-headline font-bold text-2xl text-stone-900">Weather Forecast</h3>
                <p className="text-stone-800 font-body text-base leading-relaxed">Location-based weather updates for your farm.</p>
              </div>
              <div className="bg-green-100/50 p-8 rounded-2xl flex flex-col items-start gap-4 border border-green-200 hover:shadow-lg transition-shadow">
                <div className="bg-green-100 p-4 rounded-xl shadow-sm">
                  <span className="material-symbols-outlined text-green-700 text-3xl">psychology</span>
                </div>
                <h3 className="font-headline font-bold text-2xl text-stone-900">Crop Advisory</h3>
                <p className="text-stone-800 font-body text-base leading-relaxed">Simple, actionable recommendations based on weather conditions.</p>
              </div>
              <div className="bg-amber-100/50 p-8 rounded-2xl flex flex-col items-start gap-4 border border-amber-200 hover:shadow-lg transition-shadow">
                <div className="bg-amber-100 p-4 rounded-xl shadow-sm">
                  <span className="material-symbols-outlined text-amber-700 text-3xl">record_voice_over</span>
                </div>
                <h3 className="font-headline font-bold text-2xl text-stone-900">Voice Alerts</h3>
                <p className="text-stone-800 font-body text-base leading-relaxed">Listen to advisories in your preferred language directly.</p>
              </div>
              <div className="bg-red-100/50 p-8 rounded-2xl flex flex-col items-start gap-4 border border-red-200 hover:shadow-lg transition-shadow">
                <div className="bg-red-100 p-4 rounded-xl shadow-sm">
                  <span className="material-symbols-outlined text-red-700 text-3xl">bug_report</span>
                </div>
                <h3 className="font-headline font-bold text-2xl text-stone-900">Pest Alerts</h3>
                <p className="text-stone-800 font-body text-base leading-relaxed">Early warnings to protect crops from outbreaks locally.</p>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-24 max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-headline text-3xl md:text-4xl font-extrabold text-on-background">How It Works</h2>
            <p className="mt-4 text-on-surface-variant text-lg">Three simple steps to smarter farming.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative items-start">
            <div className="hidden md:block absolute top-[40px] left-[15%] right-[15%] h-[2px] bg-stone-200 dark:bg-stone-700"></div>
            
            <div className="relative z-10 flex flex-col items-center text-center space-y-6 bg-surface p-6 rounded-xl">
              <div className="w-20 h-20 bg-primary/10 border-4 border-surface text-primary rounded-full flex items-center justify-center text-3xl font-extrabold shadow-sm">1</div>
              <div>
                <h3 className="font-headline font-bold text-xl mb-3">Register your farm</h3>
                <p className="text-stone-600 font-body text-sm">Provide location, crop, and contact preferences securely.</p>
              </div>
            </div>
            <div className="relative z-10 flex flex-col items-center text-center space-y-6 bg-surface p-6 rounded-xl">
              <div className="w-20 h-20 bg-primary/10 border-4 border-surface text-primary rounded-full flex items-center justify-center text-3xl font-extrabold shadow-sm">2</div>
              <div>
                <h3 className="font-headline font-bold text-xl mb-3">System analysis</h3>
                <p className="text-stone-600 font-body text-sm">System analyzes real-time weather data against your crop cycle.</p>
              </div>
            </div>
            <div className="relative z-10 flex flex-col items-center text-center space-y-6 bg-surface p-6 rounded-xl">
              <div className="w-20 h-20 bg-primary/10 border-4 border-surface text-primary rounded-full flex items-center justify-center text-3xl font-extrabold shadow-sm">3</div>
              <div>
                <h3 className="font-headline font-bold text-xl mb-3">Receive alerts</h3>
                <p className="text-stone-600 font-body text-sm">Receive immediate alerts via app, SMS, or voice call.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Bottom Call to Action */}
        <section className="max-w-4xl mx-auto px-6 pb-24">
          <div className="bg-primary rounded-3xl p-10 md:p-14 text-center shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-2xl"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-2xl"></div>
            
            <h2 className="relative z-10 font-headline text-3xl md:text-5xl font-extrabold text-white mb-8">
              Start receiving alerts for your farm today
            </h2>
            <button 
              onClick={() => navigate('/register')}
              className="relative z-10 bg-white text-primary font-headline font-bold text-xl px-12 py-5 rounded-full shadow-lg hover:scale-105 transition-transform active:scale-95"
            >
              Register Now
            </button>
          </div>
        </section>
      </main>

      {/* Footer Space for Navigation Padding */}
      <div className="h-28"></div>

      {/* BottomNavBar */}
      <footer className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pt-4 pb-8 bg-surface-container-lowest border-t-2 border-stone-200 shadow-[0_-10px_30px_rgba(0,0,0,0.1)] rounded-t-[2rem]">
        {/* Home (Active) */}
        <button onClick={() => navigate('/')} className="flex flex-col items-center justify-center bg-green-100 text-green-900 rounded-full px-8 py-2.5 transition-all">
          <span className="material-symbols-outlined mb-1" style={{ fontVariationSettings: "'FILL' 1" }}>home_max</span>
          <span className="font-['Inter'] font-bold text-[12px] uppercase tracking-widest">Home</span>
        </button>
        {/* Alerts */}
        <button onClick={() => navigate('/history')} className="flex flex-col items-center justify-center text-stone-500 px-6 py-2 hover:bg-stone-50 rounded-full transition-all">
          <span className="material-symbols-outlined mb-1">notifications_active</span>
          <span className="font-['Inter'] font-bold text-[12px] uppercase tracking-widest">Alerts</span>
        </button>
        {/* Settings */}
        <button onClick={() => navigate('/settings')} className="flex flex-col items-center justify-center text-stone-500 px-6 py-2 hover:bg-stone-50 rounded-full transition-all">
          <span className="material-symbols-outlined mb-1">settings</span>
          <span className="font-['Inter'] font-bold text-[12px] uppercase tracking-widest">Settings</span>
        </button>
      </footer>
    </div>
  );
};

export default LandingPage;
