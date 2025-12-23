'use client';

import { useState, useEffect } from 'react';
import { User } from '@/types';
import { authStorage } from '@/lib/auth';
import { api } from '@/lib/api';

export function useAuth() {
  const [user, setUser] = useState<User | null>(() => authStorage.getUser());
  const [isLoading, setIsLoading] = useState(false);

  const login = async (email: string, password: string) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const response: any = await api.auth.login(email, password);
    const { user, token } = response.data;
    
    authStorage.setToken(token);
    authStorage.setUser(user);
    setUser(user);
    
    return response;
  };

  const register = async (email: string, password: string, full_name: string) => {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const response: any = await api.auth.register(email, password, full_name);
    const { user, token } = response.data;
    
    authStorage.setToken(token);
    authStorage.setUser(user);
    setUser(user);
    
    return response;
  };

  const logout = () => {
    authStorage.clear();
    setUser(null);
  };

  return {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    register,
    logout,
  };
}
