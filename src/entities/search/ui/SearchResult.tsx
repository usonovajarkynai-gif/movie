import SearchCard from "./SearchCard";
import SearchPeopleCard from "./SearchPeopleCard";
import type { Collection, Movie, Person, TVShow } from "@/shared/types/api";
import type { SearchType } from "../model/types";

interface SearchResultProps {
  searchType: SearchType;
  query: string;
  data: (Movie | TVShow | Person | Collection)[];
}

type MediaItem = Movie | TVShow | Collection;

const SearchResult = ({
  searchType,
  data
}: SearchResultProps) => {
  // 🎯 Проверяем есть ли данные
  if (!data || data.length === 0) {
    return (
      <div className="text-center py-8">
        <p>Результаты не найдены</p>
      </div>
    );
  }

  return (
    <section className="flex flex-col gap-4">
      {data.map((item) =>
        searchType === "person" ? (
          <SearchPeopleCard key={item.id} item={item as Person} />
        ) : (
          <SearchCard key={item.id} item={item as MediaItem} />
        )
      )}
    </section>
  );
};

export default SearchResult;