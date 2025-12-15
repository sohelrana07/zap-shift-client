import { useQuery } from "@tanstack/react-query";
import React from "react";
import useAuth from "../../../Hooks/useAuth";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import { FaEye } from "react-icons/fa";

const PaymentHistory = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const { data: payments = [] } = useQuery({
    queryKey: ["payments", user.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/payments?email=${user?.email}`);
      return res.data;
    },
  });

  return (
    <div className="bg-gray-50 min-h-screen p-6 md:p-10">
      <h3 className="text-3xl font-bold text-secondary mb-6">
        Payment History:{" "}
        <span className="text-amber-700">{payments.length}</span>
      </h3>

      <div className="overflow-x-auto border border-gray-300 shadow-sm bg-white p-4">
        <table className="table w-full">
          {/* head */}
          <thead className="bg-gray-100 text-gray-600 uppercase text-sm">
            <tr>
              <th>#</th>
              <th>Recipient Info</th>
              <th>Payment Info</th>
              <th>Paid Time</th>
              <th>Transaction Number</th>
              <th>Action</th>
            </tr>
          </thead>

          {/* body */}
          <tbody>
            {payments.map((payment, index) => (
              <tr
                key={payment._id}
                className={index % 2 === 0 ? "bg-white" : "bg-gray-50"}
              >
                <th className="py-3">{index + 1}</th>

                {/* Recipient Info */}
                <td className="py-3 text-sm">
                  <p className="font-semibold">{payment?.parcelName}</p>
                  <p>{payment?.recipientAddress}</p>
                  <p className="text-gray-500">{payment?.recipientPhone}</p>
                </td>

                {/* Payment Info */}
                <td>
                  $ {payment.amount}{" "}
                  <span className="text-green-600 font-medium">(Paid)</span>
                </td>

                {/* Paid Time */}
                <td>{new Date(payment.paidAt).toLocaleDateString()}</td>

                {/* transactionId */}
                <td className="font-semibold">{payment?.transactionId}</td>

                {/* Action */}
                <td className="text-center">
                  <button className="btn btn-sm bg-gray-100 hover:bg-gray-200 text-gray-700 border-none flex items-center gap-2">
                    <FaEye /> View
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PaymentHistory;
