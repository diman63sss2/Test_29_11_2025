import { configureStore } from '@reduxjs/toolkit';
import offersReducer from './slices/offersSlice';
import uiReducer from './slices/uiSlice';

export const store = configureStore({
  reducer: {
    offers: offersReducer,
    ui: uiReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

