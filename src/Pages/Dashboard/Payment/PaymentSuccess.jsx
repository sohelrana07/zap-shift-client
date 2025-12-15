import React, { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { MdCheckCircle } from "react-icons/md";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";

const PaymentSuccess = () => {
  const [searchParams] = useSearchParams();
  const [paymentInfo, setPaymentInfo] = useState({});
  const sessionId = searchParams.get("session_id");
  const axiosSecure = useAxiosSecure();

  // console.log(sessionId);

  useEffect(() => {
    if (sessionId) {
      axiosSecure
        .patch(`/payment-success?session_id=${sessionId}`)
        .then((res) => {
          console.log(res.data);
          setPaymentInfo({
            transactionId: res.data.transactionId,
            trackingId: res.data.trackingId,
          });
        });
    }
  }, [sessionId, axiosSecure]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-[#caeb66]/40 via-[#caeb66]/30 to-[#caeb66]/20 px-4 text-center">
      {/* Success Icon */}
      <MdCheckCircle className="text-9xl text-green-500 mb-6 animate-bounce" />

      {/* Heading */}
      <h2 className="text-4xl md:text-5xl font-bold text-green-500 mb-4">
        Payment Successful!
      </h2>

      <p className="text-green-500 font-medium text-lg md:text-xl mb-8">
        Your TransactionId: {paymentInfo.transactionId}
      </p>

      <p className="text-green-500 font-medium text-lg md:text-xl mb-8">
        Your TrackingId: {paymentInfo.trackingId}
      </p>

      {/* Button */}
      <Link
        to="/dashboard/my-parcels"
        className="btn btn-lg bg-green-700 text-white hover:bg-black hover:text-primary transition-all duration-300"
      >
        Back to Parcels
      </Link>
    </div>
  );
};

export default PaymentSuccess;
