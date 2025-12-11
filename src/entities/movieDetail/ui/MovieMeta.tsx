import RatingCircle from "@/shared/ui/RatingCircle";
import type { FC } from "react";

interface MovieMetaProps {
  rating: number;
}

export const MovieMeta: FC<MovieMetaProps> = ({ rating }) => {
  return (
    <div className="my-6">
      <div className="flex items-center gap-1">
        <button>
          <RatingCircle rating={rating} strokeWidth={4} size={60} type="big" />
        </button>
        <span className="text-white font-bold text-lg">Рейтинг</span>
      </div>
    </div>
  );
};
