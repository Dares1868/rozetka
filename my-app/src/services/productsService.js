import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const fetchProducts = async () => {
  try {
    // Симуляція API запиту
    const savedProducts = localStorage.getItem('products');
    return savedProducts ? JSON.parse(savedProducts) : [];
    
    // Для реального API використовувати:
    // const response = await api.get('/products');
    // return response.data;
  } catch {
    throw new Error('Помилка завантаження продуктів');
  }
};

export const createProduct = async (productData) => {
  try {
    // Симуляція API запиту
    const savedProducts = JSON.parse(localStorage.getItem('products') || '[]');
    const newProduct = {
      id: savedProducts.length,
      ...productData,
      quantity: parseInt(productData.quantity),
      price: parseFloat(productData.price),
    };
    
    savedProducts.push(newProduct);
    localStorage.setItem('products', JSON.stringify(savedProducts));
    
    return newProduct;
    
    // Для реального API використовувати:
    // const response = await api.post('/products', productData);
    // return response.data;
  } catch {
    throw new Error('Помилка створення продукту');
  }
};

export const updateProduct = async (productData) => {
  try {
    // Симуляція API запиту
    const savedProducts = JSON.parse(localStorage.getItem('products') || '[]');
    const index = savedProducts.findIndex(product => product.id === productData.id);
    
    if (index !== -1) {
      savedProducts[index] = { ...savedProducts[index], ...productData };
      localStorage.setItem('products', JSON.stringify(savedProducts));
      return savedProducts[index];
    }
    
    throw new Error('Продукт не знайдено');
    
    // Для реального API використовувати:
    // const response = await api.put(`/products/${productData.id}`, productData);
    // return response.data;
  } catch {
    throw new Error('Помилка оновлення продукту');
  }
};

export const deleteProduct = async (productId) => {
  try {
    // Симуляція API запиту
    const savedProducts = JSON.parse(localStorage.getItem('products') || '[]');
    const filteredProducts = savedProducts.filter(product => product.id !== productId);
    localStorage.setItem('products', JSON.stringify(filteredProducts));
    
    return { success: true };
    
    // Для реального API використовувати:
    // await api.delete(`/products/${productId}`);
    // return { success: true };
  } catch {
    throw new Error('Помилка видалення продукту');
  }
};

export default api;
