import type { baseResponse, Movie, TVShow, Person, Collection } from "../tmdb/content";


export interface SearchRequest {
  query: string;
  include_adult?: boolean;
  language?: string;
  page?: number;
}

export interface SearchMoviesResponse extends baseResponse<Movie> {}
export interface SearchTvResponse extends baseResponse<TVShow> {}
export interface SearchCollectionsResponse extends baseResponse<Collection> {}
export interface SearchPeopleResponse extends baseResponse<Person> {}

export type SearchMoviesParams = SearchRequest & { region?: string, primary_release_year?: string };
export type SearchTvParams = SearchRequest & { region?: string };
export type SearchPeopleParams = SearchRequest;
export type SearchCollectionsParams = SearchRequest & { region?: string };

