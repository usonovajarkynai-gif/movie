import type { Person } from "@/shared/types/api/tmdb/content";
import { Image } from "@/shared/ui/Image";

interface SearchPeopleCardProps {
  item: Person;
}

const SearchPeopleCard = ({ item }: SearchPeopleCardProps) => {
  // Проверяем, что item существует
  if (!item || !item.id) {
    return null;
  }

  try {
    return (
      <div className="w-full h-[150px] flex gap-4 border bg-white overflow-hidden">
        <Image
          path={item.profile_path}
          alt={item.name || "Unknown"}
          className="h-full w-[100px] object-cover flex-shrink-0 rounded-lg"
        />
        <div className="flex flex-col justify-between p-6 gap-2">
          <div>
            <h3 className="text-lg font-bold">
              {item.name || "Unknown"}
              {item.original_name && item.original_name !== item.name && (
                <span className="text-gray-500 ml-2">
                  ({item.original_name})
                </span>
              )}
            </h3>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    return null;
  }
};

export default SearchPeopleCard;
