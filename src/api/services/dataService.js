import { apiClient } from '../client';

export const fetchCarouselsData = async () => {
  const response = await apiClient.get('/v1/mobile/data');
  return response.data;
};
