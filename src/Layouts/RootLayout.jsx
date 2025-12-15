import React from "react";
import { Outlet } from "react-router";
import Footer from "../Pages/Shared/Footer/Footer";
import Navbar from "../Pages/Shared/Navbar/Navbar";

const RootLayout = () => {
  return (
    <div className="max-w-[1440px] mx-auto flex flex-col justify-center">
      <header className="mb-8 sticky top-0 z-50 lg:px-10">
        <Navbar></Navbar>
      </header>
      <main className="flex-1 px-10">
        <Outlet></Outlet>
      </main>
      <footer className="lg:px-10">
        <Footer></Footer>
      </footer>
    </div>
  );
};

export default RootLayout;
