import type { baseResponse, Movie, TVShow } from "@/shared/types/api/tmdb/content";

export interface TrendsResponse extends baseResponse<Movie | TVShow> {}

export type TrendRequest = {
  timeWindow: "day" | "week";
};