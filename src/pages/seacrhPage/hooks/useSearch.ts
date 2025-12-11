import type { SearchType } from "@/entities/search/model/types";
import {
  useSearchCollectionsQuery,
  useSearchMoviesQuery,
  useSearchPeopleQuery,
  useSearchTvQuery,
} from "@/shared/api/search";
import { useMemo } from "react";

interface UseSearchParams {
  query: string;
  searchType: SearchType;
  page: number
}

export const useSearch = ({ query, searchType, page }: UseSearchParams) => {
  const params = { query, page };

  const isMovie = searchType === "movie";
  const isTv = searchType === "tv";
  const isPerson = searchType === "person";
  const isCollection = searchType === "collection";

  const movie = useSearchMoviesQuery(params, { skip: !isMovie });
  const tv = useSearchTvQuery(params, { skip: !isTv });
  const people = useSearchPeopleQuery(params, { skip: !isPerson });
  const collections = useSearchCollectionsQuery(params, { skip: !isCollection });

  const result = useMemo(() => {
    if (isMovie) return movie;
    if (isTv) return tv;
    if (isPerson) return people;
    if (isCollection) return collections;
    return { data: null, isLoading: false, isError: false };
  }, [movie, tv, people, collections, isMovie, isTv, isPerson, isCollection]);

  return {
    data: result.data,
    isLoading: result.isLoading,
    isError: result.isError
  };
};
