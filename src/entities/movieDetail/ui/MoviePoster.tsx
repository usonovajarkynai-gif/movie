import { Image } from "@/shared/ui/Image";
import { Eye } from "lucide-react";
import type { FC } from "react";

interface MoviePosterProps {
  poster: string;
  title: string;
  onOpen: () => void;
}

export const MoviePoster: FC<MoviePosterProps> = ({ poster, title, onOpen }) => {
  return (
    <div className="">
      <button className="w-full h-auto relative" onClick={onOpen}>
        <Image
          path={poster}
          alt={title}
          className="sm:h-[450px] w-full rounded-lg"
        />
        <div className="absolute opacity-0 cursor-pointer hover:opacity-100 transition-opacity duration-300 top-0 left-0 w-full h-full hover:bg-black/50 rounded-lg flex items-center justify-center">
          <Eye className="w-10 h-10 text-white" />
        </div>
      </button>
    </div>
  );
};
