import React from "react";
import Marquee from "react-fast-marquee";

import amazon from "../../../assets/brands/amazon.png";
import amazonVector from "../../../assets/brands/amazon_vector.png";
import casio from "../../../assets/brands/casio.png";
import moonstar from "../../../assets/brands/moonstar.png";
import randstad from "../../../assets/brands/randstad.png";
import star from "../../../assets/brands/star.png";
import startPeople from "../../../assets/brands/start_people.png";

const BrandMarquee = () => {
  return (
    <section className="md:px-8 lg:px-22">
      <h2 className="text-2xl font-extrabold text-secondary mb-14 text-center">
        We've helped thousands of sales teams
      </h2>
      <Marquee speed={70}>
        <img src={amazon} alt="amazon" className="mx-22" />
        <img src={amazonVector} alt="amazonVector" className="mx-22" />
        <img src={casio} alt="casio" className="mx-22" />
        <img src={moonstar} alt="moonstar" className="mx-22" />
        <img src={randstad} alt="randstad" className="mx-22" />
        <img src={star} alt="star" className="mx-22" />
        <img src={startPeople} alt="startPeople" className="mx-22" />
      </Marquee>
    </section>
  );
};

export default BrandMarquee;
