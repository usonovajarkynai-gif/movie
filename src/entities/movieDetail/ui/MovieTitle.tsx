import type { FC } from "react";
import type { Genre } from "../model/types";

interface MovieTitleProps {
  title: string;
  year: string;
  genres: Genre[];
  country: string[];
  runtime: number;
}

export const MovieTitle: FC<MovieTitleProps> = ({
  country,
  genres,
  runtime,
  title,
  year,
}) => {
  const hours = Math.floor(runtime / 60);
  const minutes = runtime % 60;

  return (
    <div>
      <div className="flex md:text-4xl text-2xl gap-2">
        <h1 className="text-white font-bold">{title}</h1>
        <p className="text-gray-400">({year.split("-")[0]})</p>
      </div>
      <div className="flex flex-col md:flex-row flex-wrap gap-3 text-white text-lg">
        <span>
          {year.replaceAll("-", "/")}({country[0]})
        </span>
        <ul className="flex flex-wrap">
          {genres.map((genre,i) => (
            <li key={genre.id}>{genre.name}{genres.length - 1 > i ? ", " : " "}</li>
          ))}
        </ul>
        <span>{hours}h {minutes}m</span>
      </div>

    </div>
  );
};
