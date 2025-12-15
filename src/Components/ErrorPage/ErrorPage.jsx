import React from "react";
import ErrorImg from "../../assets/ErrorImg.png";
import { Link } from "react-router";

const ErrorPage = () => {
  return (
    <div className="bg-white min-h-screen flex flex-col justify-center items-center gap-5">
      <img src={ErrorImg} alt="" />
      <Link
        to="/"
        className="btn bg-primary rounded-xl border-none shadow-none text-lg font-bold hover:opacity-90"
      >
        Go Home
      </Link>
    </div>
  );
};

export default ErrorPage;
