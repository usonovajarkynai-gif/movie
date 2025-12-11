import { type FC } from "react";
import type { CastMember } from "../model/types";
import { Image } from "@/shared/ui/Image";

interface RoleCardProps {
  role: CastMember;
}

export const RoleCard: FC<RoleCardProps> = ({ role }) => {
  return (
    <div className="">
      <div className="flex w-36 h-auto flex-col rounded-lg shadow-md overflow-hidden">
        <Image
          alt={role.name}
          path={role.profile_path}
          aspectRatio={1}
          className="w-full h-[175px] object-cover"
        />
        <div className="flex flex-col gap-2 p-2">
          <h3 className="text-sm font-bold">{role.name}</h3>
          <p className="text-xs">{role.character}</p>
        </div>
      </div>
    </div>
  );
};
