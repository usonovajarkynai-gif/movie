import type { Movie } from "@/shared/types/api";
import { Image } from "@/shared/ui/Image";
import { LucidePlay } from "lucide-react";

interface TrailerItemProps {
  item: Movie;
  setIsBg: (path: string) => void;
  setIsOpen: (isOpen: boolean) => void;
}

const TrailerItem = ({ item, setIsBg, setIsOpen }: TrailerItemProps) => {

  return (
    <div
      onMouseEnter={() => {
        setIsBg(item?.backdrop_path || "");
      }}
      className="group w-[250px] md:w-[300px] overflow-hidden rounded-lg flex-shrink-0"
    >
      <div onClick={() => setIsOpen(true)} className="relative transform transition-transform duration-300 cursor-pointer group-hover:scale-110">
        <Image
          path={item.backdrop_path}
          sizes="md"
          type="poster"
          className="w-full h-[150px] md:h-[168px] object-center"
          alt={item.title}
        />
        <div className="absolute flex items-center justify-center inset-0 bg-black/30 z-0">
          <LucidePlay className="w-10 h-10 text-white" />
        </div>
      </div>
      <div className="w-full py-4 text-white flex flex-col gap-2 items-center">
        <h4 className="text-lg font-bold">{item.title}</h4>
        <p className="text-md ">{item.release_date}</p>
      </div>
    </div>
  );
};

export default TrailerItem;
