import React from "react";
import service from "../../../assets/service.png";

const baseItem = [
  {
    image: service,
    title: "Express  & Standard Delivery",
    description:
      "We deliver parcels within 24–72 hours in Dhaka, Chittagong, Sylhet, Khulna, and Rajshahi.  Express delivery available in Dhaka within 4–6 hours from pick-up to drop-off.",
  },
  {
    image: service,
    title: "Nationwide Delivery",
    description:
      "We deliver parcels nationwide with home delivery in every district, ensuring your products reach customers within 48–72 hours.",
  },
  {
    image: service,
    title: "Fulfillment Solution",
    description:
      "We also offer customized service with inventory management support, online order processing, packaging, and after sales support.",
  },
  {
    image: service,
    title: "Cash on Home Delivery",
    description:
      "100% cash on delivery anywhere in Bangladesh with guaranteed safety of your product.",
  },
  {
    image: service,
    title: "Corporate Service / Contract In Logistics",
    description:
      "Customized corporate services which includes warehouse and inventory management support.",
  },
  {
    image: service,
    title: "Parcel Return",
    description:
      "Through our reverse logistics facility we allow end customers to return or exchange their products with online business merchants.",
  },
];

const OurService = () => {
  return (
    <section className="bg-secondary rounded-4xl py-16 px-8 lg:p-22 mb-24">
      {/* header section */}
      <div className="text-center mb-8">
        <h1 className="text-4xl font-extrabold text-white">Our Services</h1>
        <p className="text-[#DADADA] font-medium mt-4 max-w-2xl mx-auto">
          Enjoy fast, reliable parcel delivery with real-time tracking and zero
          hassle. From personal packages to business shipments — we deliver on
          time, every time.
        </p>
      </div>

      {/* grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {baseItem.map((item, index) => (
          <div
            key={index}
            className="py-8 px-6 rounded-3xl shadow-sm bg-white hover:bg-primary hover:scale-y-105 transition-transform duration-300 ease-in-out"
          >
            <figure className="flex justify-center items-center">
              <img
                src={item.image}
                alt={item.title}
                className="p-4 bg-gradient-to-r from-[#EEEDFC] to-[#EEEDFC] rounded-full"
              />
            </figure>
            <div className="text-center">
              <h2 className="text-xl font-bold text-secondary my-4">
                {item.title}
              </h2>
              <p className="text-neutral font-medium">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default OurService;
