import React, { Suspense } from "react";
import Banner from "../Banner/Banner";
import HowItWork from "../HowItWork/HowItWork";
import OurService from "../OurService/OurService";
// import Brands from "../Brands/Brands";
import BrandMarquee from "../Brands/BrandMarquee";
import ServiceHighlights from "../ServiceHighlights/ServiceHighlights";
import PriorityBanner from "../PriorityBanner/PriorityBanner";
import TestimonialsSlider from "../TestimonialsSlider/TestimonialsSlider";

const reviewsPromise = fetch("/reviews.json").then((res) => res.json());

const Home = () => {
  return (
    <div>
      <Banner></Banner>
      <HowItWork></HowItWork>
      <OurService></OurService>
      {/* <Brands></Brands> */}
      <BrandMarquee></BrandMarquee>
      <ServiceHighlights></ServiceHighlights>
      <PriorityBanner></PriorityBanner>
      <Suspense fallback={<span>loading....</span>}>
        <TestimonialsSlider
          reviewsPromise={reviewsPromise}
        ></TestimonialsSlider>
      </Suspense>
    </div>
  );
};

export default Home;
