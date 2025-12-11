import type { SearchType } from "@/entities/search/model/types";

interface SearchButton {
  name: string;
  value: SearchType;
}

interface SearchSidebarProps {
  searchType: SearchType;
  setSearchType: (type: SearchType) => void;
}

const SearchSidebar = ({ searchType, setSearchType }: SearchSidebarProps) => {
  const buttons: SearchButton[] = [
    {
      name: "Фильмы",
      value: "movie",
    },
    {
      name: "Сериалы",
      value: "tv",
    },
    {
      name: "Люди",
      value: "person",
    },
    {
      name: "Коллекции",
      value: "collection",
    },
  ];

  const handleTypeChange = (type: SearchType) => {
    setSearchType(type);
  };

  return (
    <div className="rounded-lg border border-gray-200 bg-sky-500 overflow-hidden">
      <h2 className="text-lg font-bold p-6 text-white">Результаты поиска</h2>
      <ul className="flex flex-col bg-white">
        {buttons.map((button) => (
          <li key={button.value}>
            <button
              onClick={() => handleTypeChange(button.value)}
              className={`w-full text-left p-4 font-normal transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-inset ${
                searchType === button.value 
                  ? "bg-gray-300 font-bold" 
                  : "hover:bg-gray-100 active:bg-gray-200"
              }`}
              type="button"
              aria-pressed={searchType === button.value}
            >
              {button.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SearchSidebar;