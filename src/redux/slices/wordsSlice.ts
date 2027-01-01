import { createSlice } from '@reduxjs/toolkit';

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
