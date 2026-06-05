import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AuthUser {
  id: number;
  email: string;
  name: string;
  role: string;
  profileId?: number;
  profileCompleted?: boolean;
}

interface AuthState {
  token: string | null;
  user: AuthUser | null;
}

const token = localStorage.getItem('tp_token');
const userStr = localStorage.getItem('tp_user');

const initialState: AuthState = {
  token,
  user: userStr ? JSON.parse(userStr) : null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    setCredentials(state, action: PayloadAction<{ token: string; user: AuthUser }>) {
      state.token = action.payload.token;
      state.user = action.payload.user;
      localStorage.setItem('tp_token', action.payload.token);
      localStorage.setItem('tp_user', JSON.stringify(action.payload.user));
    },
    logout(state) {
      state.token = null;
      state.user = null;
      localStorage.removeItem('tp_token');
      localStorage.removeItem('tp_user');
    },
  },
});

export const { setCredentials, logout } = authSlice.actions;
export default authSlice.reducer;
