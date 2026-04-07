import React, { createContext, useState, useContext, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [dbStatus, setDbStatus] = useState('checking'); // 'connected', 'disconnected', 'checking'

  const checkHealth = async () => {
    try {
      const res = await api.get('/api/health');
      setDbStatus(res.data.db);
    } catch (err) {
      setDbStatus('disconnected');
    }
  };

  useEffect(() => {
    checkHealth();
    const interval = setInterval(checkHealth, 30000); // Check every 30s
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const checkUser = async () => {
      const token = localStorage.getItem('token');
      if (token) {
        try {
          // Token is automatically handled by api interceptor
          const response = await api.get('/api/auth/me');
          setUser(response.data);
        } catch (err) {
          localStorage.removeItem('token');
        }
      }
      setLoading(false);
    };
    checkUser();
  }, []);

  const signup = async (email, password) => {
    setError(null);
    try {
      const response = await api.post('/api/auth/signup', { email, password });
      const { token, user } = response.data;
      localStorage.setItem('token', token);
      setUser(user);
      return true;
    } catch (err) {
      setError(err.response?.data?.error || 'Signup failed');
      return false;
    }
  };

  const login = async (email, password) => {
    setError(null);
    try {
      const response = await api.post('/api/auth/login', { email, password });
      const { token, user } = response.data;
      localStorage.setItem('token', token);
      setUser(user);
      return true;
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed');
      return false;
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
  };

  const loginGuest = () => {
    setUser({ id: 'guest', email: 'guest@demo.com', preferences: ['technology'] });
  };

  const updatePreferences = async (preferences) => {
    try {
      const response = await api.put('/api/auth/preferences', { preferences });
      setUser(response.data);
      return true;
    } catch (err) {
      return false;
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, error, dbStatus, checkHealth, signup, login, logout, loginGuest, updatePreferences }}>
      {children}
    </AuthContext.Provider>
  );
};
