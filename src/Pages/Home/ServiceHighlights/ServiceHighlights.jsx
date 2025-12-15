import React from "react";
import parcelTracking from "../../../assets/live-tracking.png";
import deliveryBoy from "../../../assets/safe-delivery.png";

const data = [
  {
    icon: parcelTracking,
    title: "Live Parcel Tracking",
    description:
      "Stay updated in real-time with our live parcel tracking feature. From pick-up to delivery, monitor your shipments journey and get instant status updates for complete peace of mind.",
  },
  {
    icon: deliveryBoy,
    title: "100% Safe Delivery",
    description:
      "We ensure your parcels are handled with the utmost care and delivered securely to their destination. Our reliable process guarantees safe and damage-free delivery every time.",
  },
  {
    icon: deliveryBoy,
    title: "24/7 Call Center Support",
    description:
      "Our dedicated support team is available around the clock to assist you with any questions, updates, or delivery concerns—anytime you need us.",
  },
];

const ServiceHighlights = () => {
  return (
    <section className="md:px-8 lg:px-22 mt-24">
      <div className="py-20 border-y-2 border-dotted border-gray-400 grid grid-cols-1 gap-6">
        {data.map((d, index) => (
          <div
            key={index}
            className="p-8 rounded-3xl bg-white shadow-sm hover:shadow-xl transition-shadow duration-300 ease-in-out"
          >
            <div className="flex flex-col md:flex-row items-center gap-12">
              <figure className="md:pr-12 md:border-r md:border-dotted md:border-gray-300">
                <img src={d.icon} alt={d.title} className="max-w-[150px]" />
              </figure>
              <div>
                <h2 className="text-2xl text-secondary font-bold">{d.title}</h2>
                <p className="text-neutral font-medium text-justify mt-4">
                  {d.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ServiceHighlights;
