import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { registerFarmer } from '../services/farmerService';

const RegisterPage = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  
  // Form State
  const [formData, setFormData] = useState({
    name: '',
    phoneNumber: '',
    village: '',
    district: '',
    state: '',
    cropType: 'Paddy (Rice)',
    preferredLanguage: 'Tamil (தமிழ்)'
  });

  const [alertModes, setAlertModes] = useState({
    App: true,
    SMS: false,
    Voice: false
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const toggleAlertMode = (mode) => {
    setAlertModes(prev => ({
      ...prev,
      [mode]: !prev[mode]
    }));
  };

  const handleRegister = async () => {
    // Basic Validation
    if(!formData.name || !formData.phoneNumber || !formData.village || !formData.district || !formData.state) {
      setErrorMsg('Please fill out all required fields.');
      return;
    }

    // Phone Validation
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(formData.phoneNumber) || formData.phoneNumber === '0000000000') {
      setErrorMsg('Invalid phone number. Must be exactly 10 digits and start with 6-9.');
      return;
    }

    setIsLoading(true);
    setErrorMsg('');

    // Prepare data for backend
    const selectedModes = Object.keys(alertModes).filter(mode => alertModes[mode]);
    // The backend expects cropType as an array
    const cropTypeArray = [formData.cropType.split(' ')[0]]; 
    // Simplify language explicitly 
    const langStripped = formData.preferredLanguage.split(' ')[0];

    const payload = {
      name: formData.name,
      phoneNumber: formData.phoneNumber,
      village: formData.village,
      district: formData.district,
      state: formData.state,
      cropType: cropTypeArray,
      preferredLanguage: langStripped,
      alertModes: selectedModes
    };

    try {
      const response = await registerFarmer(payload);
      // Store user identity for the session
      localStorage.setItem('farmerId', response._id);
      
      // Navigate to dashboard after short delay for wow factor
      setTimeout(() => {
        navigate('/dashboard');
      }, 800);
      
    } catch (err) {
      setIsLoading(false);
      setErrorMsg(err.message || 'Registration failed. Please try again.');
    }
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen">
      {/* Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 z-[100] bg-stone-900/90 backdrop-blur-md flex flex-col items-center justify-center transition-all duration-500">
          <div className="relative flex items-center justify-center w-48 h-48">
            {/* Outer Rotating Ring */}
            <div className="absolute inset-0 loader-ring opacity-80"></div>
            {/* Inner Rotating Ring */}
            <div className="absolute inset-4 loader-ring-inner opacity-60"></div>
            {/* Central Glow & Logo */}
            <div className="relative w-24 h-24 rounded-full bg-stone-800 flex items-center justify-center z-10 shadow-[0_0_40px_rgba(74,222,128,0.3)]">
              <span className="material-symbols-outlined text-green-400 text-5xl animate-pulse" style={{ fontVariationSettings: "'FILL' 1" }}>
                agriculture
              </span>
            </div>
          </div>
          
          <div className="mt-8 flex flex-col items-center gap-2">
            <h2 className="font-headline text-3xl font-extrabold tracking-[0.15em] uppercase text-shimmer">
              Uzhavan Alert
            </h2>
            <p className="text-stone-400 font-body text-sm uppercase tracking-widest animate-pulse opacity-70">
              Initializing...
            </p>
          </div>
        </div>
      )}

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

      <main className="max-w-screen-md mx-auto px-6 pt-24 pb-48">
        {/* Hero/Header Section */}
        <section className="mb-12">
          <div className="flex flex-col gap-4">
            <span className="inline-flex w-fit px-6 py-2 rounded-full bg-secondary-container text-on-secondary-container font-headline font-bold text-sm uppercase tracking-widest">Registration</span>
            <h2 className="font-headline text-4xl font-extrabold text-on-background leading-tight">Register to receive farming alerts</h2>
            <p className="font-body text-lg text-on-surface-variant max-w-lg">Get weather and crop advice on your phone</p>
          </div>
        </section>

        {/* Registration Form Card */}
        <div className="bg-surface-container-lowest rounded-xl p-8 shadow-sm">
          <form className="flex flex-col gap-10">
            {/* Error Message Display */}
            {errorMsg && (
              <div className="bg-red-500/10 border border-red-500/30 text-red-500 rounded-lg p-4 font-body font-medium animate-pulse">
                {errorMsg}
              </div>
            )}

            {/* Section: Personal Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Name Field */}
              <div className="flex flex-col gap-3">
                <label className="font-headline font-bold text-on-surface text-lg ml-1">Full Name *</label>
                <input
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full bg-surface-container-highest border-none rounded-lg p-5 text-xl font-body focus:ring-2 focus:ring-primary transition-all placeholder:text-outline-variant"
                  placeholder="Enter your name"
                  type="text"
                />
              </div>
              {/* Phone Field */}
              <div className="flex flex-col gap-3">
                <label className="font-headline font-bold text-on-surface text-lg ml-1">Phone Number *</label>
                <input
                  name="phoneNumber"
                  value={formData.phoneNumber}
                  onChange={handleInputChange}
                  className="w-full bg-surface-container-highest border-none rounded-lg p-5 text-xl font-body focus:ring-2 focus:ring-primary transition-all placeholder:text-outline-variant"
                  placeholder="e.g. 9876543210"
                  type="tel"
                />
              </div>
            </div>

            {/* Section: Farming Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Village Field */}
              <div className="flex flex-col gap-3">
                <label className="font-headline font-bold text-on-surface text-lg ml-1">Village *</label>
                <div className="relative">
                  <input
                    name="village"
                    value={formData.village}
                    onChange={handleInputChange}
                    className="w-full bg-surface-container-highest border-none rounded-lg p-5 pl-14 text-xl font-body focus:ring-2 focus:ring-primary transition-all placeholder:text-outline-variant"
                    placeholder="E.g., Melur"
                    type="text"
                  />
                  <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-primary">location_on</span>
                </div>
              </div>
              {/* District Field */}
              <div className="flex flex-col gap-3">
                <label className="font-headline font-bold text-on-surface text-lg ml-1">District *</label>
                <div className="relative">
                  <input
                    name="district"
                    value={formData.district}
                    onChange={handleInputChange}
                    className="w-full bg-surface-container-highest border-none rounded-lg p-5 pl-14 text-xl font-body focus:ring-2 focus:ring-primary transition-all placeholder:text-outline-variant"
                    placeholder="E.g., Madurai"
                    type="text"
                  />
                  <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-primary">map</span>
                </div>
              </div>
              {/* State Field */}
              <div className="flex flex-col gap-3">
                <label className="font-headline font-bold text-on-surface text-lg ml-1">State *</label>
                <div className="relative">
                  <input
                    name="state"
                    value={formData.state}
                    onChange={handleInputChange}
                    className="w-full bg-surface-container-highest border-none rounded-lg p-5 pl-14 text-xl font-body focus:ring-2 focus:ring-primary transition-all placeholder:text-outline-variant"
                    placeholder="E.g., Tamil Nadu"
                    type="text"
                  />
                  <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-primary">terrain</span>
                </div>
              </div>
              {/* Crop Type */}
              <div className="flex flex-col gap-3 md:col-span-2 lg:col-span-3">
                <label className="font-headline font-bold text-on-surface text-lg ml-1">Major Crop Type</label>
                <select 
                  name="cropType"
                  value={formData.cropType}
                  onChange={handleInputChange}
                  className="w-full bg-surface-container-highest border-none rounded-lg p-5 text-xl font-body focus:ring-2 focus:ring-primary transition-all appearance-none cursor-pointer">
                  <option>Paddy (Rice)</option>
                  <option>Sugarcane</option>
                  <option>Cotton</option>
                  <option>Maize</option>
                  <option>Vegetables</option>
                  <option>Other</option>
                </select>
              </div>
            </div>

            {/* Section: Preferences */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Language Selection */}
              <div className="flex flex-col gap-3">
                <label className="font-headline font-bold text-on-surface text-lg ml-1">Preferred Language</label>
                <select 
                  name="preferredLanguage"
                  value={formData.preferredLanguage}
                  onChange={handleInputChange}
                  className="w-full bg-surface-container-highest border-none rounded-lg p-5 text-xl font-body focus:ring-2 focus:ring-primary transition-all appearance-none cursor-pointer">
                  <option>Tamil (தமிழ்)</option>
                  <option>English</option>
                  <option>Hindi (हिन्दी)</option>
                  <option>Telugu (తెలుగు)</option>
                  <option>Kannada (ಕನ್ನಡ)</option>
                </select>
              </div>
              {/* Alert Mode - Multi-select Improved */}
              <div className="flex flex-col gap-3">
                <div className="flex flex-col gap-1 ml-1">
                  <label className="font-headline font-bold text-on-surface text-lg">Alert Mode</label>
                  <p className="text-sm text-on-surface-variant font-body">Choose how you want to receive alerts</p>
                </div>
                <div className="flex gap-4">
                  {['App', 'SMS', 'Voice'].map((mode) => (
                    <label key={mode} className="flex-1 cursor-pointer">
                      <input
                        type="checkbox"
                        name={`alert_mode_${mode.toLowerCase()}`}
                        className="hidden peer"
                        checked={alertModes[mode]}
                        onChange={() => toggleAlertMode(mode)}
                      />
                      <div className="flex flex-col items-center justify-center p-4 rounded-lg bg-surface-container-low border-2 border-transparent peer-checked:border-primary peer-checked:bg-primary-fixed-dim transition-all h-full">
                        <span className="material-symbols-outlined text-3xl mb-1">
                          {mode === 'App' ? 'smartphone' : mode === 'SMS' ? 'sms' : 'record_voice_over'}
                        </span>
                        <span className="font-label font-bold text-xs uppercase">{mode}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Section: Confirmation */}
            <div className="mt-8 flex flex-col gap-6">
              <div className="flex items-start gap-4 p-4 bg-tertiary-fixed-dim/30 rounded-lg">
                <span className="material-symbols-outlined text-tertiary mt-1" style={{ fontVariationSettings: "'FILL' 1" }}>verified_user</span>
                <p className="font-body text-sm text-on-tertiary-fixed-variant leading-relaxed">
                  By clicking Register, you agree to receive agricultural weather alerts and crop advice. Your data is secured and only used for alerts.
                </p>
              </div>
              {/* Register Button */}
              <button
                className="group relative overflow-hidden bg-gradient-to-r from-primary to-primary-container text-white rounded-xl py-6 px-12 text-2xl font-headline font-extrabold tracking-tight shadow-xl hover:shadow-2xl transition-all active:scale-95 duration-150 disabled:opacity-70 disabled:active:scale-100"
                type="button"
                onClick={handleRegister}
                disabled={isLoading}
              >
                <span className="relative z-10 flex items-center justify-center gap-3">
                  {isLoading ? 'Registering...' : 'Register Now'}
                  {!isLoading && <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">arrow_forward</span>}
                </span>
              </button>
            </div>
          </form>
        </div>

        {/* Supportive Visual Bento */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-surface-container-low p-6 rounded-lg flex flex-col gap-3">
            <span className="material-symbols-outlined text-primary text-4xl">wb_sunny</span>
            <h4 className="font-headline font-bold text-on-surface">Weather Forecasts</h4>
            <p className="font-body text-sm text-on-surface-variant">Precise micro-climate data for your specific village location.</p>
          </div>
          <div className="bg-surface-container-low p-6 rounded-lg flex flex-col gap-3">
            <span className="material-symbols-outlined text-secondary text-4xl">bug_report</span>
            <h4 className="font-headline font-bold text-on-surface">Pest Alerts</h4>
            <p className="font-body text-sm text-on-surface-variant">Early warnings for outbreaks based on regional monitoring.</p>
          </div>
          <div className="bg-surface-container-low p-6 rounded-lg flex flex-col gap-3">
            <span className="material-symbols-outlined text-tertiary text-4xl">payments</span>
            <h4 className="font-headline font-bold text-on-surface">Market Prices</h4>
            <p className="font-body text-sm text-on-surface-variant">Daily wholesale rates from the nearest Mandi directly to you.</p>
          </div>
        </div>
      </main>



      {/* Decorative Illustration */}
      <div className="fixed bottom-0 right-0 -z-10 opacity-10 pointer-events-none translate-x-1/4 translate-y-1/4">
        <img
          className="w-[800px] h-auto object-contain"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBhvUJD3LkztjwbdMPf37sgvVaDnMzuAwQvKaAOIOq3YqCt7M7UFoJcD9ERTJl85SGpAFQCosd50O5iVsgwLrAgiDGudZc_Q6wEXmQnYoC_aFqiHy02RFccfG2FZRikAnKQKfEtui4MA11PgXNcJkXnMO2mcegjtNmvUS7Uf_Jx1BY0lL3U5iOglAeDja6s659rUySX5secOzCVN03cIryOBbB-gBuwDSQbijMEU3YRcAQz5OK6qCEEuOmZHDpc4rbP1TbT98LjgdQ"
        />
      </div>
    </div>
  );
};

export default RegisterPage;
