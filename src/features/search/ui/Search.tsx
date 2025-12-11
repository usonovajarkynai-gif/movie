import { buildRouteWithQuery } from "@/shared/hooks/buildRouteWithQuery";
import { ROUTES } from "@/shared/model/routes";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Search = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");

  const routeNavigate = () => {
    const route = buildRouteWithQuery(ROUTES.SEARCH, { query: search });
    navigate(route);
  };

  const handleSearch = () => routeNavigate();
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      routeNavigate();
    }
  };
  return (
    <div className="relative w-full flex items-center gap-2">
      <input
        type="text"
        className="w-full bg-white h-10 rounded-full p-4 py-6 outline-none"
        placeholder="Поиск..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onKeyDown={(e) => handleKeyDown(e) }
      />
      <button
        style={{
          background: "linear-gradient(to right, #1ed5a9 0%, #01b4e4 100%)",
        }}
        className="absolute right-0 h-full text-white px-6 py-2 flex items-center justify-center rounded-full cursor-pointer "
        onClick={handleSearch}
      >
        Поиск
      </button>
    </div>
  );
};

export default Search;
