import { createAsyncThunk, createSlice, isRejected } from '@reduxjs/toolkit';
import type { StatisticsResponse } from '../../services/api';

type WordsState = {
  totalCount: number;
  isLoading: boolean;
  error: string | null;
};

const initialState: WordsState = {
  totalCount: 0,
  isLoading: false,
  error: null,
};

export const wordsSlice = createSlice({
  name: 'words',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchStatistics.pending, (state) => {})
      .addCase(fetchStatistics.fulfilled, (state, action) => {})
      .addCase(fetchStatistics.rejected, (state, action) => {});
  },
});

export const fetchStatistics = createAsyncThunk<
  StatisticsResponse,
  void,
  { rejectValue: string }
>('words/fetchStatistics', async (__, { rejectWithValue }) => {
  try {
  } catch (error) {}
});

export default wordsSlice.reducer;
