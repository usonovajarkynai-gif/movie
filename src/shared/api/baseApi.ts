import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { CONFIG } from "@/shared/model/config";

const baseQuery = fetchBaseQuery({
  baseUrl: CONFIG.API_URL,
  prepareHeaders: (headers) => {
    headers.set("Content-Type", "application/json");
    headers.set("Authorization", CONFIG.BEARER_TOKEN);
    return headers;
  },
});

export const tmdbApi = createApi({
  reducerPath: "tmdbApi",
  baseQuery,
  refetchOnFocus: false,
  tagTypes: ["trends", "movies", "tv", "search", "movieDetail", "personRoles"], // ✅
  endpoints: () => ({}),
});
