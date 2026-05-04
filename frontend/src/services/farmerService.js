import { fetchAPI } from './api';

// Register a new farmer
export const registerFarmer = async (farmerData) => {
  return await fetchAPI('/api/farmers/register', {
    method: 'POST',
    body: JSON.stringify(farmerData)
  });
};

// Get farmer profile by ID
export const getFarmerProfile = async (id) => {
  return await fetchAPI(`/api/farmers/${id}`);
};

// Update farmer profile
export const updateFarmerProfile = async (id, farmerData) => {
  return await fetchAPI(`/api/farmers/${id}`, {
    method: 'PUT',
    body: JSON.stringify(farmerData)
  });
};
