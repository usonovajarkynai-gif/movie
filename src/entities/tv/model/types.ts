import type { baseResponse } from '@/shared/types/api';
import type { BaseRequest, TVShow } from "@/shared/types/api/tmdb/content";

export interface TvPopularRequest extends  BaseRequest {}
export interface TvPopularResponse extends baseResponse<TVShow> {}

export interface TvAiringTodayRequest extends BaseRequest {}
export interface TvAiringTodayResponse extends baseResponse<TVShow> {}

export interface TvTopRatedRequest extends BaseRequest {}
export interface TvTopRatedResponse extends baseResponse<TVShow> {}

export interface TvOnTheAirRequest extends BaseRequest {}
export interface TvOnTheAirResponse extends baseResponse<TVShow> {}