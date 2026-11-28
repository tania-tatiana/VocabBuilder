import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { signup, type SignUpType } from '../../services/api';

const initialState = {
  user: null,
  token: null,
  isLoggedIn: false,
  isLoading: false,
  error: null,
};

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {},
});

export const register = createAsyncThunk(
  'auth/register',
  async (data: SignUpType) => {
    const response = await signup(data);
    return response;
  }
);

export default authSlice.reducer;
