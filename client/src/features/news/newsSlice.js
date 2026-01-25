import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  tickers: [], // list of ticker symbols
};

const newsSlice = createSlice({
  name: 'news',
  initialState,
  reducers: {
    addTicker: (state, action) => {
      // simple push, could add uniqueness check later
      state.tickers.push(action.payload);
    },
  },
});

export const { addTicker } = newsSlice.actions;
export default newsSlice.reducer;
