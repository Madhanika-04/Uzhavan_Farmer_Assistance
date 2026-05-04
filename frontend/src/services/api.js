// Basic fetch wrapper for API calls
// Vite proxy routes /api to http://localhost:5000 automatically

export const fetchAPI = async (endpoint, options = {}) => {
  const url = `${endpoint}`; // Let it go to the origin (localhost:5173/api/...) and be proxied

  const defaultHeaders = {
    'Content-Type': 'application/json',
  };

  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        ...defaultHeaders,
        ...options.headers,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'API request failed');
    }

    return data;
  } catch (error) {
    console.error(`API Error on ${endpoint}:`, error.message);
    throw error;
  }
};
