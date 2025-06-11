import React, { useEffect, useState } from "react";
import { use } from "react";
import { Link, NavLink } from "react-router";
import AuthContext from "../../Provider/AuthContext";
import Swal from "sweetalert2";
import toast from "react-hot-toast";
import { Tooltip } from 'react-tooltip'
import 'react-tooltip/dist/react-tooltip.css'

const Navbar = () => {
  const { user, logOut } = use(AuthContext);
  const handleLogOut = () => {
    logOut()
      .then(() => {
        Swal.fire({
          title: "Logged Out!",
          text: "You have successfully logged Out. ",
          icon: "info",
          draggable: true,
          confirmButtonText: "OK",
          customClass: {
            confirmButton: "custom-button",
          },
        });
      })
      .catch((error) => {
        toast.error(error);
      });
  };

  // Theme controller
  const [theme, setTheme] = useState(localStorage.getItem("theme") || "light");
  useEffect(() => {
    localStorage.setItem("theme", theme);
    const html = document.querySelector("html");
    html.setAttribute("data-theme", theme);

    if (theme === "dark") {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }
  }, [theme]);

  const handleTheme = (e) => {
    if (e.target.checked) {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  };

  // for large screen
  const NavLinks = (
    <>
      <ul className="flex items-center justify-center gap-15">
        <div>
          <NavLink
            to="/"
            data-tooltip-id="home-tooltip"
            data-tooltip-content="Home"
            className={({ isActive }) =>
              isActive ? " border-b-3 pb-1 text-green-700" : ""
            }
          >
            <i className="fa-solid fa-house-chimney text-2xl hover:text-green-500 hover:shadow-2xl"></i>
             <Tooltip id="home-tooltip" place="bottom" />
          </NavLink>
        </div>
        <div>
          <NavLink
           data-tooltip-id="Explore-tooltip"
            data-tooltip-content="Explore Gardeners"
            to="/exploreGardeners"
            className={({ isActive }) =>
              isActive ? " border-b-3 pb-1 text-green-600 " : ""
            }
          >
            <i className="fa-solid fa-user-plus  text-2xl hover:text-green-500 hover:shadow-2xl "></i>
              <Tooltip id="Explore-tooltip" place="bottom" />
          </NavLink>
        </div>
        <div >
          <NavLink
           data-tooltip-id="browse-tooltip"
            data-tooltip-content="Browse tips"
            to="/browse-tips"
            className={({ isActive }) =>
              isActive ? " border-b-3 pb-1 text-green-600 " : ""
            }
          >
            <i className="fa-solid fa-book-open-reader text-2xl hover:text-green-500 hover:shadow-2xl "></i>
              <Tooltip id="browse-tooltip" place="bottom" />
          </NavLink>
        </div>
        <div className="tooltip tooltip-bottom " data-tip="share a tip">
          <NavLink
           data-tooltip-id="share-tooltip"
            data-tooltip-content="share a tip"
            to="/share-a-tip"
            className={({ isActive }) =>
              isActive ? " border-b-3 pb-1  text-green-600 " : ""
            }
          >
            <i className="fa-solid fa-seedling text-2xl hover:text-green-500 hover:shadow-2xl"></i>
              <Tooltip id="share-tooltip" place="bottom" />
          </NavLink>
        </div>
        <div >
          <NavLink
           data-tooltip-id="my-tooltip"
            data-tooltip-content="my tips"
            to="/my-tips"
            className={({ isActive }) =>
              isActive
                ? " border-b-3 pb-1 border-green-700 text-green-600 "
                : ""
            }
          >
            <i className="fa-solid fa-user text-2xl hover:text-green-500 hover:shadow-2xl"></i>
              <Tooltip id="my-tooltip" place="bottom" />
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
              isActive
                ? "border-b-2 border-green-800 font-bold text-amber-800 "
                : ""
            }
          >
            Home
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/exploreGardeners"
            className={({ isActive }) =>
              isActive
                ? "border-b-2 border-green-800 font-bold text-amber-800 "
                : ""
            }
          >
            Explore Gardeners
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/browse-tips"
            className={({ isActive }) =>
              isActive
                ? "border-b-2 border-green-800 text-amber-800  font-bold"
                : ""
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
              isActive
                ? "border-b-2 border-green-800 font-bold text-amber-800 "
                : ""
            }
          >
            Share A Tip
          </NavLink>
        </li>
        <li>
          <NavLink
            to="/my-tips"
            className={({ isActive }) =>
              isActive
                ? "border-b-2 border-green-800 font-bold text-amber-800 "
                : ""
            }
          >
            My Tips
          </NavLink>
        </li>
      </ul>
    </>
  );

  return (
    <div className=" ">
      <div className="navbar fixed border-b-1 border-b-green-500 bg-transparent shadow-xl lg:px-10 md:px-7 p-0 pr-5 pl-3 z-50 py-3">
        <div className="navbar-start ">
          <div className="dropdown block p-0">
            <div
              tabIndex={0}
              role="button"
              className="btn p-0 btn-ghost lg:hidden"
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
                />
              </svg>
            </div>
            <ul
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {NavLinksDropdown}
            </ul>
          </div>
          <div className="">
            <img className="w-40 pl-2 block dark:hidden" src="/logo.png" alt=""/>
            <img className="w-40 pl-2 hidden dark:block" src="/logoWhite.png" alt=""/>
          </div>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1 ">{NavLinks}</ul>
        </div>

        <div className="navbar-end">
          <div className="mr-2">
            <label className="toggle text-base-content">
              <input
                onChange={handleTheme}
                checked={theme === "dark"}
                type="checkbox"
                value="synthwave"
                className="theme-controller"
              />

              <svg
                aria-label="sun"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2"
                  fill="none"
                  stroke="currentColor"
                >
                  <circle cx="12" cy="12" r="4"></circle>
                  <path d="M12 2v2"></path>
                  <path d="M12 20v2"></path>
                  <path d="m4.93 4.93 1.41 1.41"></path>
                  <path d="m17.66 17.66 1.41 1.41"></path>
                  <path d="M2 12h2"></path>
                  <path d="M20 12h2"></path>
                  <path d="m6.34 17.66-1.41 1.41"></path>
                  <path d="m19.07 4.93-1.41 1.41"></path>
                </g>
              </svg>

              <svg
                aria-label="moon"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
              >
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2"
                  fill="none"
                  stroke="currentColor"
                >
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
                </g>
              </svg>
            </label>
          </div>
          {user ? (
            <div className="flex items-center gap-2">
              <div className="hidden lg:flex items-center">
                <h3 className="pr-2 font-semibold text-base ">Hello</h3>
                <p className="font-semibold text-green-800 text-lg ">
                  {(user && user.displayName?.split(" ")[0]) || ""}
                </p>
              </div>

              <div className="dropdown dropdown-end">
                <div
                  tabIndex={0}
                  role="button"
                  className="btn btn-ghost btn-circle avatar"
                >
                  <div className="w-10 rounded-full">
                    <img
                      alt="user's photo"
                      src={`${user ? user.photoURL : "/userIcon"}`}
                      title={user && user.displayName}
                      onError={(e) => {
                        e.currentTarget.onerror = null;
                        e.currentTarget.src = "/userIcon.png";
                      }}
                    />
                  </div>
                </div>
                <ul
                  tabIndex={0}
                  className="menu menu-sm dropdown-content bg-base-100 rounded-lg z-1 mt-3 w-36 p-3 shadow"
                >
                  <li>
                    <button
                      onClick={handleLogOut}
                      className=" box-border w-auto relative z-30 inline-flex items-center justify-center  py-3 overflow-hidden font-bold text-white transition-all duration-300 bg-green-600 rounded-md cursor-pointer group ring-offset-2 ring-1 ring-green-300 ring-offset-green-200 hover:ring-offset-green-500 ease focus:outline-none"
                    >
                      <span className="absolute bottom-0 right-0 lg:w-8 h-20 -mb-8 -mr-5 transition-all duration-300 ease-out transform rotate-45 translate-x-1 bg-white opacity-10 group-hover:translate-x-0"></span>
                      <span className="absolute top-0 left-0 lg:w-20 h-8 -mt-1 -ml-12 transition-all duration-300 ease-out transform -rotate-45 -translate-x-1 bg-white opacity-10 group-hover:translate-x-0"></span>
                      <span className="relative z-20 flex items-center text-sm">
                        <svg
                          className="relative w-5 h-5 mr-2 text-white"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="2"
                            d="M13 10V3L4 14h7v7l9-11h-7z"
                          ></path>
                        </svg>
                        <span className="font-bold text-lg font-[lora]">
                          Logout
                        </span>
                      </span>
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          ) : (
            <Link to="/auth/login">
              <button className="box-border  relative z-30 inline-flex items-center justify-center w-auto px-3 py-2 lg:px-6 lg:py-3 overflow-hidden font-bold text-white transition-all duration-300 bg-green-600 rounded-md cursor-pointer group ring-offset-2 ring-1 ring-green-300 ring-offset-green-200 hover:ring-offset-green-500 ease focus:outline-none">
                <span className="absolute bottom-0 right-0 w-8 h-20 -mb-8 -mr-5 transition-all duration-300 ease-out transform rotate-45 translate-x-1 bg-white opacity-10 group-hover:translate-x-0"></span>
                <span className="absolute top-0 left-0 w-20 h-8 -mt-1 -ml-12 transition-all duration-300 ease-out transform -rotate-45 -translate-x-1 bg-white opacity-10 group-hover:translate-x-0"></span>
                <span className="relative z-20 flex items-center text-sm">
                  <svg
                    className="relative w-5 h-5 mr-2 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M13 10V3L4 14h7v7l9-11h-7z"
                    ></path>
                  </svg>
                  <span className="font-bold text-lg font-[lora]">Login</span>
                </span>
              </button>
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
