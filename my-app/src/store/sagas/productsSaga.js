import { takeLatest, call, put } from 'redux-saga/effects';
import { setLoading, setError, setProducts, addProduct, updateProduct, deleteProduct } from '../slices/productsSlice';
import { fetchProducts, createProduct, updateProduct as updateProductService, deleteProduct as deleteProductService } from '../../services/productsService';

function* handleFetchProducts() {
  try {
    yield put(setLoading(true));
    const products = yield call(fetchProducts);
    yield put(setProducts(products));
    yield put(setLoading(false));
  } catch (error) {
    yield put(setError(error.message));
    yield put(setLoading(false));
  }
}

function* handleCreateProduct(action) {
  try {
    yield put(setLoading(true));
    yield call(createProduct, action.payload);
    yield put(setLoading(false));
  } catch (error) {
    yield put(setError(error.message));
    yield put(setLoading(false));
  }
}

function* handleUpdateProduct(action) {
  try {
    yield put(setLoading(true));
    yield call(updateProductService, action.payload);
    yield put(setLoading(false));
  } catch (error) {
    yield put(setError(error.message));
    yield put(setLoading(false));
  }
}

function* handleDeleteProduct(action) {
  try {
    yield put(setLoading(true));
    yield call(deleteProductService, action.payload);
    yield put(setLoading(false));
  } catch (error) {
    yield put(setError(error.message));
    yield put(setLoading(false));
  }
}

export default function* productsSaga() {
  yield takeLatest('products/fetchProducts', handleFetchProducts);
  yield takeLatest(addProduct.type, handleCreateProduct);
  yield takeLatest(updateProduct.type, handleUpdateProduct);
  yield takeLatest(deleteProduct.type, handleDeleteProduct);
}
