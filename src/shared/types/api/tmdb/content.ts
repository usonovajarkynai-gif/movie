// shared/types/api/tmdb/content.ts
export interface MediaBase {
  id: number;
  adult: boolean;
  backdrop_path: string | null;
  genre_ids: number[];
  original_language: string;
  overview: string;
  popularity: number;
  poster_path: string | null;
  vote_average: number;
  vote_count: number;
}

export interface BaseRequest {
  page: number;
  language: string;
}

export interface Movie extends MediaBase {
  media_type: "movie";
  title: string;
  original_title: string;
  release_date: string;
  video: boolean;
}

export interface TVShow extends MediaBase {
  media_type: "tv";
  name: string;
  original_name: string;
  first_air_date: string;
  origin_country?: string[];
}

export interface baseResponse<T> {
  page: number;
  results: T[];
  total_pages: number;
  total_results: number;
}

export interface Person {
  adult: boolean;
  gender: number;
  id: number;
  known_for_department: string;
  name: string;
  original_name: string;
  popularity: number;
  profile_path: string | null;
  known_for: (Movie | TVShow)[];
  media_type?: "person";
}

export interface Collection {
  media_type: "collection";
  adult: boolean;
  backdrop_path: string;
  id: number;
  name: string;
  original_language: string;
  original_name: string;
  overview: string;
  poster_path: string;
}
