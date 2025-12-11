import { useParams } from "react-router-dom";
import {
  movieFilterMap,
  tvFilterMap,
  type MediaCategory,
  type MediaFilter,
} from "@/shared/hooks/mediaHooks";
import MovieList from "@/entities/movies";
import { useInfiniteScroll } from "@/shared/hooks/useInfiniteScroll";
import type { Movie, TVShow } from "@/shared/types/api";
import { useCallback, useEffect, useState } from "react";
import { useIntersectionObserver } from "@/shared/hooks/useIntersectionObserver";

const MediaPage = () => {
  const [page, setPage] = useState(1);
  const { category, filter } = useParams<{
    category: MediaCategory;
    filter?: MediaFilter;
  }>();
  const filterMap =
    category === "movie"
      ? movieFilterMap
      : category === "tv"
      ? tvFilterMap
      : null;

  if (!filterMap) {
    return <div>Неизвестная категория</div>;
  }

  // Если нет фильтра — подставляем "popular"
  const queryHook =
    (filter
      ? filterMap[filter as keyof typeof filterMap]
      : filterMap["popular"]) ?? null;

  if (!queryHook) {
    return <div>Нет данных для этого фильтра</div>;
  }

  const {
    data: resData,
    isLoading,
    error,
  } = queryHook({
    page: page,
    language: "ru-RU",
  });

  const { addMoreData, data, nextPage, isFetching, resetPage } =
    useInfiniteScroll<Movie | TVShow>(
      [],
      resData?.total_pages ?? 0,
      page,
      setPage
    );

  const loadMore = useCallback(() => {
    if (!isLoading && !isFetching) {
      nextPage();
    }
  }, [isLoading, isFetching, nextPage]);

  const loaderRef = useIntersectionObserver(
    loadMore,
    [loadMore], // 🎯 Зависимости
    { rootMargin: "1000px" } // 🎯 Настройки
  );

  useEffect(() => {
    if (resData?.results) {
      addMoreData(resData.results as Movie[]);
    }
  }, [resData]);

  useEffect(() => {
    resetPage();
    nextPage();
  }, [category, filter]);

  if (isLoading) return <p>Загрузка...</p>;
  if (error) return <p>Ошибка загрузки</p>;
  
  return (
    <div className="container-custom py-10">
      <div className="grid grid-cols-[300px_1fr] gap-4">
        <div>
          <h2>Популярные фильмы</h2>
        </div>
        <MovieList data={data} loaderRef={loaderRef} />
      </div>
    </div>
  );
};

export default MediaPage;
