import Skeleton from "./Sceleton";

export const CardSceleton = Array.from({ length: 10 }).map((_, index) => (
    <div key={index} className="flex flex-col relative items-center gap-4">
        <Skeleton key={index + "first"} height={"220px"} className="flex-shrink-0 relative rounded-2xl" width={"150px"}  > 
            <div className="absolute h-10 w-10 z-10 bg-gray-700 rounded-full bottom-0 left-4"></div>
        </Skeleton>
        <Skeleton key={index + "second"} height={"10px"} className="flex-shrink-0 rounded-2xl" width={"100px"}  />
        <Skeleton key={index + "third"} height={"10px"} className="flex-shrink-0 rounded-2xl" width={"50px"}  />
    </div>
  ));