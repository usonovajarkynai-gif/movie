import { NavLink } from "react-router-dom";
import logo from "../../../shared/assests/images/logo.svg";
import HeaderNav from "./HeaderNav";
import { ROUTES } from "@/shared/model/routes";

export interface NavLinkType {
  name: string;
  path?: string;
  children?: ChildrenType[];
}
export interface ChildrenType {
  name: string;
  path: string
}

const Header = () => {
  const navLinks: NavLinkType[] = [
    {
      name: "Movies",
      path: ROUTES.MOVIES,
      children: [
        { name: "Popular", path: ROUTES.MOVIES },
        { name: "Now playing", path: ROUTES.MOVIES_NOW_PLAYING },
        { name: "Top Rated", path: ROUTES.MOVIES_TOP_RATING },
        { name: "Upcoming", path: ROUTES.MOVIES_UPCOMING },
      ],
    },
    {
      name: "TV Shows",
      path: ROUTES.SERIES,
      children: [
        { name: "Popular", path: ROUTES.TV },
        { name: "Airing today", path: ROUTES.TV_AIRING_TODAY },
        { name: "On the air", path: ROUTES.TV_ON_THE_AIR },
        { name: "Top Rated", path: ROUTES.TV_TOP_RATING },
      ],
    },
    {
      name: "People",
      path: ROUTES.PERSONS,
      children: [
        { name: "Popular", path: ROUTES.PERSONS },
      ],
    },
  ];

  return (
    <header className="bg-[#032541]  text-white p-4 flex justify-between items-center">
      <div className="container-custom mx-auto flex justify-between items-center">
        <div className="flex items-center gap-10">
          <NavLink to="/">
            <img className="w-[154px] h-12" src={logo} alt="" />
          </NavLink>
          <HeaderNav navLinks={navLinks} />
        </div>
      </div>
    </header>
  );
};

export default Header;
