// src/lib/store.ts
import { configureStore } from '@reduxjs/toolkit';
import favoritesReducer from '@/state/favoriteSlice';
import { moviesApi } from '@/services/moviesApi';

export const store = configureStore({
  reducer: {
    favorites: favoritesReducer,
    [moviesApi.reducerPath]: moviesApi.reducer,
  },
  middleware: (gDM) => gDM().concat(moviesApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;