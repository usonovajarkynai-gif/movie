import { tmdbApi } from "../../../shared/api/baseApi";
import type { TrendRequest, TrendsResponse } from "../model/types";

export const trendsApi = tmdbApi.injectEndpoints({
  endpoints: (builder) => ({
    getTrends: builder.query<TrendsResponse, TrendRequest>({
      query: ({ timeWindow }) => ({
        url: `/trending/all/${timeWindow}?language=en-US`,
        method: "GET",
      }),
      providesTags: ["trends"],
    }),
  }),
});

export const { useGetTrendsQuery } = trendsApi;
