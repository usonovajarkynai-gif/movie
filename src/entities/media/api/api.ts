import { tmdbApi } from "@/shared/api/baseApi";
import type {
  MediaVideosQueryParams,
  MediaVideosRequest,
  MediaVideosResponse,
} from "../model/types";

export const mediaVideosApi = tmdbApi.injectEndpoints({
  endpoints: (builder) => ({
    getMediaVideos: builder.query<MediaVideosResponse, MediaVideosRequest>({
      query: ({ pathParams, queryParams }) => ({
        url: `movie/${pathParams.movie_id}/videos`,
        params: queryParams as MediaVideosQueryParams,
      }),
      providesTags: ["movieDetail"],
    }),
  }),
});

export const { useGetMediaVideosQuery } = mediaVideosApi;
