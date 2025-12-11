import { tmdbApi } from "@/shared/api/baseApi";
import type { MovieRequest, MovieResponse } from "../model/types";

export const api = tmdbApi.injectEndpoints({
  endpoints: (builder) => ({
    getMovieDetail: builder.query<MovieResponse, MovieRequest>({
      query: ({ movie_id, ...params }) => ({
        url: `movie/${movie_id}`,
        params, // теперь language, append_to_response и include_image_language попадут
      }),
      providesTags: ["movieDetail"],
    }),
  }),
});

export const { useGetMovieDetailQuery } = api;
