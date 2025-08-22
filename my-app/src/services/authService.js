import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api';

// Створюємо axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor для додавання токену
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const loginUser = async (credentials) => {
  try {
    // Симуляція API запиту (замість реального backend)
    const { login, password } = credentials;
    
    // Валідація
    if (!login || !password) {
      throw new Error('Логін та пароль обов\'язкові');
    }
    
    if (password.length < 6) {
      throw new Error('Пароль має містити мінімум 6 символів');
    }
    
    if (!/[A-Z]/.test(password)) {
      throw new Error('Пароль має містити хоча б одну велику літеру');
    }
    
    if (!/[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]/.test(password)) {
      throw new Error('Пароль має містити хоча б один спеціальний символ');
    }
    
    // Симуляція успішної авторизації
    const token = `token_${Date.now()}`;
    
    return {
      success: true,
      token,
      user: { login }
    };
    
    // Для реального API використовувати:
    // const response = await api.post('/auth/login', credentials);
    // return response.data;
    
  } catch (error) {
    throw new Error(error.message || 'Помилка авторизації');
  }
};

export const logoutUser = async () => {
  try {
    // Симуляція logout
    localStorage.removeItem('authToken');
    localStorage.removeItem('userLogin');
    
    // Для реального API використовувати:
    // await api.post('/auth/logout');
    
    return { success: true };
  } catch {
    throw new Error('Помилка виходу');
  }
};

export default api;
