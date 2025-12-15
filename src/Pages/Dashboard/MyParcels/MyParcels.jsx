import { useQuery } from "@tanstack/react-query";
import React from "react";
import { FiEdit } from "react-icons/fi";
import { TbListDetails } from "react-icons/tb";
import { FaTrashCan } from "react-icons/fa6";
import useAuth from "../../../Hooks/useAuth";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import Swal from "sweetalert2";
import { Link } from "react-router";

const MyParcels = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const { data: parcels = [], refetch } = useQuery({
    queryKey: ["my-parcels", user?.email],
    queryFn: async () => {
      const res = await axiosSecure.get(`/parcels?email=${user?.email}`);
      return res.data;
    },
  });

  // parcel delete function
  const handleParcelDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        axiosSecure.delete(`/parcels/${id}`).then((res) => {
          if (res.data.deletedCount) {
            refetch();
            Swal.fire({
              title: "Deleted!",
              text: "Your parcel request has been deleted.",
              icon: "success",
            });
          }
        });
      }
    });
  };

  // payment parcel
  const handlePayment = async (parcel) => {
    const parcelInfo = {
      parcelId: parcel._id,
      cost: parcel.cost,
      parcelName: parcel.parcelName,
      senderEmail: parcel.senderEmail,
      trackingId: parcel.trackingId,
    };

    const res = await axiosSecure.post(
      "/payment-checkout-session",
      parcelInfo
    );
    
    // console.log(res.data.url);
    window.location.assign(res.data.url);
  };

  return (
    <div className="p-4 md:p-8 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-bold text-secondary mb-6">
        My Parcels: <span className="text-amber-700">{parcels.length}</span>
      </h2>
      {parcels.length === 0 ? (
        <div className="text-center py-20 text-gray-500">
          No parcels found. Create a new parcel request!
        </div>
      ) : (
        <div className="overflow-x-auto border-b border-gray-200">
          <table className="table-auto w-full border-2 bg-white shadow-lg rounded-t-xl overflow-hidden">
            {/* Table Head */}
            <thead className="bg-[#caeb66]/40">
              <tr>
                <th className="px-4 py-3 text-left">#</th>
                <th className="px-4 py-3 text-left">Parcel Name</th>
                <th className="px-4 py-3 text-left">Cost</th>
                <th className="px-4 py-3 text-left">Payment</th>
                <th className="px-4 py-3 text-left">Delivery Status</th>
                <th className="px-4 py-3 text-left">Tracking Id</th>
                <th className="px-4 py-3 text-left">Actions</th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody>
              {parcels.map((parcel, index) => (
                <tr
                  key={parcel._id}
                  className="hover:bg-[#caeb66]/10 transition-colors duration-200 text-sm"
                >
                  <td className="px-4 py-3">{index + 1}</td>
                  <td className="px-4 py-3 font-medium">{parcel.parcelName}</td>
                  <td className="px-4 py-3">${parcel.cost}</td>
                  <td className="px-4 py-3">
                    {parcel?.paymentStatus === "paid" ? (
                      <span className="text-green-600 font-semibold">Paid</span>
                    ) : (
                      <button
                        onClick={() => handlePayment(parcel)}
                        className="btn btn-sm bg-[#caeb66] text-black hover:bg-black hover:text-[#caeb66] transition-all duration-300"
                      >
                        Pay
                      </button>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    {parcel?.deliveryStatus || (
                      <span className="text-yellow-500 font-medium">
                        Progress
                      </span>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <Link to={`/parcel-track/${parcel.trackingId}`}>
                      {parcel?.trackingId}
                    </Link>
                  </td>
                  <td className="px-4 py-3 flex items-center gap-2">
                    <button
                      title="View details"
                      className="btn btn-square btn-sm bg-[#caeb66]/30 hover:bg-[#caeb66]/60 transition-all duration-200"
                    >
                      <TbListDetails />
                    </button>
                    <button
                      title="Edit"
                      className="btn btn-square btn-sm bg-[#caeb66]/30 hover:bg-[#caeb66]/60 transition-all duration-200"
                    >
                      <FiEdit />
                    </button>
                    <button
                      title="Delete"
                      onClick={() => handleParcelDelete(parcel._id)}
                      className="btn btn-square btn-sm bg-[#caeb66]/30 hover:bg-red-500/60 transition-all duration-200"
                    >
                      <FaTrashCan />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MyParcels;
