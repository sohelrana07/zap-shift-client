import { useQuery } from "@tanstack/react-query";
import React, { useRef, useState } from "react";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import Swal from "sweetalert2";
import { FaSearch } from "react-icons/fa";

const AssignRiders = () => {
  const axiosSecure = useAxiosSecure();
  const [selectedParcel, setSelectedParcel] = useState();
  const riderRef = useRef();

  const { data: parcels = [], refetch: parcelsRefetch } = useQuery({
    queryKey: ["parcels", "pending-pickup"],
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/parcels?deliveryStatus=pending-pickup`
      );
      return res.data;
    },
  });

  //   todo: invalidate query after assigning a rider
  const { data: riders = [] } = useQuery({
    queryKey: ["riders", selectedParcel?.senderDistrict, "available"],
    enabled: !!selectedParcel,
    queryFn: async () => {
      const res = await axiosSecure.get(
        `/riders?status=approved&district=${selectedParcel.senderDistrict}&workStatus=available`
      );
      return res.data;
    },
  });

  // open modal
  const handleOpenModal = (parcel) => {
    setSelectedParcel(parcel);
    riderRef.current.showModal();
  };

  //   handle operation
  const handleAssignRider = (rider) => {
    const riderAssignInfo = {
      riderId: rider._id,
      riderEmail: rider.email,
      riderName: rider.name,
      parcelId: selectedParcel._id,
      trackingId: selectedParcel.trackingId,
    };

    axiosSecure
      .patch(`/parcels/${selectedParcel._id}`, riderAssignInfo)
      .then((res) => {
        if (res.data.modifiedCount) {
          riderRef.current.close();
          parcelsRefetch();

          Swal.fire({
            position: "center",
            icon: "success",
            title: `Rider has been assigned.`,
            showConfirmButton: false,
            timer: 1500,
          });
        }
      });
  };

  return (
    <div className="p-6 md:p-10 bg-gray-50 min-h-screen">
      <h2 className="text-3xl font-extrabold text-secondary mb-8 flex items-center gap-3">
        Assign Riders:
        <span className=" text-amber-700">{parcels.length}</span>
      </h2>

      <div className="overflow-x-auto shadow-md bg-white">
        <table className="table table-zebra">
          <thead className="bg-primary/80 text-lg">
            <tr>
              <th>#</th>
              <th>Parcel</th>
              <th>Cost</th>
              <th>Created</th>
              <th>Pickup District</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>

          <tbody>
            {parcels.map((parcel, index) => (
              <tr key={parcel._id} className="hover:bg-gray-100 transition">
                <th>{index + 1}</th>
                <td className="font-semibold text-gray-800">
                  {parcel?.parcelName}
                </td>
                <td className="text-blue-600 font-bold">${parcel?.cost}</td>
                <td>{new Date(parcel?.createdAt).toLocaleDateString()}</td>
                <td>{parcel?.senderDistrict}</td>
                <td className="text-center">
                  <button
                    onClick={() => handleOpenModal(parcel)}
                    className="btn btn-sm bg-primary font-bold rounded-full px-4 flex items-center gap-2 shadow"
                  >
                    <FaSearch /> Find Riders
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      <dialog ref={riderRef} className="modal modal-bottom sm:modal-middle">
        <div className="modal-box rounded-2xl">
          <h3 className="font-bold text-2xl mb-4">
            Available Riders: {riders?.length}
          </h3>

          <div className="overflow-x-auto shadow">
            <table className="table table-zebra">
              <thead className="bg-secondary text-white">
                <tr>
                  <th>#</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Assign</th>
                </tr>
              </thead>
              <tbody>
                {riders.map((rider, index) => (
                  <tr key={rider._id}>
                    <th>{index + 1}</th>
                    <td className="font-semibold">{rider?.name}</td>
                    <td>{rider?.email}</td>
                    <td>
                      <button
                        onClick={() => handleAssignRider(rider)}
                        className="btn btn-sm btn-secondary text-white rounded-full"
                      >
                        Assign
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="modal-action">
            <form method="dialog">
              <button className="btn btn-sm">Close</button>
            </form>
          </div>
        </div>
      </dialog>
    </div>
  );
};

export default AssignRiders;
