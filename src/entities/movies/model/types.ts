import type { baseResponse } from '@/shared/types/api';
import type { BaseRequest, Movie, TVShow } from "@/shared/types/api/tmdb/content";

export interface MoviePopularRequest extends  BaseRequest {}
export interface MoviePopularResponse extends baseResponse<Movie | TVShow> {}

export interface MovieNowPlayingRequest extends BaseRequest {}
export interface MovieNowPlayingResponse extends baseResponse<Movie> {}

export interface MovieTopRatedRequest extends BaseRequest {}
export interface MovieTopRatedResponse extends baseResponse<Movie> {}

export interface MovieUpcomingRequest extends BaseRequest {}
export interface MovieUpcomingResponse extends baseResponse<Movie> {}