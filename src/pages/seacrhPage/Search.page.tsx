import type { SearchType } from "@/entities/search/model/types";
import { useLocation } from "react-router-dom";
import { useState } from "react";
import SearchSidebar from "@/features/searchSidebar/ui/SearchSidebar";
import SearchResult from "@/entities/search/ui/SearchResult";
import { useSearch } from "./hooks/useSearch";
import { Pagination } from "./Pagination";
import { useDebounce } from "@/shared/hooks/useDebounce";

const SearchPage = () => {
  const [searchType, setSearchType] = useState<SearchType>("movie");
  const location = useLocation();
  const query = new URLSearchParams(location.search).get("query") || "";
  const [page, setPage] = useState(1);
  const debounced = useDebounce(page, 300);
  const { data, isLoading, isError } = useSearch({
    query,
    page: debounced,
    searchType,
  });

  

  return (
    <div className="container-custom py-5">
      <div className="grid grid-cols-[1fr_3fr] gap-4">
        <div className="flex flex-col gap-4">
          <SearchSidebar
            searchType={searchType}
            setSearchType={setSearchType}
          />
        </div>
        <div className="flex flex-col gap-4">
          {isLoading ? (
            <div className="text-center py-8">
              <p>Загрузка...</p>
            </div>
          ) : isError ? (
            <div className="text-center py-8 text-red-500">
              <p>Произошла ошибка при поиске</p>
              <p className="text-sm text-gray-500 mt-2">
                Попробуйте изменить поисковый запрос
              </p>
            </div>
          ) : (
            <div className="flex flex-col items-center">
              <SearchResult
                data={data?.results || []}
                searchType={searchType}
                query={query}
              />
              <Pagination
                pages={data?.total_pages || 0}
                page={page}
                setPage={setPage}
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SearchPage;
