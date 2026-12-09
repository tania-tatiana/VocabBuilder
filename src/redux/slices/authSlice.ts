import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import {
  signin,
  signup,
  type SignInType,
  type SignUpType,
} from '../../services/api';
import axios from 'axios';

export type AuthState = {
  token: string | null;
  error: string | null;
  user: object | null;
  isLoading: boolean;
  isLoggedIn: boolean;
};

const savedToken = localStorage.getItem('token');

const initialState: AuthState = {
  user: null,
  token: savedToken,
  isLoggedIn: savedToken !== null,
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
    if (axios.isAxiosError(error)) {
      return rejectWithValue(error.response?.data?.message);
    } else {
      return rejectWithValue('Something went wrong');
    }
  }
});

export const login = createAsyncThunk<
  { name: string; email: string; token: string },
  SignInType,
  { rejectValue: string }
>('auth/login', async (data: SignInType, { rejectWithValue }) => {
  try {
    return await signin(data);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      return rejectWithValue(error.response?.data?.message);
    } else {
      return rejectWithValue('Something went wrong');
    }
  }
});

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    logout: (state) => {
      state.user = null;
      state.token = null;
      state.isLoggedIn = false;
      state.error = null;
      localStorage.removeItem('token');
    },
  },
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
        localStorage.setItem('token', state.token);
        state.isLoggedIn = true;
      })
      .addCase(register.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? 'Something went wrong';
      })
      .addCase(login.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.user = { name: action.payload.name, email: action.payload.email };
        state.token = action.payload.token;
        localStorage.setItem('token', state.token);
        state.isLoggedIn = true;
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload ?? 'Something went wrong';
      });
  },
});

export const { clearError, logout } = authSlice.actions;

export default authSlice.reducer;
