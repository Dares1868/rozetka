import { takeLatest, call, put } from 'redux-saga/effects';
import { loginStart, loginSuccess, loginFailure } from '../slices/authSlice';
import { loginUser } from '../../services/authService';

function* handleLogin(action) {
  try {
   
    const response = yield call(loginUser, action.payload);
    
    if (response.success) {
      yield put(loginSuccess({
        token: response.token,
        login: action.payload.login
      }));
    } else {
      yield put(loginFailure(response.error));
    }
  } catch (error) {
    yield put(loginFailure(error.message));
  }
}

export default function* authSaga() {
  yield takeLatest(loginStart.type, handleLogin);
}
