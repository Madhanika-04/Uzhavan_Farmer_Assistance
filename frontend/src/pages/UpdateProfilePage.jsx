import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getFarmerProfile, updateFarmerProfile } from '../services/farmerService';

const UpdateProfilePage = () => {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState('');
  const [showSuccess, setShowSuccess] = useState(false);

  // State simulating user data
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    village: '',
    district: '',
    state: '',
    cropType: 'Paddy (Rice)',
    language: 'Tamil (தமிழ்)'
  });

  const [alertModes, setAlertModes] = useState({
    App: false,
    SMS: false,
    Voice: false
  });

  useEffect(() => {
    const fetchProfile = async () => {
      const id = localStorage.getItem('farmerId');
      if (!id) {
        setIsLoading(false);
        setErrorMsg('Not logged in. Please register first.');
        return;
      }
      try {
        const farmer = await getFarmerProfile(id);
        
        // Map backend names back to form state
        setFormData({
          name: farmer.name || '',
          phone: farmer.phoneNumber || '',
          village: farmer.village || '',
          district: farmer.district || '',
          state: farmer.state || '',
          cropType: (farmer.cropType && farmer.cropType[0]) ? `${farmer.cropType[0]}` : 'Paddy (Rice)',
          language: farmer.preferredLanguage || 'Tamil (தமிழ்)'
        });

        // Map modes
        const backendModes = farmer.alertModes || [];
        setAlertModes({
          App: backendModes.includes('App'),
          SMS: backendModes.includes('SMS'),
          Voice: backendModes.includes('Voice')
        });

      } catch (err) {
        setErrorMsg('Failed to load profile.');
      } finally {
        setIsLoading(false);
      }
    };
    fetchProfile();
  }, []);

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

  const handleSave = async () => {
    // Phone Validation
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(formData.phone) || formData.phone === '0000000000') {
      setErrorMsg('Invalid phone number. Must be exactly 10 digits and start with 6-9.');
      return;
    }

    const id = localStorage.getItem('farmerId');
    if (!id) return;

    setErrorMsg('');

    try {
      const selectedModes = Object.keys(alertModes).filter(mode => alertModes[mode]);
      const cropTypeArray = [formData.cropType.split(' ')[0]]; 
      const langStripped = formData.language.split(' ')[0];

      const payload = {
        name: formData.name,
        phoneNumber: formData.phone,
        village: formData.village,
        district: formData.district,
        state: formData.state,
        cropType: cropTypeArray,
        preferredLanguage: langStripped,
        alertModes: selectedModes
      };

      await updateFarmerProfile(id, payload);

      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        navigate('/settings');
      }, 2000);
    } catch (err) {
       setErrorMsg('Failed to update profile.');
    }
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen pb-32">
      {/* Top Banner Navigation */}
      <header className="fixed top-0 left-0 w-full z-50 bg-stone-900 flex justify-between items-center px-4 py-4 border-b border-stone-800 shadow-md">
        <div className="flex items-center">
          <button 
            onClick={() => navigate('/settings')}
            className="p-2 mr-2 text-stone-400 hover:bg-stone-800 hover:text-white rounded-full transition-colors active:scale-95 duration-150 ease-in-out flex items-center justify-center"
            title="Back to Settings"
          >
            <span className="material-symbols-outlined text-3xl">arrow_back</span>
          </button>
          <div className="flex items-center gap-2" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
            <span className="material-symbols-outlined text-green-400 text-3xl">agriculture</span>
            <h1 className="text-white font-extrabold tracking-tighter font-headline text-2xl hidden sm:block" style={{ textShadow: '0 0 10px rgba(74, 222, 128, 0.5)' }}>
              Uzhavan Alert
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="p-2 text-stone-400 hover:bg-stone-800 rounded-full transition-colors active:scale-95 duration-150 ease-in-out">
            <span className="material-symbols-outlined text-3xl">volume_up</span>
          </button>
        </div>
      </header>

      <main className="max-w-screen-md mx-auto px-6 pt-28">
        
        {/* Header Section */}
        <div className="mb-8">
          <h2 className="font-headline font-extrabold text-4xl text-stone-900">Update Profile</h2>
          <p className="text-stone-600 font-body text-xl mt-2">Edit your farming details and personal information.</p>
        </div>

        {/* Success Toast */}
        <div className={`transition-all duration-300 ease-in-out overflow-hidden ${showSuccess ? 'max-h-24 opacity-100 mb-6' : 'max-h-0 opacity-0 mb-0'}`}>
          <div className="bg-green-100 border-l-4 border-green-600 p-4 rounded-r-lg flex items-center gap-4">
            <span className="material-symbols-outlined text-green-600 text-3xl">check_circle</span>
            <span className="text-green-900 font-headline font-bold text-lg">Profile updated successfully</span>
          </div>
        </div>

        {/* Main Form Card */}
        <div className="bg-white rounded-3xl p-6 shadow-sm border border-stone-200">
          
          {/* Profile Avatar */}
          <div className="flex justify-center -mt-16 mb-8">
            <div className="w-24 h-24 rounded-full bg-green-50 border-4 border-white shadow-md flex items-center justify-center relative">
              <span className="material-symbols-outlined text-green-700 text-5xl">person</span>
              <button className="absolute bottom-0 right-0 bg-green-600 text-white p-2 rounded-full shadow-lg hover:bg-green-700 active:scale-95 transition-transform flex items-center justify-center">
                <span className="material-symbols-outlined text-sm">edit</span>
              </button>
            </div>
          </div>

          <form className="flex flex-col gap-10">
            {isLoading && (
              <div className="text-center font-body animate-pulse py-4 text-green-700">Loading your profile...</div>
            )}
            {errorMsg && (
              <div className="text-center font-body text-red-500 py-4">{errorMsg}</div>
            )}
            
            {/* --- Section: Personal Info --- */}
            <div className="flex flex-col gap-6">
              <h3 className="font-headline font-bold text-2xl text-stone-800 border-b border-stone-100 pb-3">Personal Information</h3>
              
              <div className="flex flex-col gap-3">
                <label className="font-headline font-bold text-stone-700 text-lg">Full Name</label>
                <input 
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full bg-stone-50 border-2 border-stone-200 focus:border-green-500 focus:ring-4 focus:ring-green-100 rounded-xl p-5 text-xl font-body text-stone-900 transition-all outline-none" 
                />
              </div>

              <div className="flex flex-col gap-3">
                <label className="font-headline font-bold text-stone-700 text-lg">Phone Number</label>
                <input 
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full bg-stone-50 border-2 border-stone-200 focus:border-green-500 focus:ring-4 focus:ring-green-100 rounded-xl p-5 text-xl font-body text-stone-900 transition-all outline-none" 
                />
              </div>

              <div className="flex flex-col gap-3">
                <label className="font-headline font-bold text-stone-700 text-lg">Village *</label>
                <div className="relative">
                  <input 
                    type="text"
                    name="village"
                    value={formData.village}
                    onChange={handleInputChange}
                    className="w-full bg-stone-50 border-2 border-stone-200 focus:border-green-500 focus:ring-4 focus:ring-green-100 rounded-xl p-5 pl-14 text-xl font-body text-stone-900 transition-all outline-none" 
                  />
                  <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-stone-500 text-3xl">location_on</span>
                </div>
              </div>

              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex flex-col gap-3 flex-1">
                  <label className="font-headline font-bold text-stone-700 text-lg">District *</label>
                  <div className="relative">
                    <input 
                      type="text"
                      name="district"
                      value={formData.district}
                      onChange={handleInputChange}
                      className="w-full bg-stone-50 border-2 border-stone-200 focus:border-green-500 focus:ring-4 focus:ring-green-100 rounded-xl p-5 pl-14 text-xl font-body text-stone-900 transition-all outline-none" 
                    />
                    <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-stone-500 text-3xl">map</span>
                  </div>
                </div>

                <div className="flex flex-col gap-3 flex-1">
                  <label className="font-headline font-bold text-stone-700 text-lg">State *</label>
                  <div className="relative">
                    <input 
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      className="w-full bg-stone-50 border-2 border-stone-200 focus:border-green-500 focus:ring-4 focus:ring-green-100 rounded-xl p-5 pl-14 text-xl font-body text-stone-900 transition-all outline-none" 
                    />
                    <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-stone-500 text-3xl">terrain</span>
                  </div>
                </div>
              </div>
            </div>

            {/* --- Section: Farm Info --- */}
            <div className="flex flex-col gap-6">
              <h3 className="font-headline font-bold text-2xl text-stone-800 border-b border-stone-100 pb-3">Farm Information</h3>
              
              <div className="flex flex-col gap-3">
                <label className="font-headline font-bold text-stone-700 text-lg">Major Crop Type</label>
                <div className="relative">
                  <select 
                    name="cropType"
                    value={formData.cropType}
                    onChange={handleInputChange}
                    className="w-full bg-stone-50 border-2 border-stone-200 focus:border-green-500 focus:ring-4 focus:ring-green-100 rounded-xl p-5 text-xl font-body text-stone-900 transition-all appearance-none cursor-pointer outline-none"
                  >
                    <option>Paddy (Rice)</option>
                    <option>Sugarcane</option>
                    <option>Cotton</option>
                    <option>Maize</option>
                    <option>Vegetables</option>
                    <option>Other</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-5 top-1/2 -translate-y-1/2 text-stone-500 pointer-events-none text-3xl">expand_more</span>
                </div>
              </div>
            </div>

            {/* --- Section: Preferences --- */}
            <div className="flex flex-col gap-6">
              <h3 className="font-headline font-bold text-2xl text-stone-800 border-b border-stone-100 pb-3">Preferences</h3>
              
              <div className="flex flex-col gap-3">
                <label className="font-headline font-bold text-stone-700 text-lg">Preferred Language</label>
                <div className="relative">
                  <select 
                    name="language"
                    value={formData.language}
                    onChange={handleInputChange}
                    className="w-full bg-stone-50 border-2 border-stone-200 focus:border-green-500 focus:ring-4 focus:ring-green-100 rounded-xl p-5 text-xl font-body text-stone-900 transition-all appearance-none cursor-pointer outline-none"
                  >
                    <option>Tamil (தமிழ்)</option>
                    <option>English</option>
                    <option>Hindi (हिन्दी)</option>
                    <option>Telugu (తెలుగు)</option>
                    <option>Kannada (ಕನ್ನಡ)</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-5 top-1/2 -translate-y-1/2 text-stone-500 pointer-events-none text-3xl">expand_more</span>
                </div>
              </div>

              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-1">
                  <label className="font-headline font-bold text-stone-700 text-lg">Preferred Alert Mode</label>
                  <p className="text-stone-500 font-body text-base">Choose how you want to receive farming alerts.</p>
                </div>
                <div className="grid grid-cols-3 gap-3">
                  {['App', 'SMS', 'Voice'].map((mode) => (
                    <label key={mode} className="cursor-pointer h-32">
                      <input 
                        type="checkbox" 
                        name={`alert_mode_${mode.toLowerCase()}`}
                        className="hidden peer" 
                        checked={alertModes[mode]}
                        onChange={() => toggleAlertMode(mode)}
                      />
                      <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-stone-50 border-2 border-stone-200 peer-checked:border-green-600 peer-checked:bg-green-50 transition-all h-full group hover:bg-stone-100">
                        <span className={`material-symbols-outlined text-4xl mb-2 transition-colors ${alertModes[mode] ? 'text-green-700' : 'text-stone-500 group-hover:text-stone-600'}`}>
                          {mode === 'App' ? 'smartphone' : mode === 'SMS' ? 'sms' : 'record_voice_over'}
                        </span>
                        <span className={`font-headline font-bold text-lg ${alertModes[mode] ? 'text-green-900' : 'text-stone-600'}`}>{mode}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <button 
                type="button"
                onClick={handleSave}
                disabled={showSuccess}
                className="w-full sm:w-2/3 bg-green-700 hover:bg-green-800 text-white text-xl font-headline font-extrabold py-5 rounded-xl shadow-lg transition-all active:scale-95 disabled:opacity-70 disabled:active:scale-100 flex items-center justify-center gap-3"
              >
                {showSuccess ? 'Saved!' : 'Save Changes'}
                {!showSuccess && <span className="material-symbols-outlined">check_circle</span>}
              </button>
              
              <button 
                type="button"
                onClick={() => navigate('/settings')}
                className="w-full sm:w-1/3 bg-white border-2 border-stone-300 hover:bg-stone-50 text-stone-700 text-xl font-headline font-bold py-5 rounded-xl transition-all active:scale-95 flex items-center justify-center"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
};

export default UpdateProfilePage;
