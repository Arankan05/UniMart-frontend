import { createSlice } from '@reduxjs/toolkit';

interface AuthState {
  user: null | unknown;
  token: string | null;
  isAuthenticated: boolean;
}

const initialState: AuthState = {
  user: null,
  token: null,
  isAuthenticated: false,
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
});

export const authReducer = authSlice.reducer;
export default authSlice.reducer;
