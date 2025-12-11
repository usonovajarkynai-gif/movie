export {
  moviesApi,
  useGetNowPlayingMoviesQuery,
  useGetTopRatingMoviesQuery,
  useGetUpcomingMoviesQuery,
  useGetPopularMoviesQuery,
} from "./api/api";
export type {
  MovieNowPlayingRequest,
  MovieNowPlayingResponse,
  MoviePopularRequest,
  MoviePopularResponse,
} from "./model/types";
export { default } from "./ui/Movielist";
