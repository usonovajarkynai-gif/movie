import type {
  MovieNowPlayingRequest,
  MovieNowPlayingResponse,
  MoviePopularRequest,
  MoviePopularResponse,
  MovieTopRatedRequest,
  MovieTopRatedResponse,
  MovieUpcomingResponse,
} from "@/entities/movies/model/types";
import { tmdbApi } from "@/shared/api/baseApi";

export const moviesApi = tmdbApi.injectEndpoints({
  endpoints: (builder) => ({
    getPopularMovies: builder.query<MoviePopularResponse, MoviePopularRequest>({
      query: ({ page, language }) =>
        `/movie/popular?language=${language}&page=${page}`,
      providesTags: ["movies"],
    }),
    getNowPlayingMovies: builder.query<
      MovieNowPlayingResponse,
      MovieNowPlayingRequest
    >({
      query: ({ page, language }) =>
        `/movie/now_playing?language=${language}&page=${page}`,
      providesTags: ["movies"],
    }),
    getTopRatingMovies: builder.query<
      MovieTopRatedResponse,
      MovieTopRatedRequest
    >({
      query: () => "/movie/top_rated?language=ru-RU&page=1",
      providesTags: ["movies"],
    }),
    getUpcomingMovies: builder.query<
      MovieUpcomingResponse,
      MovieUpcomingResponse
    >({
      query: () => "/movie/upcoming?language=ru-RU&page=1",
      providesTags: ["movies"],
    }),
  }),
});

export const {
  useGetPopularMoviesQuery,
  useGetNowPlayingMoviesQuery,
  useGetTopRatingMoviesQuery,
  useGetUpcomingMoviesQuery
} = moviesApi;
