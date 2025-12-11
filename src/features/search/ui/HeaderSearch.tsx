import { useSearchMoviesQuery } from "@/shared/api/search";
import { buildRouteWithQuery } from "@/shared/hooks/buildRouteWithQuery";
import { ROUTES } from "@/shared/model/routes";
import { Search } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export const HeaderSearch = () => {
  const navigate = useNavigate();
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const [search, setSearch] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const { data: searchData } = useSearchMoviesQuery({
    query: search,
    page: 1,
    language: "ru-RU",
    region: "RU",
  });

  const handleSearch = (title: string) => {
    const route = buildRouteWithQuery(ROUTES.SEARCH, { query: title });
    navigate(route);
    setIsOpen(false);
    setSearch("");
  };

  useEffect(() => {
    setHighlightedIndex(-1);
  }, [search]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!searchData?.results) return;

    const results = searchData.results.slice(0, 10);

    if (e.key === "Enter") {
      if (highlightedIndex >= 0 && highlightedIndex < results.length) {
        handleSearch(results[highlightedIndex].title);
      } else {
        handleSearch(search); // используем введённое значение
      } 
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev < results.length - 1 ? prev + 1 : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setHighlightedIndex((prev) => (prev > 0 ? prev - 1 : results.length - 1));
    }
  };

  return (
    <div className="bg-white " onClick={() => setIsOpen(true)}>
      <div className="border-b border-gray-200">
        <div className="container-custom flex items-center gap-2">
          <span className="text-black">
            <Search />
          </span>
          <input
            className="w-full bg-white h-10 rounded-full p-4 py-6 outline-none"
            placeholder="Найти фильм, сериал, актера..."
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={(e) => handleKeyDown(e)}
          />
        </div>
      </div>
      {isOpen && (
        <div className="flex overflow-y-auto h-1/2 flex-col gap-2">
          {searchData?.results.slice(0, 10).map((item, i) => (
            <div
              className={`border-b border-gray-200 py-2 ${
                i === highlightedIndex ? "bg-gray-300" : ""
              }`}
              key={item.id}
            >
              <div
                className="container-custom  flex items-center gap-2"
                onClick={() => handleSearch(item.title)}
              >
                <Search size={15} />
                <span>{item.title}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
