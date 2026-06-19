import { getToken, removeToken } from '../utils/auth';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://dummyjson.com/auth';

export const fetchWithAuth = async (endpoint, options = {}) => {
  const token = getToken();
  
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const url = endpoint.startsWith('http') ? endpoint : `${API_BASE_URL}${endpoint}`;
  const response = await fetch(url, {
    ...options,
    headers,
  });

  if (response.status === 401) {
    removeToken();
    window.location.href = '/login';
    throw new Error('Unauthorized');
  }

  return response;
};

export const loginAPI = async (email, password) => {
  const endpoint = import.meta.env.VITE_AUTH_LOGIN_ENDPOINT || '/login';
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: email, password, expiresInMins: 60 }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || errorData.error || 'Login failed. Please check your credentials.');
  }

  return response.json();
};

export const getCurrentUser = async () => {
  const response = await fetchWithAuth('/me');
  if (!response.ok) {
    throw new Error('Failed to fetch user data');
  }
  return response.json();
};

export const simulateUnauthorized = async () => {
  // Use a fake token to intentionally trigger a 401 Unauthorized response
  const originalToken = getToken();
  try {
    localStorage.setItem('auth_token', 'invalid_fake_token_123');
    await fetchWithAuth('/me');
  } finally {
    // We shouldn't reach here because fetchWithAuth redirects, 
    // but just in case we clean up
    if (originalToken) localStorage.setItem('auth_token', originalToken);
  }
};
