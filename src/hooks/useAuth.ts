import { useState, useCallback } from 'react';
import axios from 'axios';

interface AuthState {
  isAuthenticated: boolean;
  user: { id: string; name: string } | null;
}

const useAuth = () => {
  const [authState, setAuthState] = useState<AuthState>({
    isAuthenticated: false,
    user: null,
  });

  const login = useCallback(async (email: string, password: string) => {
    try {
      const response = await axios.post('/api/login', { email, password });
      setAuthState({ isAuthenticated: true, user: response.data.user });
    } catch (error) {
      console.error('Login failed', error);
    }
  }, []);

  const logout = useCallback(() => {
    setAuthState({ isAuthenticated: false, user: null });
  }, []);

  return { ...authState, login, logout };
};

export default useAuth;