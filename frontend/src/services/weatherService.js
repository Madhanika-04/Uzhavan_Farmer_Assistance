import { fetchAPI } from './api';

export const getSampleWeather = async () => {
  return await fetchAPI('/api/weather/sample');
};
