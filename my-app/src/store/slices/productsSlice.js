import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  products: JSON.parse(localStorage.getItem('products') || '[]'),
  loading: false,
  error: null,
  sortBy: 'id',
  sortOrder: 'asc',
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setProducts: (state, action) => {
      state.products = action.payload;
      localStorage.setItem('products', JSON.stringify(action.payload));
    },
    addProduct: (state, action) => {
      const newProduct = {
        id: state.products.length,
        ...action.payload,
        quantity: parseInt(action.payload.quantity),
        price: parseFloat(action.payload.price),
      };
      state.products.push(newProduct);
      localStorage.setItem('products', JSON.stringify(state.products));
    },
    updateProduct: (state, action) => {
      const { id, ...updates } = action.payload;
      const index = state.products.findIndex(product => product.id === id);
      if (index !== -1) {
        state.products[index] = { ...state.products[index], ...updates };
        localStorage.setItem('products', JSON.stringify(state.products));
      }
    },
    deleteProduct: (state, action) => {
      state.products = state.products.filter(product => product.id !== action.payload);
      localStorage.setItem('products', JSON.stringify(state.products));
    },
    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
    setSortOrder: (state, action) => {
      state.sortOrder = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
    setError: (state, action) => {
      state.error = action.payload;
    },
  },
});

export const { 
  setProducts, 
  addProduct, 
  updateProduct, 
  deleteProduct, 
  setSortBy, 
  setSortOrder,
  setLoading,
  setError
} = productsSlice.actions;

// Selector для відсортованих продуктів
export const selectSortedProducts = (state) => {
  const { products, sortBy, sortOrder } = state.products;
  const sortedProducts = [...products].sort((a, b) => {
    let aValue = a[sortBy];
    let bValue = b[sortBy];
    
    // Для числових значень
    if (typeof aValue === 'number' && typeof bValue === 'number') {
      return sortOrder === 'asc' ? aValue - bValue : bValue - aValue;
    }
    
    // Для строкових значень
    aValue = String(aValue).toLowerCase();
    bValue = String(bValue).toLowerCase();
    return sortOrder === 'asc' 
      ? aValue.localeCompare(bValue) 
      : bValue.localeCompare(aValue);
  });
  
  return sortedProducts;
};

export default productsSlice.reducer;
