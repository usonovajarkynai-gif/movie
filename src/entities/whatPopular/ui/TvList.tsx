import { Card } from "@/shared/ui/Card";
import { useGetTvQuery } from "../api/api";
import { useRef } from "react";
import RightMask from "@/shared/ui/RightMask";
import { CardSceleton } from "@/shared/ui/CardSceleton";

export const TvList = () => {
  const { data, isLoading } = useGetTvQuery();
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <section className="container-custom">
      <div className="pt-8">
        <h2 className="text-2xl font-bold mb-4">Что популярно</h2>
        <div
          ref={scrollRef}
          className="flex relative gap-5 overflow-x-auto pb-4 scroll-pl-[40px] -ml-[40px] pl-[40px] scroll-snap-x snap-mandatory min-h-[420px]"
        >
          {isLoading || !data?.results
            ? CardSceleton
            : data?.results.map((item) => <Card item={item} key={item.id} />)}
          <RightMask scrollRef={scrollRef} />
        </div>
      </div>
    </section>
  );
};
