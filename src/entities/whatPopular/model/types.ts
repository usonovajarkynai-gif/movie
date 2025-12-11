import type { baseResponse, TVShow } from "@/shared/types/api/tmdb/content";

export interface TVResponse extends baseResponse<TVShow> {}

export type TVRequest = void;