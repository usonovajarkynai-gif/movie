import { type FC } from "react";
import { Card } from "@/shared/ui/Card";
import type { Movie, TVShow } from "@/shared/types/api";
import Loader from "@/shared/ui/Loader";

interface IMediaListProps {
  data: (Movie | TVShow)[];
  loaderRef: React.RefObject<HTMLDivElement>;
}

const MovieList: FC<IMediaListProps> = ({ data, loaderRef }) => {
  return (
    <div className="flex flex-wrap gap-4 overflow-y-auto">
      {data.map((movie, index) => (
        <Card key={`${movie.id}_${index}`} item={movie} />
      ))}

      <div
        ref={loaderRef}
        className="w-full h-20 flex items-center justify-center"
      >
        <Loader />
      </div>
    </div>
  );
};

export default MovieList;
