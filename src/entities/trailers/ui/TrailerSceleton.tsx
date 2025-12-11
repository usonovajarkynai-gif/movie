import Skeleton from "@/shared/ui/Sceleton";

export const TrailerSceleton = Array.from({ length: 10 }).map((_, index) => (
    <div key={index} className="flex flex-col items-center gap-4">
      <Skeleton
        height={"150px"}
        className="flex-shrink-0 rounded-2xl"
        width={"300px"}
        key={index + "first"}
      />
      <Skeleton
        height={"30px"}
        className="flex-shrink-0 rounded-2xl"
        width={"150px"}
        key={index + "second"}
      />
      <Skeleton
        height={"30px"}
        className="flex-shrink-0 rounded-2xl"
        width={"110px"}
        key={index + "third"}
      />
    </div>
  ));

