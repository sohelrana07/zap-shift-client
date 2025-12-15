import React from "react";
import Logo from "../../../Components/Logo/Logo";
import { Link, NavLink, useNavigate } from "react-router";
import { CgArrowTopRight } from "react-icons/cg";
import useAuth from "../../../Hooks/useAuth";

const Navbar = () => {
  const { user, logOutUser } = useAuth();
  const navigation = useNavigate();

  //  handle Log out user
  const handleLogOutUser = () => {
    logOutUser()
      .then(() => {
        console.log("Log-out successful");
        navigation("/login");
      })
      .catch((error) => {
        const errorMessage = error.message;
        console.log(errorMessage);
      });
  };

  const links = (
    <>
      <li>
        <NavLink to="/">Services</NavLink>
      </li>
      <li>
        <NavLink to="/coverage">Coverage</NavLink>
      </li>
      <li>
        <NavLink to="/pricing">Pricing</NavLink>
      </li>
      <li>
        <NavLink to="/sendParcel">Send Parcel</NavLink>
      </li>
      <li>
        <NavLink to="/rider">Be a Rider</NavLink>
      </li>

      {user && (
        <>
          <li>
            <NavLink to="/dashboard">Dashboard</NavLink>
          </li>
        </>
      )}

      <li>
        <NavLink to="/aboutUs">About Us</NavLink>
      </li>
    </>
  );

  return (
    <div className="navbar bg-base-100/90 shadow-sm px-8 py-5 rounded-2xl">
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
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow text-accent"
          >
            {links}
          </ul>
        </div>
        <Logo></Logo>
      </div>
      <div className="navbar-center hidden lg:flex">
        <ul className="flex items-center gap-6 px-1 middle">{links}</ul>
      </div>
      <div className="navbar-end">
        <div className="flex items-center gap-4">
          {user ? (
            <button
              type="button"
              onClick={handleLogOutUser}
              className="btn rounded-xl font-bold bg-primary skeleton"
            >
              Log Out
            </button>
          ) : (
            <>
              <Link to="/login" className="btn rounded-xl font-bold">
                Sign In
              </Link>

              <Link
                to="/register"
                className="btn rounded-xl bg-primary font-bold hidden md:flex skeleton"
              >
                Sign Up
              </Link>
            </>
          )}

          <Link to="" className="p-1.5 rounded-full bg-black hidden md:flex">
            <CgArrowTopRight size={26} color="#CAEB66" />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
