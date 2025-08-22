import { all } from 'redux-saga/effects';
import authSaga from './authSaga';
import productsSaga from './productsSaga';

export default function* rootSaga() {
  yield all([
    authSaga(),
    productsSaga(),
  ]);
}
