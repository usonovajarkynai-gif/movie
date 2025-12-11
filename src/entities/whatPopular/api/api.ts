import { tmdbApi } from "../../../shared/api/baseApi";
import type { TVRequest, TVResponse } from "../model/types";

export const api = tmdbApi.injectEndpoints({
  endpoints: (builder) => ({
    getTv: builder.query<TVResponse, TVRequest>({
      query: () => ({
        url: `/tv/popular?language=ru-RU`,
        method: "GET",
      }),
      providesTags: ["tv"],
    }),
  }),
});

export const { useGetTvQuery } = api;
