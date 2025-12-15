import React from "react";
import useAuth from "../../../Hooks/useAuth";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import { useQuery } from "@tanstack/react-query";

const CompletedDeliveries = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const { data: parcels = [] } = useQuery({
    queryKey: ["parcels", user.email, "driver_assigned"],
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/parcels/rider?riderEmail=${user?.email}&deliveryStatus=parcel_delivered`
      );
      return res.data;
    },
  });

  const calculatePayment = (parcel) => {
    if (parcel.senderDistrict === parcel.receiverDistrict) {
      return parcel.cost * 0.8;
    } else {
      return parcel.cost * 0.6;
    }
  };

  return (
    <div>
      <h2 className="text-3xl font-extrabold text-secondary mb-8 flex items-center gap-3">
        Completed Deliveries:
        <span className=" text-amber-700">{parcels.length}</span>
      </h2>

      <div className="overflow-x-auto shadow-md bg-white">
        <table className="table table-zebra">
          <thead className="bg-primary/80 text-lg">
            <tr>
              <th>#</th>
              <th>Parcel</th>
              <th>Created</th>
              <th>Pickup District</th>
              <th>Cost</th>
              <th>Payout</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {parcels.map((parcel, index) => (
              <tr key={parcel._id} className="hover:bg-gray-100 transition">
                <th>{index + 1}</th>
                <td className="font-semibold text-gray-800">
                  {parcel?.parcelName}
                </td>
                <td>{new Date(parcel?.createdAt).toLocaleDateString()}</td>
                <td>{parcel?.senderDistrict}</td>
                <td className="text-blue-600 font-bold">${parcel?.cost}</td>
                <td className="text-blue-600 font-bold">
                  ${calculatePayment(parcel)}
                </td>
                <td className="text-center">
                  <button className="btn btn-sm bg-primary font-bold rounded-full px-4 flex items-center gap-2 shadow">
                    Cash out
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

export default CompletedDeliveries;
