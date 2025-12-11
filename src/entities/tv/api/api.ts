import { tmdbApi } from "@/shared/api/baseApi";
import type {
  TvAiringTodayRequest,
  TvAiringTodayResponse,
  TvOnTheAirRequest,
  TvOnTheAirResponse,
  TvPopularRequest,
  TvPopularResponse,
  TvTopRatedRequest,
  TvTopRatedResponse,
} from "../model/types";

export const moviesApi = tmdbApi.injectEndpoints({
  endpoints: (builder) => ({
    getPopularTv: builder.query<TvPopularResponse, TvPopularRequest>({
      query: ({ page, language }) =>
        `/tv/popular?language=${language}&page=${page}`,
      providesTags: ["movies"],
    }),
    getAiringTodayTv: builder.query<
      TvAiringTodayResponse,
      TvAiringTodayRequest
    >({
      query: ({ page, language }) =>
        `/tv/airing_today?language=${language}&page=${page}`,
      providesTags: ["movies"],
    }),
    getTopRatingTv: builder.query<TvTopRatedResponse, TvTopRatedRequest>({
      query: ({page}) => `/tv/top_rated?language=ru-RU&page=${page}`,
      providesTags: ["movies"],
    }),
    getOnTheAirTv: builder.query<TvOnTheAirResponse, TvOnTheAirRequest>({
      query: ({page}) => `/tv/on_the_air?language=ru-RU&page=${page}`,
      providesTags: ["movies"],
    }),
  }),
});

export const {
  useGetAiringTodayTvQuery,
  useGetOnTheAirTvQuery,
  useGetPopularTvQuery,
  useGetTopRatingTvQuery,
} = moviesApi;
