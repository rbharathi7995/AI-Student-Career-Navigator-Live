import React, { createContext, useState, useEffect, useContext } from 'react';
import API from '../services/api';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchCurrentUser = async () => {
    const token = localStorage.getItem('token');
    if (!token) {
      setLoading(false);
      return;
    }
    try {
      const res = await API.get('/auth/me');
      setUser(res.data.user);
      setProfile(res.data.profile);
    } catch (err) {
      console.error('Error fetching user context:', err);
      localStorage.removeItem('token');
      setUser(null);
      setProfile(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCurrentUser();
  }, []);

  const login = async (email, password) => {
    const res = await API.post('/auth/login', { email, password });
    localStorage.setItem('token', res.data.token);
    setUser({
      _id: res.data._id,
      name: res.data.name,
      email: res.data.email,
      role: res.data.role,
      isOnboarded: res.data.isOnboarded
    });
    await fetchCurrentUser();
    return res.data;
  };

  const register = async (name, email, password, role = 'student') => {
    const res = await API.post('/auth/register', { name, email, password, role });
    localStorage.setItem('token', res.data.token);
    setUser({
      _id: res.data._id,
      name: res.data.name,
      email: res.data.email,
      role: res.data.role,
      isOnboarded: res.data.isOnboarded
    });
    await fetchCurrentUser();
    return res.data;
  };

  const submitOnboarding = async (onboardingData) => {
    const res = await API.post('/profile/onboarding', onboardingData);
    setProfile(res.data.profile);
    if (user) {
      setUser({ ...user, isOnboarded: true });
    }
    return res.data;
  };

  const updateProfile = async (updatedData) => {
    const res = await API.put('/profile', updatedData);
    setProfile(res.data);
    return res.data;
  };

  const logout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setProfile(null);
  };

  return (
    <AuthContext.Provider value={{
      user,
      profile,
      loading,
      login,
      register,
      submitOnboarding,
      updateProfile,
      logout,
      refreshUser: fetchCurrentUser
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
