import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { signup, type SignUpType } from '../../services/api';
import axios from 'axios';

export type AuthState = {
  token: string | null;
  error: string | null;
  user: object | null;
  isLoading: boolean;
  isLoggedIn: boolean;
};

const initialState: AuthState = {
  user: null,
  token: null,
  isLoggedIn: false,
  isLoading: false,
  error: null,
};

export const register = createAsyncThunk<
  { name: string; email: string; token: string },
  SignUpType,
  { rejectValue: string }
>('auth/register', async (data: SignUpType, { rejectWithValue }) => {
  try {
    return await signup(data);
  } catch (error) {
    if (!axios.isAxiosError(error)) {
      return rejectWithValue(error.response?.data?.message);
    }
  }
});

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(register.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = { name: action.payload.name, email: action.payload.email };
        state.token = action.payload.token;
        state.isLoggedIn = true;
      })
      .addCase(register.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? 'Something went wrong';
      });
  },
});

export default authSlice.reducer;
