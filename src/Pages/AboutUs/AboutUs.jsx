import React from "react";
import { GiOnTarget } from "react-icons/gi";
import { IoBookOutline, IoCheckmarkDoneCircleOutline } from "react-icons/io5";
import { LuNotebookPen } from "react-icons/lu";

const AboutUs = () => {
  return (
    <div className="bg-white rounded-4xl py-16 px-8 md:p-20 mb-24">
      {/* header section */}
      <div className="text-left mb-12">
        <h1 className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-secondary">
          About Us
        </h1>
        <p className="text-sm md:text-base text-neutral mt-4 text-justify max-w-2xl">
          Enjoy fast, reliable parcel delivery with real-time tracking and zero
          hassle. From personal packages to business shipments — we deliver on
          time, every time.
        </p>
      </div>
      {/* tab */}
      <div className="tabs tabs-lift">
        <label className="tab">
          <input type="radio" name="my_tabs_4" defaultChecked />
          <IoBookOutline size={20} />
          <span className="font-medium ms-1.5">Story</span>
        </label>
        <div className="tab-content bg-base-100 border-base-300 p-6">
          <p className="md:text-lg text-neutral text-justify">
            We started with a simple promise — to make parcel delivery fast,
            reliable, and stress-free. Over the years, our commitment to
            real-time tracking, efficient logistics, and customer-first service
            has made us a trusted partner for thousands. Whether it's a personal
            gift or a time-sensitive business delivery, we ensure it reaches its
            destination — on time, every time.
          </p>
          <p className="md:text-xl text-neutral text-justify my-4">
            We started with a simple promise — to make parcel delivery fast,
            reliable, and stress-free. Over the years, our commitment to
            real-time tracking, efficient logistics, and customer-first service
            has made us a trusted partner for thousands. Whether it's a personal
            gift or a time-sensitive business delivery, we ensure it reaches its
            destination — on time, every time.
          </p>
          <p className="md:text-xl text-neutral text-justify">
            We started with a simple promise — to make parcel delivery fast,
            reliable, and stress-free. Over the years, our commitment to
            real-time tracking, efficient logistics, and customer-first service
            has made us a trusted partner for thousands. Whether it's a personal
            gift or a time-sensitive business delivery, we ensure it reaches its
            destination — on time, every time.
          </p>
        </div>

        <label className="tab">
          <input type="radio" name="my_tabs_4" />
          <GiOnTarget size={20} />
          <span className="font-medium ms-1.5">Mission</span>
        </label>
        <div className="tab-content bg-base-100 border-base-300 p-6">
          <h3 className="text-lg font-medium text-neutral">
            Data is coming soon!
          </h3>
        </div>

        <label className="tab">
          <input type="radio" name="my_tabs_4" />
          <IoCheckmarkDoneCircleOutline size={20} />
          <span className="font-medium ms-1.5">Success</span>
        </label>
        <div className="tab-content bg-base-100 border-base-300 p-6">
          <h3 className="text-lg font-medium text-neutral">
            Data is coming soon!
          </h3>
        </div>

        <label className="tab">
          <input type="radio" name="my_tabs_4" />
          <LuNotebookPen size={20} />
          <span className="font-medium ms-1.5">Team & Others</span>
        </label>
        <div className="tab-content bg-base-100 border-base-300 p-6">
          <h3 className="text-lg font-medium text-neutral">
            Data is coming soon!
          </h3>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
