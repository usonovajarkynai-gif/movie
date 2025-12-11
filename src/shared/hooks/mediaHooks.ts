import {
  useGetNowPlayingMoviesQuery,
  useGetPopularMoviesQuery,
  useGetTopRatingMoviesQuery,
  useGetUpcomingMoviesQuery,
} from "@/entities/movies";
import {
  useGetAiringTodayTvQuery,
  useGetOnTheAirTvQuery,
  useGetPopularTvQuery,
  useGetTopRatingTvQuery,
} from "@/entities/tv/api/api";

// Фильтры фильмов
export const movieFilterMap = {
  popular: useGetPopularMoviesQuery,
  "now-playing": useGetNowPlayingMoviesQuery,
  "top-rated": useGetTopRatingMoviesQuery,
  upcoming: useGetUpcomingMoviesQuery,
} as const;
export type MovieFilter = keyof typeof movieFilterMap;

export const tvFilterMap = {
  popular: useGetPopularTvQuery,
  "airing-today": useGetAiringTodayTvQuery,
  "on-the-air": useGetOnTheAirTvQuery,
  "top-rated": useGetTopRatingTvQuery,
} as const;
export type TvFilter = keyof typeof tvFilterMap;

// Общие типы
export type MediaCategory = "movie" | "tv";
export type MediaFilter = MovieFilter | TvFilter;
