import React from "react";
import { FaQuoteLeft } from "react-icons/fa";

const TestimonialCard = ({ reviewsData }) => {
  const { userName, ratings, review, user_photoURL, date } = reviewsData;

  return (
    <article className="max-w-md mx-auto">
      <div className="card bg-white shadow-sm rounded-2xl p-6 border border-gray-100">
        {/* icon */}
        <FaQuoteLeft className="text-primary text-2xl mb-3" />

        {/* Review Text */}
        <p className="text-sm leading-relaxed">{review}</p>

        {/* Divider */}
        <hr className="my-4 border-t-2 border-dotted border-gray-300" />

        {/* Profile */}
        <div className="flex items-center gap-3">
          <img
            src={user_photoURL}
            alt={userName}
            className="w-10 h-10 rounded-full object-cover"
          />

          <div>
            <h4 className="text-sm font-semibold text-teal-900">{userName}</h4>
            <p className="text-xs text-gray-500">
              {ratings} ★ — {new Date(date).toDateString()}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
};

export default TestimonialCard;
