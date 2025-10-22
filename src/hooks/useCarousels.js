import { useQuery } from '@tanstack/react-query';
import { fetchCarouselsData } from '../api/services/dataService';

export const useCarousels = (enabled = true) => {
  const query = useQuery({
    queryKey: ['carousels'],
    queryFn: fetchCarouselsData,
    enabled,
    staleTime: 5 * 60 * 1000,
    retry: 2,
  });

  return {
    data: query.data || [],
    isLoading: query.isLoading,
    error: query.error?.message || null,
    refetch: query.refetch,
  };
};

