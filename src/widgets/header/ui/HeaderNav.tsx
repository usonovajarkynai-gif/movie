import { NavLink } from "react-router-dom";
import type { NavLinkType } from "./Header";
import type { FC } from "react";

interface HeaderNavProps {
  navLinks: NavLinkType[];
}

const HeaderNav: FC<HeaderNavProps> = ({ navLinks }) => {
  return (
    <nav className="text-white">
      <ul className="flex items-center font-bold gap-8">
        {navLinks.map((link, index) => (
          <li key={index} className="relative group">
            <span className="cursor-pointer">{link.name}</span>
            {link.children && (
              <ul className="absolute z-10 top-full w-full min-w-40 flex-col hidden group-hover:flex -left-4 py-2 rounded-sm bg-white text-black">
                {link.children.map((child) => (
                  <NavLink
                    to={child.path || "/"}
                    className="font-medium hover:bg-gray-100 w-full px-4 py-1 rounded-sm"
                    key={child.name}
                  >
                    {child.name}
                  </NavLink>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default HeaderNav;
