import { createSlice } from '@reduxjs/toolkit';

const LEGACY_AUTH_STORAGE_KEY = 'app-demo-authenticated';

const setLegacyStorage = (isLoggedIn) => {
  if (globalThis.localStorage === undefined) {
    return;
  }

  if (isLoggedIn) {
    globalThis.localStorage.setItem(LEGACY_AUTH_STORAGE_KEY, 'true');
    return;
  }

  globalThis.localStorage.removeItem(LEGACY_AUTH_STORAGE_KEY);
};

const getInitialLoggedInState = () => {
  if (globalThis.localStorage === undefined) {
    return false;
  }

  return globalThis.localStorage.getItem(LEGACY_AUTH_STORAGE_KEY) === 'true';
};

const authSlice = createSlice({
  name: 'auth',
  initialState: {
    isLoggedIn: getInitialLoggedInState(),
  },
  reducers: {
    loginSuccessAction: (state) => {
      state.isLoggedIn = true;
      setLegacyStorage(true);
    },
    logoutAction: (state) => {
      state.isLoggedIn = false;
      setLegacyStorage(false);
    },
    setLoggedInAction: (state, action) => {
      state.isLoggedIn = action.payload;
      setLegacyStorage(action.payload);
    },
  },
});

export const { loginSuccessAction, logoutAction, setLoggedInAction } = authSlice.actions;

export default authSlice.reducer;