import { useEffect, useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useMutation } from '@tanstack/react-query';
import { login as apiLogin } from '../api/services/authService';
import { loadStoredToken, saveAuthToken, logout as logoutAction } from '../store';
import { setLogoutCallback } from '../api/client';

export const useAuth = () => {
  const dispatch = useDispatch();
  const { token, isInitialized } = useSelector((state) => state.auth);

  useEffect(() => {
    dispatch(loadStoredToken());
  }, [dispatch]);

  const loginMutation = useMutation({
    mutationFn: apiLogin,
    onSuccess: (data) => {
      dispatch(saveAuthToken(data.token));
    },
  });

  const handleLogout = useCallback(() => {
    dispatch(logoutAction());
  }, [dispatch]);

  useEffect(() => {
    setLogoutCallback(handleLogout);
  }, [handleLogout]);

  return {
    token,
    isAuthenticated: !!token,
    isInitialized,
    isLoading: loginMutation.isPending,
    error: loginMutation.error?.message,
    login: loginMutation.mutate,
    logout: handleLogout,
  };
};
