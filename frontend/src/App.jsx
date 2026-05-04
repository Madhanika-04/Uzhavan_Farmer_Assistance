import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import HomePage from './pages/HomePage';
import RegisterPage from './pages/RegisterPage';
import AlertHistoryPage from './pages/AlertHistoryPage';
import SettingsPage from './pages/SettingsPage';
import AdminPage from './pages/AdminPage';
import UpdateProfilePage from './pages/UpdateProfilePage';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-background font-body">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<HomePage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/update-profile" element={<UpdateProfilePage />} />
          <Route path="/history" element={<AlertHistoryPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/admin" element={<AdminPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
