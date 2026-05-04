import { fetchAPI } from './api';

export const getSampleAdvisory = async () => {
  return await fetchAPI('/api/advisory/sample');
};
