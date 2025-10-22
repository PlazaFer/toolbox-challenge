import { apiClient } from '../client';
import { API_SUB } from '../../utils/constants';

export const login = async () => {
  const response = await apiClient.post('/v1/mobile/auth', {
    sub: API_SUB,
  });
  return response.data;
};

