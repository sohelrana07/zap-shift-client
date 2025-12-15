import React from "react";
import icon from "../../../assets/bookingIcon.png";

const baseItem = [
  {
    icon: icon,
    title: "Booking Pick & Drop",
    subTitle:
      "From personal packages to business shipments — we deliver on time, every time.",
  },
  {
    icon: icon,
    title: "Cash On Delivery",
    subTitle:
      "From personal packages to business shipments — we deliver on time, every time.",
  },
  {
    icon: icon,
    title: "Delivery Hub",
    subTitle:
      "From personal packages to business shipments — we deliver on time, every time.",
  },
  {
    icon: icon,
    title: "Booking SME & Corporate",
    subTitle:
      "From personal packages to business shipments — we deliver on time, every time.",
  },
];

const HowItWork = () => {
  return (
    <section className="my-24 md:px-8 lg:px-22">
      <h1 className="text-4xl text-secondary font-extrabold mb-8 text-left">
        How it Works
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {baseItem.map((item, index) => (
          <article
            key={index}
            className="p-8 bg-base-100 rounded-3xl shadow-sm hover:shadow-3xl hover:scale-105 transition-transform duration-200 ease-in-out"
          >
            <img src={item?.icon} alt={item?.title} />
            <h3 className="text-xl font-bold text-secondary mt-5">
              {item?.title}
            </h3>
            <p className="mt-3 text-neutral font-medium">{item?.subTitle}</p>
          </article>
        ))}
      </div>
    </section>
  );
};

export default HowItWork;
