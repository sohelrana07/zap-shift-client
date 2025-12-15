import React from "react";
import Logo from "../Components/Logo/Logo";
import { Outlet } from "react-router";
import authImage from "../assets/authImage.png";
import { ToastContainer } from "react-toastify";

const AuthLayout = () => {
  return (
    <div className="max-w-[1440px] mx-auto min-h-screen bg-white relative">
      <header className="mt-6 ml-10 absolute">
        <Logo></Logo>
      </header>
      <div className="flex">
        <div className="flex-1 flex flex-col min-h-screen pt-16">
          <div className="flex-1 flex justify-center items-center">
            <div className="w-full lg:w-2/3 mx-auto">
              <Outlet></Outlet>
            </div>
          </div>
        </div>
        <div className="bg-[#FAFDF0] flex-1 h-auto hidden md:flex justify-center items-center">
          <img src={authImage} alt="" className="pt-16" />
        </div>
      </div>

      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light"
      />
    </div>
  );
};

export default AuthLayout;
