import React from "react";
import Logo from "../../../Components/Logo/Logo";
import { Link } from "react-router";
import { FaFacebook, FaLinkedin, FaTwitter, FaYoutube } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="footer footer-horizontal footer-center bg-[#0B0B0B] text-white rounded-4xl py-20 px-10 mt-24">
      <div className="text-center">
        <Logo></Logo>
        <p className="text-[#DADADA] mt-4 max-w-xl">
          Enjoy fast, reliable parcel delivery with real-time tracking and zero
          hassle. From personal packages to business shipments — we deliver on
          time, every time.
        </p>
      </div>

      <nav className="grid grid-cols-1 md:grid-cols-6 gap-8 my-12 text-[#DADADA]">
        <Link to="/services">Services</Link>
        <Link to="/coverage">Coverage</Link>
        <Link to="/aboutUs">About Us</Link>
        <Link to="/pricing">Pricing</Link>
        <Link to="/blog">Blog</Link>
        <Link to="/contact">Contact</Link>
      </nav>

      <nav className="grid grid-flow-col gap-6">
        <FaLinkedin size={30} />
        <FaTwitter size={30} />
        <FaFacebook size={30} />
        <FaYoutube size={30} />
      </nav>
    </footer>
  );
};

export default Footer;
