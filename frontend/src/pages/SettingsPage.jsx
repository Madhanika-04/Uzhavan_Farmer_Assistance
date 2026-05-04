import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const SettingsPage = () => {
  const navigate = useNavigate();
  const [expandedSection, setExpandedSection] = useState(null); // 'language', 'alert', or null

  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [alertModes, setAlertModes] = useState({
    App: true,
    SMS: true,
    Voice: false
  });

  const handleToggle = (section) => {
    setExpandedSection(prev => prev === section ? null : section);
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen flex flex-col">
      {/* TopAppBar */}
      <header className="fixed top-0 left-0 w-full z-50 bg-stone-900 flex justify-between items-center px-6 py-4 border-b border-stone-800">
        <div className="flex items-center gap-3" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
          <span className="material-symbols-outlined text-green-400 text-3xl">agriculture</span>
          <h1 className="text-white font-extrabold tracking-tighter font-headline text-2xl" style={{ textShadow: '0 0 10px rgba(74, 222, 128, 0.5)' }}>
            Uzhavan Alert
          </h1>
        </div>
        <button className="text-stone-400 hover:bg-stone-800 rounded-full transition-colors p-2 active:scale-95 duration-150 ease-in-out">
          <span className="material-symbols-outlined">volume_up</span>
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-2xl mx-auto w-full px-6 pt-24 pb-32">
        <div className="mb-10">
          <h2 className="font-headline font-bold text-[1.75rem] leading-tight text-on-surface mb-2">Settings</h2>
          <p className="text-on-surface-variant font-body">Manage your farming preferences and profile.</p>
        </div>

        {/* Settings List */}
        <div className="flex flex-col gap-4">
          {/* Update Profile Section */}
          <button 
            className="w-full text-left bg-surface-container-lowest p-6 rounded-xl shadow-sm hover:bg-surface-container-low transition-colors group active:scale-95 duration-150"
            onClick={() => navigate('/update-profile')}
          >
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-full bg-primary-container flex items-center justify-center text-white">
                <span className="material-symbols-outlined text-3xl">person_outline</span>
              </div>
              <div className="flex-1">
                <span className="block font-headline font-bold text-xl text-on-surface">Update Profile</span>
                <span className="block text-on-surface-variant text-sm mt-1">Personal information & farm location</span>
              </div>
              <span className="material-symbols-outlined text-outline group-hover:translate-x-1 transition-transform">chevron_right</span>
            </div>
          </button>

          {/* Change Language Accordion */}
          <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden transition-all duration-300">
            <button 
              className="w-full text-left p-6 hover:bg-surface-container-low transition-colors group active:scale-[0.98] duration-150 flex items-center gap-6"
              onClick={() => handleToggle('language')}
            >
              <div className="w-16 h-16 rounded-full bg-tertiary-container flex items-center justify-center text-white shrink-0">
                <span className="material-symbols-outlined text-3xl">translate</span>
              </div>
              <div className="flex-1">
                <span className="block font-headline font-bold text-xl text-on-surface">Change Language</span>
                <span className="block text-on-surface-variant text-sm mt-1">Currently: {selectedLanguage}</span>
              </div>
              <span className={`material-symbols-outlined text-outline transition-transform duration-300 ${expandedSection === 'language' ? 'rotate-180' : ''}`}>
                expand_more
              </span>
            </button>
            
            {/* Expandable Content for Language */}
            <div className={`transition-all duration-300 ease-in-out ${expandedSection === 'language' ? 'max-h-[500px] opacity-100 border-t border-stone-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
              <div className="p-6 bg-stone-50">
                <p className="text-stone-500 font-body mb-4">Select your preferred app language:</p>
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {['English', 'Tamil (தமிழ்)'].map(lang => (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => setSelectedLanguage(lang)}
                      className={`py-4 px-4 rounded-xl border-2 font-headline font-bold flex items-center justify-center transition-all ${selectedLanguage === lang ? 'border-primary bg-primary-fixed-dim text-primary shadow-sm' : 'border-stone-200 text-stone-600 hover:border-stone-300 hover:bg-stone-100'}`}
                    >
                      {lang}
                    </button>
                  ))}
                </div>
                <button 
                  className="w-full bg-green-700 hover:bg-green-800 text-white font-headline font-bold py-4 rounded-xl transition-all shadow-md active:scale-95"
                  onClick={() => {
                    alert('Language Preference Saved!');
                    setExpandedSection(null);
                  }}
                >
                  Save Preference
                </button>
              </div>
            </div>
          </div>

          {/* Change Alert Mode Accordion */}
          <div className="bg-surface-container-lowest rounded-xl shadow-sm overflow-hidden transition-all duration-300">
            <button 
              className="w-full text-left p-6 hover:bg-surface-container-low transition-colors group active:scale-[0.98] duration-150 flex items-center gap-6"
              onClick={() => handleToggle('alert')}
            >
              <div className="w-16 h-16 rounded-full bg-secondary-container flex items-center justify-center text-on-secondary-container shrink-0">
                <span className="material-symbols-outlined text-3xl">notifications_active</span>
              </div>
              <div className="flex-1">
                <span className="block font-headline font-bold text-xl text-on-surface">Change Alert Mode</span>
                <span className="block text-on-surface-variant text-sm mt-1">Sound, Vibration, or SMS</span>
              </div>
              <span className={`material-symbols-outlined text-outline transition-transform duration-300 ${expandedSection === 'alert' ? 'rotate-180' : ''}`}>
                expand_more
              </span>
            </button>
            
            {/* Expandable Content for Alert Mode */}
            <div className={`transition-all duration-300 ease-in-out ${expandedSection === 'alert' ? 'max-h-[500px] opacity-100 border-t border-stone-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
              <div className="p-6 bg-stone-50">
                <p className="text-stone-500 font-body mb-4">Choose how you want to receive alerts:</p>
                <div className="grid grid-cols-3 gap-3 mb-6">
                  {['App', 'SMS', 'Voice'].map((mode) => (
                    <label key={mode} className="cursor-pointer">
                      <input 
                        type="checkbox" 
                        className="hidden peer" 
                        checked={alertModes[mode]}
                        onChange={() => setAlertModes(prev => ({...prev, [mode]: !prev[mode]}))}
                      />
                      <div className="flex flex-col items-center justify-center py-4 rounded-xl border-2 border-stone-200 peer-checked:border-green-600 peer-checked:bg-green-50 transition-all group hover:bg-stone-100">
                        <span className={`material-symbols-outlined text-3xl mb-1 transition-colors ${alertModes[mode] ? 'text-green-700' : 'text-stone-500 group-hover:text-stone-600'}`}>
                          {mode === 'App' ? 'smartphone' : mode === 'SMS' ? 'sms' : 'record_voice_over'}
                        </span>
                        <span className={`font-headline font-bold text-sm ${alertModes[mode] ? 'text-green-900' : 'text-stone-600'}`}>{mode}</span>
                      </div>
                    </label>
                  ))}
                </div>
                <button 
                  className="w-full bg-green-700 hover:bg-green-800 text-white font-headline font-bold py-4 rounded-xl transition-all shadow-md active:scale-95"
                  onClick={() => {
                    alert('Alert Mode Preference Saved!');
                    setExpandedSection(null);
                  }}
                >
                  Save Preference
                </button>
              </div>
            </div>
          </div>

          {/* App Info Card (Asymmetric Layout Example) */}
          <div className="mt-8 bg-surface-container-high rounded-xl overflow-hidden relative min-h-[160px] flex items-center p-8">
            <div className="relative z-10 max-w-[60%]">
              <h3 className="font-headline font-bold text-lg text-primary mb-1">Stay Protected</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">Uzhavan Alert uses satellite data to keep your crops safe. Version 2.4.0</p>
            </div>
            <div className="absolute right-0 top-0 bottom-0 w-1/3 overflow-hidden">
              <img 
                className="h-full w-full object-cover grayscale opacity-20" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuABnQKjaj_Dbc_bpkDZ9YMYg91VEvY-adC-yk6o70j78FlYhmcaZn3MadNkn9jKzpEOSI-wqdiHHS6cLV3N0YadcKcoiPZ4FDRMLenopWl08n5PIZqYdYuzBHt327rnHPcUbw8bIyd2SLiU8a-4bOc7ywl0GliIZggSeUZjJFyjHV3Ym5c51TX_INjH2zyRPXywUXZhL8P_Q4mTpRMRQpGOTvbTcQ1_epzFtt5bWPo9l3W4-wI2eZI2_P89ENYgpYWtRvhngFvbhY4" 
              />
            </div>
          </div>

          {/* Logout Button */}
          <button 
            className="mt-8 py-4 px-6 rounded-full border-2 border-outline-variant text-error font-headline font-bold text-center active:scale-95 transition-all"
            onClick={() => navigate('/')}
          >
            Sign Out
          </button>
        </div>
      </main>

      {/* BottomNavBar */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pt-3 pb-8 bg-stone-900 shadow-[0_-4px_24px_rgba(0,0,0,0.2)] rounded-t-[3rem]">
        {/* Home */}
        <button onClick={() => navigate('/dashboard')} className="flex flex-col items-center justify-center text-stone-400 px-6 py-2 hover:bg-stone-800 rounded-full transition-all">
          <span className="material-symbols-outlined mb-1">home_max</span>
          <span className="font-['Inter'] font-bold text-[10px] uppercase tracking-widest">Home</span>
        </button>
        {/* Alerts */}
        <button onClick={() => navigate('/history')} className="flex flex-col items-center justify-center text-stone-400 px-6 py-2 hover:bg-stone-800 rounded-full transition-all">
          <span className="material-symbols-outlined mb-1">notifications_active</span>
          <span className="font-['Inter'] font-bold text-[10px] uppercase tracking-widest">Alerts</span>
        </button>
        {/* Settings (Active) */}
        <button onClick={() => navigate('/settings')} className="flex flex-col items-center justify-center bg-green-900/40 text-green-100 rounded-full px-6 py-2 transition-all">
          <span className="material-symbols-outlined mb-1" style={{ fontVariationSettings: "'FILL' 1" }}>settings</span>
          <span className="font-['Inter'] font-bold text-[10px] uppercase tracking-widest">Settings</span>
        </button>
      </nav>
    </div>
  );
};

export default SettingsPage;
