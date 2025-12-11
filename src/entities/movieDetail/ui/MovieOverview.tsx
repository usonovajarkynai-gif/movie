import type { FC } from "react";

interface MovieOverviewProps {
  tagline: string;
  overview: string;
}

export const MovieOverview: FC<MovieOverviewProps> = ({
  overview,
  tagline,
}) => {
  return (
    <div className="my-6">
      <p className="text-gray-400 text-lg mb-3">{tagline}</p>
      <h4 className="text-xl text-white font-bold mb-3">Обзор</h4>
      <p className="text-white">{overview}</p>
    </div>
  );
};
