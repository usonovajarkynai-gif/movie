import type { Movie, TVShow } from "@/shared/types/api/tmdb/content";
import { Image } from "@/shared/ui/Image";
import RatingCircle from "@/shared/ui/RatingCircle";
import { memo } from "react";
import { NavLink } from "react-router-dom";

interface TrendItemProps {
  item: Movie | TVShow;
  type?: "big" | "small";
}

export const Card = memo(({ item, type = "small" }: TrendItemProps) => {
  let title: string = "";
  let date: string = "";
  let original_title = "";
  switch (item.media_type) {
    case "movie":
      title = item.title;
      date = item.release_date;
      original_title = item.original_title;
      break;
    case "tv":
      title = item.name;
      date = item.first_air_date;
      original_title = item.original_name;
      break;
    default:
      // fallback
      title = (item as any).title || (item as any).name || "";
      date = (item as any).release_date || (item as any).first_air_date || "";
      original_title = (item as any).original_title || (item as any).original_name || ""
  }

  const itemPath = `/movie/${item.id}-${original_title
    .toLowerCase()
    .replaceAll(" ", "-")}`;

  return (
    <div
      key={item.id}
      className={`flex-shrink-0 ${
        type === "big"
          ? "w-[200px] md:w-[200px] border border-gray-200 shadow-md"
          : "w-[150px] md:w-[150px]"
      } rounded-lg overflow-hidden`}
    >
      <div
        className={`relative ${
          type === "big" ? "w-[200px] md:w-[200px]" : "w-[150px] md:w-[150px]"
        }`}
      >
        <NavLink className="rounded-lg overflow-hidden" to={itemPath}>
          <Image
            path={item.poster_path}
            alt={title}
            aspectRatio={2 / 3}
            className={`w-full max-w-[${
              type === "big" ? "200px" : "150px rounded-lg"
            }] h-auto object-cover hover:scale-105 rounded-lg transition-transform`}
            key={item.id}
            sizes={type === "big" ? "md" : "sm"}
            type="poster"
          />
        </NavLink>

        <div
          className={`rounded-full absolute -bottom-4 z-10 left-3 ${
            type === "big" ? "left-0" : "left-3"
          }`}
        >
          <RatingCircle
            rating={item.vote_average}
            size={type === "big" ? 40 : 34}
            type={type}
          />
        </div>
      </div>
      <div className={`p-2 mt-3.5 ${type === "big" ? "mt-0" : "mt-3.5"}`}>
        <h3>
          <NavLink
            to={itemPath}
            className={`font-semibold hover:text-blue-400 ${
              type === "big" ? "text-md" : "text-sm"
            }`}
          >
            {title.length > 20 ? title.slice(0, 20) + "..." : title}
          </NavLink>
        </h3>
        <p
          className={`text-sm text-gray-600 ${
            type === "big" ? "text-base" : "text-sm"
          }`}
        >
          {date}
        </p>
      </div>
    </div>
  );
});
