import { useState } from 'react';
import { useCitizen } from '../contexts/CitizenContext';

export const useCitizenAuth = () => {
  const { login, logout, isAuthenticated, loading, citizen } = useCitizen();
  const [authError, setAuthError] = useState<string>('');

  const isValidIdentifier = (identifier: string) => {
    const trimmed = identifier.trim();
    return /^\d{12}$/.test(trimmed) || /^CIT\d{3,}$/i.test(trimmed);
  };

  const handleLogin = async (identifier: string, password: string) => {
    setAuthError('');

    // Basic validation
    if (!identifier || !password) {
      setAuthError('Please enter your Citizen ID or Aadhaar number and password');
      return false;
    }

    if (!isValidIdentifier(identifier)) {
      setAuthError('Enter a valid Citizen ID (e.g. CIT001) or 12-digit Aadhaar number');
      return false;
    }

    if (password.length < 6) {
      setAuthError('Password must be at least 6 characters long');
      return false;
    }

    try {
      const success = await login(identifier, password);
      if (!success) {
        setAuthError('Invalid Citizen ID/Aadhaar or password');
      }
      return success;
    } catch (error) {
      setAuthError('Login failed. Please try again.');
      return false;
    }
  };

  const handleLogout = () => {
    logout();
    setAuthError('');
  };

  return {
    login: handleLogin,
    logout: handleLogout,
    isAuthenticated,
    loading,
    citizen,
    authError,
    clearError: () => setAuthError('')
  };
};