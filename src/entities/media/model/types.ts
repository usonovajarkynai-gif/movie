// Media Videos API Types

// Path Parameters
export interface MediaVideosPathParams {
  movie_id: number; // int32, required
}

// Query Parameters
export interface MediaVideosQueryParams {
  language?: string; // Defaults to 'en-US'
}

// Video Result Item
export interface MediaVideoItem {
  iso_639_1: string;
  iso_3166_1: string;
  name: string;
  key: string;
  site: string;
  size: number; // int, Defaults to 0
  type: string;
  official: boolean; // Defaults to true
  published_at: string;
  id: string;
}

// Response Body
export interface MediaVideosResponse {
  id: number; // Defaults to 0
  results: MediaVideoItem[];
}

// Request Wrapper
export interface MediaVideosRequest {
  pathParams: MediaVideosPathParams;
  queryParams?: MediaVideosQueryParams;
}
