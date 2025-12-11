import { tmdbApi } from "../../../shared/api/baseApi";
import type {
  MovieNowPlayingRequest,
  MovieNowPlayingResponse,
  MoviePopularRequest,
  MoviePopularResponse,
} from "../model/types";

export const trailersApi = tmdbApi.injectEndpoints({
  endpoints: (builder) => ({
    getMoviesListPopular: builder.query<
      MoviePopularResponse,
      MoviePopularRequest
    >({
      query: () => `/movie/popular?language=ru-RU&page=1`,
      providesTags: ["movies"],
    }),
    getMoviesListNowPlaying: builder.query<
      MovieNowPlayingResponse,
      MovieNowPlayingRequest
    >({
      query: () => `/movie/now_playing?language=ru-RU&page=1`,
      providesTags: ["movies"],
    }),
    
  }),
});

export const { useGetMoviesListPopularQuery, useGetMoviesListNowPlayingQuery } =
  trailersApi;
