import React from "react";
import { Link } from "react-router";
import { MdCancel } from "react-icons/md";

const PaymentCancelled = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-[#caeb66]/50 via-[#caeb66]/40 to-[#caeb66]/30 px-4 text-center">
      {/* Icon */}
      <MdCancel className="text-8xl md:text-9xl text-error mb-6 animate-pulse" />

      {/* Heading */}
      <h2 className="text-3xl md:text-4xl font-bold text-error mb-4">
        Payment Cancelled!
      </h2>

      {/* Description */}
      <p className="text-error font-semibold text-lg md:text-xl mb-8">
        Your payment could not be completed. Please try again.
      </p>

      {/* Retry Button */}
      <Link
        to="/dashboard/my-parcels"
        className="btn btn-lg bg-red-500 text-white hover:bg-black hover:text-[#caeb66] transition-all duration-300"
      >
        Try Again
      </Link>
    </div>
  );
};

export default PaymentCancelled;
