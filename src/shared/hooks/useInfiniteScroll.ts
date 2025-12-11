import { useState, type Dispatch, type SetStateAction } from "react";

export const useInfiniteScroll = <T>(
  initialData: T[] = [],
  totalPage: number,
  page: number = 1,
  setPage: Dispatch<SetStateAction<number>>
) => {
  const [data, setData] = useState<T[]>(initialData);
  const [isFetching, setIsFetching] = useState<boolean>(false);

  const nextPage = () => {
    if (!isFetching && totalPage > page) {
      setIsFetching(true);
      setPage((prev) => prev + 1);
    }
  };

  const addMoreData = (newData: T[]) => {
    setData((prev) => [...prev, ...newData]);
    setIsFetching(false);
  };

  // 🔥 ВАЖНО: правильно сбрасываем состояние
  const resetPage = () => {
    setData([]);
    setPage(1); // 👈 Сбрасываем страницу на 1!
    setIsFetching(false);
  };

  return {
    data,
    addMoreData,
    nextPage,
    isFetching,
    resetPage,
  };
};
