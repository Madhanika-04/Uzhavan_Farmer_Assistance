import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllAlerts } from '../services/alertService';
import { getSampleWeather } from '../services/weatherService';
import { getSampleAdvisory } from '../services/advisoryService';

const HomePage = () => {
  const navigate = useNavigate();
  const [isPlaying, setIsPlaying] = useState(false);
  const [latestAlert, setLatestAlert] = useState(null);
  const [isLoadingAlert, setIsLoadingAlert] = useState(true);
  const [alertError, setAlertError] = useState('');

  const [weatherData, setWeatherData] = useState(null);
  const [advisoryData, setAdvisoryData] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const alerts = await getAllAlerts();
        if (alerts && alerts.length > 0) setLatestAlert(alerts[0]);
      } catch (err) {
        setAlertError('Failed to load alerts.');
      } finally {
        setIsLoadingAlert(false);
      }

      try {
        const weather = await getSampleWeather();
        setWeatherData(weather);
      } catch(e) { console.error(e) }

      try {
        const adv = await getSampleAdvisory();
        setAdvisoryData(adv);
      } catch(e) { console.error(e) }
    };
    fetchData();
  }, []);

  const handleVoiceAlert = (text) => {
    if ('speechSynthesis' in window) {
      if (isPlaying) {
        window.speechSynthesis.cancel();
        setIsPlaying(false);
        return;
      }
      setIsPlaying(true);
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.onend = () => setIsPlaying(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="bg-background text-on-background font-body min-h-screen pb-32">
      {/* TopAppBar */}
      <header className="fixed top-0 left-0 w-full z-50 bg-stone-900 flex justify-between items-center px-6 py-4 border-b border-stone-800">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate('/')}>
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

      <main className="max-w-4xl mx-auto px-6 pt-24 space-y-10">
        {/* Hero: Weather Summary Section (Bento Layout) */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Main Weather Display */}
          <div className="md:col-span-2 bg-surface-container-lowest rounded-xl p-8 flex flex-col justify-between shadow-sm relative overflow-hidden">
            <div className="flex justify-between items-start z-10">
              <div>
                <p className="text-on-surface-variant font-label text-xs uppercase tracking-widest mb-1">Current Condition</p>
                <h2 className="text-on-surface font-headline font-bold text-2xl">{weatherData ? weatherData.condition : "Loading..."}</h2>
              </div>
              <div className="text-right">
                <span className="material-symbols-outlined text-surface-tint text-5xl">cloud_queue</span>
              </div>
            </div>
            <div className="mt-8 z-10">
              <div className="flex items-baseline gap-2">
                <span className="font-headline font-extrabold text-[4.5rem] leading-none tracking-tighter text-primary">
                  {weatherData ? weatherData.temperature.replace('°C', '') : '--'}°
                </span>
                <span className="text-on-surface-variant font-headline text-2xl font-bold">C</span>
              </div>
              <p className="text-on-surface-variant font-body mt-2">{weatherData ? weatherData.location : "Loading..."}</p>
              <p className="text-primary font-body text-sm mt-1">{weatherData ? weatherData.forecast : ""}</p>
            </div>
            {/* Decorative element */}
            <div className="absolute -right-12 -bottom-12 w-48 h-48 bg-primary-container/10 rounded-full blur-3xl"></div>
          </div>

          {/* Mini Metrics */}
          <div className="flex flex-col gap-6">
            <div className="bg-tertiary-fixed flex-1 rounded-xl p-6 flex flex-col justify-center items-center text-center">
              <span className="material-symbols-outlined text-on-tertiary-fixed text-4xl mb-2">water_drop</span>
              <p className="text-on-tertiary-fixed font-headline font-extrabold text-2xl">{weatherData ? weatherData.humidity : "--%"}</p>
              <p className="text-on-tertiary-fixed-variant font-label text-xs uppercase font-bold">Humidity</p>
            </div>
            <div className="bg-secondary-fixed flex-1 rounded-xl p-6 flex flex-col justify-center items-center text-center">
              <span className="material-symbols-outlined text-on-secondary-fixed text-4xl mb-2">umbrella</span>
              <p className="text-on-secondary-fixed font-headline font-extrabold text-2xl">65%</p>
              <p className="text-on-secondary-fixed-variant font-label text-xs uppercase font-bold">Rain Chance</p>
            </div>
          </div>
        </section>

        {/* Today's Alert Card (Urgent yet Earthy) */}
        <section>
          <div className="bg-secondary-container rounded-xl p-1 shadow-md">
            <div className="bg-surface-container-lowest rounded-[2.75rem] p-8 md:p-10 flex flex-col md:flex-row items-center gap-8 border-4 border-secondary-container relative min-h-[250px]">
              
              {isLoadingAlert ? (
                <div className="w-full flex justify-center items-center h-full">
                  <div className="text-on-surface-variant font-body animate-pulse">Fetching latest alert...</div>
                </div>
              ) : alertError ? (
                <div className="w-full text-center text-red-500 font-body">{alertError}</div>
              ) : latestAlert ? (
                <>
                  <div className="bg-secondary-container w-24 h-24 rounded-full flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-on-secondary-container text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                      {latestAlert.category === 'Weather' ? 'storm' : 'warning'}
                    </span>
                  </div>
                  <div className="flex-grow text-center md:text-left relative">
                    <div className="flex flex-wrap items-center gap-3 mb-4 justify-center md:justify-start">
                      <span className="inline-block px-4 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-xs font-bold uppercase tracking-widest">{latestAlert.category || 'Warning'}</span>
                      <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-label text-xs font-bold uppercase tracking-widest border shadow-sm ${latestAlert.riskLevel === 'Critical' || latestAlert.riskLevel === 'High' ? 'bg-red-50 text-red-700 border-red-200' : 'bg-orange-50 text-orange-700 border-orange-200'}`}>
                        <span className={`w-2 h-2 rounded-full animate-pulse ${latestAlert.riskLevel === 'Critical' || latestAlert.riskLevel === 'High' ? 'bg-red-600' : 'bg-orange-600'}`}></span>
                        Risk Level: {latestAlert.riskLevel}
                      </span>
                    </div>
                    <h3 className="font-headline font-extrabold text-3xl text-on-surface mb-2">{latestAlert.title || "Today's Alert"}</h3>
                    <p className="text-on-surface-variant font-body text-xl leading-relaxed mb-6">{latestAlert.message}</p>
                    
                    {latestAlert.recommendedActions && latestAlert.recommendedActions.length > 0 && (
                      <div className="mb-6 text-left">
                        <span className="font-bold text-sm text-on-surface uppercase tracking-widest mb-2 block">Recommended Action</span>
                        <ul className="list-disc list-inside text-on-surface-variant font-body text-sm space-y-1">
                          {latestAlert.recommendedActions.map((action, idx) => (
                            <li key={idx}>{action}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    
                    <div className="flex justify-end">
                      <button 
                        onClick={() => handleVoiceAlert(latestAlert.message)}
                        className="p-3 bg-secondary-container rounded-full text-on-secondary-container hover:bg-on-secondary-container hover:text-white transition-all active:scale-90 shadow-sm"
                        title="Listen to Alert"
                      >
                        <span className="material-symbols-outlined text-[24px]">volume_up</span>
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="w-full text-center text-on-surface-variant font-body">No active alerts right now.</div>
              )}
            </div>
          </div>
        </section>

        {/* Advisory Section with Voice Control */}
        <section className="bg-surface-container-low rounded-xl p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-start gap-6">
            <div className="bg-primary-container p-4 rounded-full text-on-primary-container hidden sm:flex">
              <span className="material-symbols-outlined text-3xl">psychology</span>
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h4 className="font-headline font-bold text-xl text-primary">Farm Advisory</h4>
                {advisoryData && <span className="bg-primary hover:bg-primary-dark text-white text-xs px-2 py-0.5 rounded-full font-bold">{advisoryData.crop}</span>}
              </div>
              <p className="text-on-surface text-lg font-medium italic">
                "{advisoryData ? advisoryData.advisory : 'Loading advisory...'}"
              </p>
            </div>
          </div>
          <button 
            onClick={() => handleVoiceAlert(advisoryData ? advisoryData.advisory : '')}
            className={`flex items-center gap-4 px-8 py-5 rounded-full font-bold shadow-lg transition-all group ${isPlaying ? 'bg-primary-container text-on-primary-container scale-95 shadow-inner' : 'bg-primary text-on-primary hover:bg-primary-container active:scale-95'}`}
          >
            {isPlaying ? (
              <>
                <div className="flex items-end justify-center gap-[3px] h-6 w-8 pb-1">
                  <div className="w-1 bg-current animate-[pulse_0.8s_ease-in-out_infinite] rounded-full h-full"></div>
                  <div className="w-1 bg-current animate-[pulse_0.8s_ease-in-out_infinite_reverse] rounded-full h-3/4" style={{ animationDelay: '150ms' }}></div>
                  <div className="w-1 bg-current animate-[pulse_0.8s_ease-in-out_infinite] rounded-full h-full" style={{ animationDelay: '300ms' }}></div>
                  <div className="w-1 bg-current animate-[pulse_0.8s_ease-in-out_infinite_reverse] rounded-full h-1/2" style={{ animationDelay: '450ms' }}></div>
                </div>
                <span className="uppercase tracking-widest text-sm">Playing...</span>
              </>
            ) : (
              <>
                <span className="material-symbols-outlined text-3xl group-hover:scale-110 transition-transform" style={{ fontVariationSettings: "'FILL' 1" }}>volume_up</span>
                <span className="uppercase tracking-widest text-sm">Listen Now</span>
              </>
            )}
          </button>
        </section>

        {/* Action Buttons Section */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-12">
          {/* Large Refresh Button */}
          <button className="bg-surface-container-high hover:bg-surface-dim transition-colors rounded-xl py-8 flex flex-col items-center justify-center gap-3 active:scale-[0.98]">
            <span className="material-symbols-outlined text-4xl text-primary">refresh</span>
            <span className="font-headline font-bold text-lg text-on-surface">Refresh Data</span>
          </button>
          {/* Emergency Advice Button */}
          <button className="bg-gradient-to-br from-primary to-primary-container text-on-primary rounded-xl py-8 flex flex-col items-center justify-center gap-3 shadow-xl active:scale-[0.98]">
            <span className="material-symbols-outlined text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>emergency_share</span>
            <span className="font-headline font-bold text-lg">Get Today's Advice</span>
          </button>
        </section>

        {/* Decorative Info Card */}
        <section className="relative rounded-xl h-64 overflow-hidden shadow-lg mb-12">
          <img 
            alt="Lush green field" 
            className="w-full h-full object-cover" 
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuANubFk7uEmtV7_WYIINy8-gPZph-ht5OVTiNjXd_Cw6bUPkXMf0hWLN3bhXztXkf4cVYl-5wqc8ilCb8tGaSGRz8RidPq5E2DMoxAgzNYikeM6ezvCLEerovrqBry93-8F2a2g4ics5m_6MFUNn-FZoeFXLZKekwXueGWqqMOPVP9F42lZr0_qKNv7WY6wZDjd0O2b7ggRQ4kbggnXUqAGHyrkrzEGA9VaQ3wvwgPfDTnWU_cJy-4r3SytPl2xMJK_Hrwhgt9tR84"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8">
            <h5 className="text-white font-headline font-bold text-2xl">Crop Protection Guide</h5>
            <p className="text-white/80 font-body">Learn how to safeguard your crops against unseasonal rain.</p>
          </div>
        </section>
      </main>

      {/* BottomNavBar */}
      <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 pt-3 pb-8 bg-stone-900 shadow-[0_-4px_24px_rgba(0,0,0,0.2)] rounded-t-[3rem] border-none">
        <button onClick={() => navigate('/dashboard')} className="flex flex-col items-center justify-center bg-green-900/40 text-green-100 rounded-full px-6 py-2 transition-all">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>home_max</span>
          <span className="font-['Inter'] font-bold text-[12px] uppercase tracking-widest mt-1">Home</span>
        </button>
        <button onClick={() => navigate('/history')} className="flex flex-col items-center justify-center text-stone-400 px-6 py-2 hover:bg-stone-800 rounded-full transition-all">
          <span className="material-symbols-outlined">notifications_active</span>
          <span className="font-['Inter'] font-bold text-[12px] uppercase tracking-widest mt-1">Alerts</span>
        </button>
        <button onClick={() => navigate('/settings')} className="flex flex-col items-center justify-center text-stone-400 px-6 py-2 hover:bg-stone-800 rounded-full transition-all">
          <span className="material-symbols-outlined">settings</span>
          <span className="font-['Inter'] font-bold text-[12px] uppercase tracking-widest mt-1">Settings</span>
        </button>
      </nav>
    </div>
  );
};

export default HomePage;
