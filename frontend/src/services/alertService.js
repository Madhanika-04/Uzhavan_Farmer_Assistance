import { fetchAPI } from './api';

// Fetch all active alerts
export const getAllAlerts = async () => {
  return await fetchAPI('/api/alerts');
};

// Create a new alert (For Admin, eventually)
export const createAlert = async (alertData) => {
  return await fetchAPI('/api/alerts', {
    method: 'POST',
    body: JSON.stringify(alertData)
  });
};
