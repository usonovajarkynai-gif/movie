// shared/types/api/tmdb/common.ts
export interface PaginationParams {
  page?: number;
  language?: string; // 'en-US' | 'ru-RU' ...
  region?: string; // Для релизов в странах
}

export interface PaginationResponse {
  page: number;
  total_pages: number;
  total_results: number;
}
