import type { baseResponse, Movie } from "@/shared/types/api";

export interface MoviePopularResponse extends baseResponse<Movie> {}

export type MoviePopularRequest = void;

export interface MovieNowPlayingResponse extends baseResponse<Movie> {
  dates: {
    maximum: string;
    minimum: string;
  };
}

export type MovieNowPlayingRequest = void;
