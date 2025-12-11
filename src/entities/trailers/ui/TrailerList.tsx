import ParamsButton from "@/shared/ui/ParamsButton";
import { useState, useEffect } from "react";
import {
  useGetMoviesListPopularQuery,
  useGetMoviesListNowPlayingQuery,
} from "../api/api";
import TrailerItem from "./TrailerItem";
import { useDebounce } from "@/shared/hooks/useDebounce";
import type {
  MovieNowPlayingResponse,
  MoviePopularResponse,
} from "../model/types";
import TrailerModal from "./TrailerModal";
import { TrailerSceleton } from "./TrailerSceleton";

const tmdbDarkBlue = "3, 37, 65";
const btns = [
  { label: "популярные", value: "popular" },
  { label: "в кинотеатрах", value: "now_playing" },
];

const TrailerList = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [value, setValue] = useState<string>("popular");
  const debouncedValue = useDebounce(value, 500);
  const [background, setBackground] = useState<string | null>(null);
  const [currentData, setCurrentData] = useState<
    MovieNowPlayingResponse | MoviePopularResponse | null
  >(null);
  const {
    data: dataPopular,
    isLoading: isLoadingPopular,
    // error: errorPopular,
  } = useGetMoviesListPopularQuery();
  const {
    data: dataNowPlaying,
    isLoading: isLoadingNowPlaying,
    // error: errorNowPlaying,
  } = useGetMoviesListNowPlayingQuery();

  useEffect(() => {
    if (debouncedValue === "now_playing") {
      setCurrentData(dataNowPlaying || null);
    } else {
      setCurrentData(dataPopular || null);
    }
  }, [debouncedValue, dataNowPlaying, dataPopular]);

  useEffect(() => {
    if (currentData?.results?.[0]?.backdrop_path) {
      setBackground(currentData.results[0].backdrop_path);
    }
  }, [currentData]);

  const bgStyle = background
    ? {
        background: `
          linear-gradient(to right, rgba(${tmdbDarkBlue}, 0.75) 0%, rgba(${tmdbDarkBlue}, 0.75) 100%),
          url(https://image.tmdb.org/t/p/original${background})
        `,
      }
    : {};


  return (
    <section
      className="pt-8 relative bg-cover bg-center bg-no-repeat bg-fixed transition-all duration-700"
      style={bgStyle}
    >
      {isOpen && <TrailerModal closeModal={() => setIsOpen(false)} />}
      {/* Затемняющий оверлей для лучшей читаемости */}
      <div className="absolute inset-0 bg-black/30 z-0" />

      <div className="container-custom mx-auto relative z-10">
        <div className="flex gap-4 items-center mb-6">
          <h2 className="text-white text-2xl font-bold">Последние трейлеры</h2>
          <ParamsButton
            btns={btns}
            value={value}
            setValue={setValue}
            classNameSpan="text-lg text-white"
            classNameButton="px-6 py-2 bg-white/10 backdrop-blur-sm rounded-lg border border-white/20 hover:bg-white/20 transition-colors"
          />
        </div>

        <div className="w-full pb-8 min-h-[350px] flex gap-4 overflow-x-auto scroll-pl-[40px] -ml-[40px] pl-[40px] scroll-snap-x snap-mandatory">
          {isLoadingPopular || isLoadingNowPlaying || value !== debouncedValue
            ? TrailerSceleton
            : currentData?.results?.map((item) => (
                <TrailerItem item={item} key={item.id} setIsBg={setBackground} setIsOpen={setIsOpen} />
              ))}
        </div>
      </div>
    </section>
  );
};

export default TrailerList;
