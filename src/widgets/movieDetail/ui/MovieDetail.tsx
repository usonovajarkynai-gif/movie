import {
  MovieCrew,
  MovieMeta,
  MovieOverview,
  MoviePoster,
  MovieTitle,
} from "@/entities/movieDetail";
import { useGetMovieDetailQuery } from "@/entities/movieDetail/api/api";
import { MoviePostersModal } from "@/entities/movieDetail/ui/MoviePostersModal";
import { useState } from "react";

type MovieDetailProps = {
  id: number;
};

export const MovieDetail = ({ id }: MovieDetailProps) => {
  const { data, isLoading, isError } = useGetMovieDetailQuery({
    movie_id: id,
    append_to_response: "credits,images",
    language: "en,null",
  });
  const [isOpen, setIsOpen] = useState(false);

  if (isLoading) return <p>Loading...</p>;
  if (isError || !data) return <p>No data</p>;

  const posterPath = `https://image.tmdb.org/t/p/original/${data.backdrop_path}`;

  return (
    <section
      style={{
        backgroundImage: `
            linear-gradient(
              to right,
              rgba(52, 52, 52, 1) calc((50vw - 170px) - 340px),
              rgba(52, 52, 52, 0.84) 50%,
              rgba(52, 52, 52, 0.84) 100%
            ),
            url(${posterPath})
          `,
      }}
      className="bg-no-repeat bg-top bg-cover"
    >
      <MoviePostersModal
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        posters={data.images?.posters ?? []}
      />
      <div className="container-custom sm:py-10 pb-4">
        <div className="sm:grid grid-cols-[300px_1fr] gap-10">
          <MoviePoster poster={data.poster_path || ""} title={data.title} onOpen={() => setIsOpen(true)} />
          <div>
            <MovieTitle
              title={data.title}
              year={data.release_date}
              genres={data.genres}
              country={data.origin_country}
              runtime={data.runtime}
            />
            <MovieMeta rating={data.vote_average} />
            <div className="hidden md:block">
              <MovieOverview tagline={data.tagline} overview={data.overview} />
              <MovieCrew crew={data.credits?.crew ?? []} />
            </div>
          </div>
        </div>
        <div className="block md:hidden">
          <MovieOverview tagline={data.tagline} overview={data.overview} />
          <MovieCrew crew={data.credits?.crew ?? []} />
        </div>
      </div>
    </section>
  );
};
