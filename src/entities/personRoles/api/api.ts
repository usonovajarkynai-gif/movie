
  import { tmdbApi } from "@/shared/api/baseApi";
import type { MovieCreditsRequest, MovieCreditsResponse } from "../model/types";
  
  export const personRolesApi = tmdbApi.injectEndpoints({
    endpoints: (builder) => ({
    getPersonRoles: builder.query<MovieCreditsResponse, MovieCreditsRequest>({
        query: ({ pathParams, queryParams }) =>
          `/movie/${pathParams.movie_id}/credits?language=${queryParams?.language}`,
        providesTags: ["personRoles"],
      }),
    }),
  });
  
  export const {
    useGetPersonRolesQuery,
  } = personRolesApi;
  