import { configureStore } from '@reduxjs/toolkit';
import exampleReducer from '../features/example/exampleSlice';
import newsReducer from '../features/news/newsSlice';

export const store = configureStore({
  reducer: {
    example: exampleReducer,
    news: newsReducer
  },
});
