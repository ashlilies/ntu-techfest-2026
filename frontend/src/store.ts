import { configureStore } from '@reduxjs/toolkit';
import { techfestApi } from './api/jobApi';

export const store = configureStore({
  reducer: {
    [techfestApi.reducerPath]: techfestApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(techfestApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;