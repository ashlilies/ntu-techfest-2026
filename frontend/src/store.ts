import { configureStore } from '@reduxjs/toolkit';
import { techfestApi } from './api/jobApi';
import authReducer from './store/authSlice';

export const store = configureStore({
  reducer: {
    [techfestApi.reducerPath]: techfestApi.reducer,
    auth: authReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(techfestApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;