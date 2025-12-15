import React, { use } from "react";
import customerTop from "../../../assets/customer-top.png";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectCoverflow, Pagination } from "swiper/modules";

import "swiper/css";
import "swiper/css/effect-coverflow";
// import "swiper/css/pagination";
import TestimonialCard from "./TestimonialCard";

const TestimonialsSlider = ({ reviewsPromise }) => {
  const reviews = use(reviewsPromise);

  return (
    <div className="mt-24">
      {/* header section */}
      <div className="flex flex-col justify-center items-center gap-10">
        <figure>
          <img src={customerTop} alt="" />
        </figure>

        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-extrabold text-secondary">
            What our customers are sayings
          </h1>
          <p className="text-neutral font-medium mt-6 max-w-3xl mx-auto">
            Enhance posture, mobility, and well-being effortlessly with Posture
            Pro. Achieve proper alignment, reduce pain, and strengthen your body
            with ease!
          </p>
        </div>
      </div>
      {/* reviews section Code by jk vai */}
      {/* <Swiper
        loop={true}
        effect={"coverflow"}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={3}
        coverflowEffect={{
          rotate: 30,
          stretch: "50%",
          depth: 100,
          modifier: 1,
          scale: 0.75,
          slideShadows: true,
        }}
        autoplay={{
          delay: 1500,
          disableOnInteraction: false,
        }}
        pagination={true}
        modules={[EffectCoverflow, Pagination, Autoplay]}
        className="mySwiper"
      > */}

      {/**Code by gpt */}
      <Swiper
        loop={true}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={"auto"}
        spaceBetween={-20}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        effect="coverflow"
        coverflowEffect={{
          rotate: 0,
          stretch: 0,
          depth: 250,
          modifier: 2,
          scale: 0.9,
          slideShadows: false,
        }}
        pagination={{ clickable: true }}
        breakpoints={{
          0: { slidesPerView: 1 },
          640: { slidesPerView: 1.3 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
        modules={[EffectCoverflow, Pagination, Autoplay]}
        className="mySwiper"
      >
        {reviews.map((reviewsData) => (
          <SwiperSlide key={reviewsData.id}>
            <TestimonialCard reviewsData={reviewsData}></TestimonialCard>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default TestimonialsSlider;
