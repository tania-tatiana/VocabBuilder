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
  extraReducers: (builder) => {},
});

export const fetchStatistics = createAsyncThunk<
  StatisticsResponse,
  void,
  { rejectValue: string }
>('words/fetchStatistics', async (__, { rejectWithValue }) => {
  try {
  } catch (error) {}
});
