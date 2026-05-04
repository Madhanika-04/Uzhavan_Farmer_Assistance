import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllAlerts } from '../services/alertService';

const AlertHistoryPage = () => {
  const navigate = useNavigate();
  const [alerts, setAlerts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const fetchAlerts = async () => {
      try {
        const data = await getAllAlerts();
        setAlerts(data);
      } catch (err) {
        setErrorMsg('Failed to load alert history.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchAlerts();
  }, []);

  const handleVoiceAlert = (text) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      window.speechSynthesis.speak(utterance);
    } else {
      alert("Speech synthesis is not supported in this browser.");
    }
  };

  const getFormatDate = (dateString) => {
    const d = new Date(dateString);
    return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
  };
  const getFormatTime = (dateString) => {
    const d = new Date(dateString);
    return d.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
  };


  return (
    <div className="bg-surface text-on-surface font-body selection:bg-primary-fixed-dim min-h-screen">
      {/* TopAppBar */}
      <header className="fixed top-0 left-0 w-full z-50 bg-stone-900 flex justify-between items-center px-6 py-4 border-b border-stone-800">
        <div className="flex items-center gap-3" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
          <span className="material-symbols-outlined text-green-400 text-3xl">agriculture</span>
          <h1 className="text-white font-extrabold tracking-tighter font-headline text-2xl" style={{ textShadow: '0 0 10px rgba(74, 222, 128, 0.5)' }}>
            Uzhavan Alert
          </h1>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 text-stone-400 hover:bg-stone-800 rounded-full transition-colors active:scale-95 duration-150 ease-in-out">
            <span className="material-symbols-outlined">volume_up</span>
          </button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-6 pt-24 pb-32">
        {/* Page Header */}
        <div className="mb-10">
          <h2 className="font-headline font-extrabold text-3xl tracking-tight text-on-surface mb-2">Alert History</h2>
          <p className="text-on-surface-variant font-medium">Review past environmental and crop notifications.</p>
        </div>

        {/* History List (No Dividers, Vertical Flow) */}
        <div className="flex flex-col gap-6">
          {isLoading ? (
            <div className="text-center font-body animate-pulse py-10">Loading alerts...</div>
          ) : errorMsg ? (
            <div className="text-center text-red-500 font-body py-10">{errorMsg}</div>
          ) : alerts.length === 0 ? (
            <div className="text-center text-on-surface-variant font-body py-10">No alerts found.</div>
          ) : (
            alerts.map((entry, index) => (
              <div key={entry._id || index} className="bg-surface-container-low rounded-xl p-6 flex flex-col gap-4 relative group">
                <div className="flex justify-between items-start">
                  <span className={`font-headline font-bold text-xl tracking-tight ${index === 0 ? 'text-primary' : 'text-on-surface'}`}>
                    {getFormatDate(entry.createdAt)}
                  </span>
                  {entry.riskLevel && (
                    <span className={`px-4 py-1 rounded-full text-[10px] font-bold tracking-widest uppercase ${entry.riskLevel === 'Critical' || entry.riskLevel === 'High' ? 'bg-red-900/40 text-red-100' : 'bg-tertiary-fixed text-on-tertiary-fixed'}`}>
                      {entry.riskLevel}
                    </span>
                  )}
                </div>
                <h3 className="font-headline font-bold text-lg text-on-surface">
                  {entry.title}
                </h3>
                <p className="font-body text-md leading-relaxed text-on-surface-variant">
                  {entry.message}
                </p>
                <div className="flex justify-between items-end mt-2">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px] text-on-surface-variant">schedule</span>
                    <span className="text-xs font-label font-bold text-on-surface-variant uppercase tracking-wider">{getFormatTime(entry.createdAt)}</span>
                  </div>
                  <button 
                    onClick={() => handleVoiceAlert(entry.message)}
                    className="p-3 bg-surface-container-high rounded-full text-primary hover:bg-primary hover:text-white transition-all active:scale-90 shadow-sm"
                    title="Listen to Alert"
                  >
                    <span className="material-symbols-outlined text-[20px]">volume_up</span>
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Pagination / Empty State Footer */}
        <div className="mt-12 text-center">
          <button 
            className="bg-surface-container-high text-primary font-bold px-8 py-3 rounded-xl hover:bg-surface-container transition-colors active:scale-95"
            onClick={() => alert('Loading older records...')}
          >
            Load Older Records
          </button>
        </div>
      </main>

      {/* BottomNavBar */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pt-3 pb-8 bg-stone-900 shadow-[0_-4px_24px_rgba(0,0,0,0.2)] rounded-t-[3rem]">
        <button onClick={() => navigate('/dashboard')} className="flex flex-col items-center justify-center text-stone-400 px-6 py-2 hover:bg-stone-800 rounded-full transition-all">
          <span className="material-symbols-outlined">home_max</span>
          <span className="font-['Inter'] font-bold text-[12px] uppercase tracking-widest mt-1">Home</span>
        </button>
        <button onClick={() => navigate('/history')} className="flex flex-col items-center justify-center bg-green-900/40 text-green-100 rounded-full px-6 py-2 transition-all">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>notifications_active</span>
          <span className="font-['Inter'] font-bold text-[12px] uppercase tracking-widest mt-1">Alerts</span>
        </button>
        <button onClick={() => navigate('/settings')} className="flex flex-col items-center justify-center text-stone-400 px-6 py-2 hover:bg-stone-800 rounded-full transition-all">
          <span className="material-symbols-outlined">settings</span>
          <span className="font-['Inter'] font-bold text-[12px] uppercase tracking-widest mt-1">Settings</span>
        </button>
      </nav>

      {/* Subtle Texture Background */}
      <div className="fixed inset-0 -z-10 pointer-events-none opacity-20" style={{ background: 'radial-gradient(circle at 2px 2px, #bfcaba 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
    </div>
  );
};

export default AlertHistoryPage;
