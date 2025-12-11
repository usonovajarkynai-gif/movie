import { useRef, useState } from "react";
import { useGetTrendsQuery } from "../api/api";
import bgImage from "@/shared/assests/images/trending-bg.svg";
import ParamsButton from "@/shared/ui/ParamsButton";
import { useDebounce } from "@/shared/hooks/useDebounce";
import { Card } from "@/shared/ui/Card";
import { CardSceleton } from "@/shared/ui/CardSceleton";
import RightMask from "@/shared/ui/RightMask";

export const TrendsList = () => {
  const [value, setValue] = useState<string>("day");
  const debouncedTrends = useDebounce(value, 500);
  const { data, isLoading } = useGetTrendsQuery({
    timeWindow: value as "day" | "week",
  });
  const scrollRef = useRef<HTMLDivElement>(null);

  const btns = [
    { label: "Сегодня", value: "day" },
    { label: "На этой неделе", value: "week" },
  ];

  return (
    <section className="container-custom pt-8">
      <div className="flex gap-4 items-center mt-8 mb-6">
        <h2 className="text-2xl font-bold">В тренде</h2>
        <ParamsButton
          btns={btns}
          value={value}
          setValue={setValue}
          classNameSpan="text-lg"
          classNameButton="px-6 cursor-pointer py-2"
        />
      </div>

      <div className="relative w-full">
        <div
          ref={scrollRef}
          style={{
            backgroundImage: `url(${bgImage})`,
            backgroundSize: "contain",
            backgroundPosition: "bottom left 0",
          }}
          className="flex bg-no-repeat gap-5 overflow-x-auto pb-4 scroll-pl-[40px] -ml-[40px] pl-[40px] scroll-snap-x snap-mandatory min-h-[420px]"
        >
          {isLoading || value !== debouncedTrends
            ? CardSceleton
            : data?.results.map((item) => <Card item={item} key={item.id} />)}
        </div>

        <RightMask scrollRef={scrollRef} />
      </div>
    </section>
  );
};
