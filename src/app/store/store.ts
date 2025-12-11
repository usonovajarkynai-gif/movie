// store.ts
import { configureStore } from "@reduxjs/toolkit";
import { tmdbApi } from "../../shared/api/baseApi";

export const store = configureStore({
  reducer: {
    [tmdbApi.reducerPath]: tmdbApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(tmdbApi.middleware),
});
