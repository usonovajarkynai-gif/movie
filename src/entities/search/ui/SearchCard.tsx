import type {
  Collection,
  Movie,
  TVShow,
} from "@/shared/types/api/tmdb/content";
import { Image } from "@/shared/ui/Image";

type MediaItem = Movie | TVShow | Collection;

interface SearchCardProps {
  item: MediaItem;
}

const SearchCard = ({ item }: SearchCardProps) => {
  // Проверяем, что item существует
  if (!item || !item.id) {
    return null;
  }

  let title: string = "";
  let originalTitle: string = "";

  try {
    switch (item.media_type) {
      case "movie":
        title = item.title || "";
        originalTitle = item.original_title || "";
        break;
      case "tv":
        title = item.name || "";
        originalTitle = item.original_name || "";
        break;
      case "collection":
        title = item.name || "";
        originalTitle = item.original_name || "";
        break;
      default:
        // fallback
        title = (item as any).title || (item as any).name || "";
        originalTitle =
          (item as any).original_title || (item as any).original_name || "";
    }
  } catch (error) {
    return null;
  }

  const date =
    "release_date" in item
      ? item.release_date
      : "first_air_date" in item
      ? item.first_air_date
      : undefined;

  return (
    <div className="w-full h-[150px] rounded-lg flex gap-4 border border-gray-200 bg-white overflow-hidden">
      <Image
        path={item.poster_path}
        alt={title || "Unknown media"}
        className="h-full w-[100px] object-cover flex-shrink-0 rounded-lg"
      />
      <div className="flex flex-col justify-between p-6 gap-2">
        <div>
          <h3 className="text-lg font-bold">
            {title}
            {originalTitle && originalTitle !== title && (
              <span className="text-gray-500 ml-2">({originalTitle})</span>
            )}
          </h3>
          {date && (
            <p className="text-sm text-gray-600">
              {new Date(date).getFullYear()}
            </p>
          )}
        </div>
        {item.overview && (
          <p className="text-sm text-gray-500 line-clamp-2">{item.overview}</p>
        )}
      </div>
    </div>
  );
};

export default SearchCard;
