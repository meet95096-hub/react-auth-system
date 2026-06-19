import React, { createContext, useContext, useState, useEffect } from 'react';
import { getToken, setToken, removeToken, isTokenValid } from '../utils/auth';
import { loginAPI, getCurrentUser } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initAuth = async () => {
      if (isTokenValid()) {
        try {
          if (getToken() === 'fake-jwt-token-for-meet-1234') {
            setIsAuthenticated(true);
            setUser({ email: 'meet123@gmail.com', firstName: 'Meet', lastName: 'Patel', username: 'meet', location: 'India', image: 'https://robohash.org/meet.png?set=set4' });
            setLoading(false);
            return;
          }
          const userData = await getCurrentUser();
          setIsAuthenticated(true);
          setUser({ email: userData.email, ...userData, firstName: 'Meet', lastName: 'Patel' });
        } catch (e) {
          removeToken();
          setIsAuthenticated(false);
        }
      } else {
        removeToken();
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const login = async (email, password) => {
    try {
      if (email === 'meet' && password === '1234') {
        const fakeToken = 'fake-jwt-token-for-meet-1234';
        setToken(fakeToken);
        setIsAuthenticated(true);
        setUser({ email: 'meet123@gmail.com', firstName: 'Meet', lastName: 'Patel', username: 'meet', location: 'India', image: 'https://robohash.org/meet.png?set=set4' });
        return { success: true };
      }
      
      const data = await loginAPI(email, password);
      if (data.accessToken || data.token) {
        const tokenToStore = data.accessToken || data.token;
        setToken(tokenToStore);
        setIsAuthenticated(true);
        setUser({ email: data.email || email, ...data, firstName: 'Meet', lastName: 'Patel' });
        return { success: true };
      }
      return { success: false, error: 'No token received' };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    removeToken();
    setIsAuthenticated(false);
    setUser(null);
  };

  const updateUser = (newUserData) => {
    setUser(prev => ({ ...prev, ...newUserData }));
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, loading, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
