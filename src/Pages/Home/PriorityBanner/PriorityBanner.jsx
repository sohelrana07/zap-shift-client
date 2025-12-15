import React from "react";
import merchantImg from "../../../assets/location-merchant.png";
import merchantBg from "../../../assets/be-a-merchant-bg.png";

const PriorityBanner = () => {
  return (
    <section className="relative flex flex-col lg:flex-row justify-between items-center gap-8 bg-secondary py-16 px-8 lg:p-22 mt-24 rounded-4xl">
      {/* bg */}
      <figure className="absolute top-0">
        <img src={merchantBg} alt="" />
      </figure>
      {/* content */}
      <div>
        <h1 className="text-2xl md:text-4xl font-bold md:font-extrabold text-white max-w-2xl">
          Merchant and Customer Satisfaction is Our First Priority
        </h1>
        <p className="text-[#DADADA] mt-5 mb-9 text-sm md:text-base text-justify max-w-lg">
          We offer the lowest delivery charge with the highest value along with
          100% safety of your product. Pathao courier delivers your parcels in
          every corner of Bangladesh right on time.
        </p>
        {/* button */}
        <div className="flex flex-col md:flex-row items-center gap-4">
          <button className="btn bg-primary border-0 shadow-none rounded-full md:text-xl font-semibold md:font-bold">
            Become a Merchant
          </button>
          <button className="btn btn-outline border-primary hover:bg-primary hover:text-black text-primary rounded-full md:text-xl font-semibold md:font-bold">
            Earn with ZapShift Courier
          </button>
        </div>
      </div>
      <div>
        <img src={merchantImg} alt="" />
      </div>
    </section>
  );
};

export default PriorityBanner;
