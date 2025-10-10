import React from "react";
import logoImg from "../assets/logo.png";
import contributeImg from "../assets/contribute.png";
import { NavLink } from "react-router-dom";

const Navbar = () => {
  const links = (
    <>
      <li className="font-medium text-base hover:bg-gray-200 px-2 rounded-sm">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            isActive
              ? "border-b-2 border-violet-600 bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent"
              : ""
          }
        >
          Home
        </NavLink>
      </li>
      <li className="font-medium text-base hover:bg-gray-200 px-2 rounded-sm">
        <NavLink to="/Apps" className={({ isActive }) =>
            isActive
              ? "border-b-2 border-violet-600 bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent"
              : ""
          }>Apps</NavLink>
      </li>
      <li className="font-medium text-base hover:bg-gray-200 px-2 rounded-sm">
        <NavLink to="/MyInstallation" className={({ isActive }) =>
            isActive
              ? "border-b-2 border-violet-600 bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent"
              : ""
          }>Installation</NavLink>
      </li>
    </>
  );

  return (
    <div className="navbar shadow-sm px-[4%] max-lg:pr-[4%] max-lg:pl-[1.5%] bg-white">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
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
            {links}
          </ul>
        </div>
        <NavLink to="/" className="flex items-center gap-1">
          <img className="w-10 h-10" src={logoImg} alt="" />
          <h2 className="font-bold text-base bg-gradient-to-r from-[#632EE3] to-[#9F62F2] bg-clip-text text-transparent ">
            HERO.IO
          </h2>
        </NavLink>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="flex gap-6">{links}</ul>
      </div>
      <div className="navbar-end">
        <h2
          href="https://github.com/Maruful95"
          target="_blank"
          className="bg bg-gradient-to-r from-[#632EE3] to-[#9F62F2] rounded-sm px-4 py-3 flex items-center gap-2.5 hover:from-[#5526c2] hover:to-[#8a56d3]"
        >
          <img className="w-5" src={contributeImg} alt="" />
          <p className="font-semibold text-base text-white ">Contribute</p>
        </h2>
      </div>
    </div>
  );
};

export default Navbar;
