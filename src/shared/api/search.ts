import { tmdbApi } from "./baseApi";
import type {
  SearchMoviesParams,
  SearchMoviesResponse,
  SearchPeopleParams,
  SearchPeopleResponse,
  SearchTvParams,
  SearchTvResponse,
  SearchCollectionsParams,
  SearchCollectionsResponse,
} from "@/shared/types/api/search/content";

export const searchApi = tmdbApi.injectEndpoints({
  endpoints: (build) => ({
    searchMovies: build.query<SearchMoviesResponse, SearchMoviesParams>({
      query: ({
        query,
        include_adult = false,
        language = "ru-RU",
        page = 1,
        region = "RU",
        primary_release_year = "",
      }) => ({
        url: `/search/movie?query=${query}&include_adult=${include_adult}&language=${language}&page=${page}&region=${region}&primary_release_year=${primary_release_year}`,
      }),
      providesTags: ["search"],
    }),
    searchTv: build.query<SearchTvResponse, SearchTvParams>({
      query: ({
        query,
        include_adult = false,
        language = "ru-RU",
        page = 1,
        region = "RU",
      }) => ({
        url: `/search/tv?query=${query}&include_adult=${include_adult}&language=${language}&page=${page}&region=${region}`,
      }),
      providesTags: ["search"],
    }),
    searchPeople: build.query<SearchPeopleResponse, SearchPeopleParams>({
      query: ({
        query,
        include_adult = false,
        language = "ru-RU",
        page = 1,
      }) => ({
        url: `/search/person?query=${query}&include_adult=${include_adult}&language=${language}&page=${page}`,
      }),
      providesTags: ["search"],
    }),
    searchCollections: build.query<
      SearchCollectionsResponse,
      SearchCollectionsParams
    >({
      query: ({
        query,
        include_adult = false,
        language = "ru-RU",
        page = 1,
      }) => ({
        url: `/search/collection?query=${query}&include_adult=${include_adult}&language=${language}&page=${page}`,
      }),
      providesTags: ["search"],
    }),
  }),
});

export const {
  useSearchMoviesQuery,
  useSearchTvQuery,
  useSearchPeopleQuery,
  useSearchCollectionsQuery,
} = searchApi;
