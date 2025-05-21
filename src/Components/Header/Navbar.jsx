import React from "react";
import { NavLink } from "react-router";

const Navbar = () => {
  // for large screen
  const NavLinks = (
    <>
      <ul className="flex items-center justify-center gap-10">
        <div
          className="tooltip tooltip-bottom hover:bg-[#C8E6C9] "
          data-tip="Home"
        >
          <NavLink
            to="/"
       className={({ isActive }) =>
              isActive ? " border-b-3 pb-1 text-green-500 " : "text-[#A1887F]"
            }
          >
            <i class="fa-solid fa-house-chimney text-2xl "></i>
          </NavLink>
        </div>
        <div
          className="tooltip tooltip-bottom hover:bg-[#C8E6C9]"
          data-tip="Explore Gardeners"
        >
          <NavLink
            to="/exploreGardeners"
        className={({ isActive }) =>
              isActive ? " border-b-3 pb-1 text-green-500 " : "text-[#A1887F]"
            }
          >
            <i class="fa-solid fa-user-plus  text-2xl "></i>
          </NavLink>
        </div>
        <div
          className="tooltip tooltip-bottom hover:bg-[#C8E6C9] "
          data-tip="Browse tips"
        >
          <NavLink
            to="/browse-tips"
          className={({ isActive }) =>
              isActive ? " border-b-3 pb-1 text-green-500 " : "text-[#A1887F]"
            }
          >
            <i class="fa-solid fa-book-open-reader text-2xl "></i>
          </NavLink>
        </div>
        <div
          className="tooltip tooltip-bottom "
          data-tip="share a tip"
        >
          <NavLink
            to="/share-a-tip"
          className={({ isActive }) =>
              isActive ? " border-b-3 pb-1  text-green-500 " : "text-[#A1887F]"
            }
          >
            <i class="fa-solid fa-seedling text-2xl "></i>
          </NavLink>
        </div>
        <div
          className="tooltip tooltip-bottom hover:bg-[#C8E6C9]"
          data-tip="my tips"
        >
          <NavLink
            to="/my-tips"
            className={({ isActive }) =>
              isActive ? " border-b-3 pb-1 border-green-700   text-green-500 " : "text-[#A1887F]"
            }
          >
            <i class="fa-solid fa-user text-2xl"></i>
          </NavLink>
        </div>
      </ul>
    </>
  );

  {
    /* For Dropdown */
  }
  const NavLinksDropdown = (
    <>
      <ul className="lg:flex items-center justify-center">
        <li>
          {" "}
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "border-b-2 border-green-800 font-bold text-amber-800 " : ""
            }
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/exploreGardeners"
            className={({ isActive }) =>
              isActive ? "border-b-2 border-green-800 font-bold text-amber-800 " : ""
            }
          >
            Explore Gardeners
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/browse-tips"
            className={({ isActive }) =>
              isActive ? "border-b-2 border-green-800 text-amber-800  font-bold" : ""
            }
          >
            Browse Tips
          </NavLink>
        </li>
        <li>
          {" "}
          <NavLink
            to="/share-a-tip"
            className={({ isActive }) =>
              isActive ? "border-b-2 border-green-800 font-bold text-amber-800 " : ""
            }
          >
            Share A Tip
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/my-tips"
            className={({ isActive }) =>
              isActive ? "border-b-2 border-green-800 font-bold text-amber-800 " : ""
            }
          >
            My Tips
          </NavLink>
        </li>
      </ul>
    </>
  );

  return (
    <div>
      <div className="navbar bg-green-100 shadow-sm lg:px-10 md:px-7 p-0 pr-5 pl-3">
        <div className="navbar-start ">
          <div className="dropdown block p-0">
            <div
              tabIndex={0}
              role="button"
              className="btn p-0 btn-ghost lg:hidden "
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {NavLinksDropdown}
            </ul>
          </div>
          <a className="btn btn-ghost text-xl p-0">daisyUI</a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{NavLinks}</ul>
        </div>
        <div className="navbar-end">
         <a href="#_" class="relative px-5 py-2 font-medium text-white group">
    <span class="absolute inset-0 w-full h-full transition-all duration-300 ease-out transform translate-x-0 -skew-x-12 bg-green-500 group-hover:bg-green-700 group-hover:skew-x-12"></span>
    <span class="absolute inset-0 w-full h-full transition-all duration-300 ease-out transform skew-x-12 bg-green-700 group-hover:bg-green-500 group-hover:-skew-x-12"></span>

    <span class="absolute bottom-0 left-0 hidden w-10 h-20 transition-all duration-100 ease-out transform -translate-x-8 translate-y-10 bg-green-600 -rotate-12"></span>
    <span class="absolute bottom-0 right-0 hidden w-10 h-20 transition-all duration-100 ease-out transform translate-x-10 translate-y-8 bg-green-400 -rotate-12"></span>
    <span class="relative font-bold text-white">Login</span>
</a>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
