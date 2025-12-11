import { useRef, type FC } from "react";
import { useGetPersonRolesQuery } from "../api/api";
import { CardSceleton } from "@/shared/ui/CardSceleton";
import RightMask from "@/shared/ui/RightMask";
import { RoleCard } from "./RoleCard";
import { ArrowRight } from "lucide-react";

interface RolesListProps {
  movieId: number;
}

export const RolesList: FC<RolesListProps> = ({ movieId }) => {
  const { data, isLoading } = useGetPersonRolesQuery({
    pathParams: { movie_id: movieId },
    queryParams: { language: "en-US" },
  });
  const scrollRef = useRef<HTMLDivElement>(null);

  const slicedCast = data?.cast.slice(0, 10) || [];

  return (
    <section className="container-custom border-b mb-12">
      <div className="pt-8">
        <h2 className="text-2xl font-bold mb-4">В главных ролях</h2>
        <div
          ref={scrollRef}
          className="flex relative gap-5 overflow-x-auto pb-4 scroll-pl-[40px] -ml-[40px] pl-[40px] scroll-snap-x snap-mandatory "
        >
          {isLoading || !slicedCast
            ? CardSceleton
            : slicedCast.map((item) => <RoleCard role={item} key={item.id} />)}
          <RightMask scrollRef={scrollRef} />
          <div className="flex items-center justify-center">
            <button className="btn btn-primary cursor-pointer hover:bg-primary hover:text-gray-400 flex items-center justify-left text-left gap-2">Посмотреть все <ArrowRight /></button>
          </div>
        </div>
        <p className="text-lg py-4">Полный актёрский и съёмочный состав</p>
      </div>
    </section>
  );
};
