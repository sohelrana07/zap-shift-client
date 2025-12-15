import { useQuery } from "@tanstack/react-query";
import React from "react";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import { FaUserCheck, FaTrashAlt, FaEye } from "react-icons/fa";
import { IoPersonRemove } from "react-icons/io5";
import Swal from "sweetalert2";

const ApproveRiders = () => {
  const axiosSecure = useAxiosSecure();

  const { refetch, data: riders = [] } = useQuery({
    queryKey: ["riders", "pending"],
    queryFn: async () => {
      const res = await axiosSecure.get("/riders");
      return res.data;
    },
  });

  // Rider status
  const updateRiderStatus = (rider, status) => {
    const updateInfo = {
      status: status,
      email: rider.email,
    };

    axiosSecure.patch(`/riders/${rider._id}`, updateInfo).then((res) => {
      console.log(res.data);
      if (res.data.modifiedCount) {
        Swal.fire({
          position: "center",
          icon: "success",
          title: `Rider status is set to ${status}`,
          showConfirmButton: false,
          timer: 1500,
        });
        refetch();
      }
    });
  };

  // handle approve rider
  const handleApproval = (rider) => {
    updateRiderStatus(rider, "approved");
  };

  // handle rejected rider
  const handleRejection = (rider) => {
    updateRiderStatus(rider, "Rejected");
  };

  return (
    <div className="p-8 bg-white">
      <h3 className="text-3xl font-bold text-secondary mb-8 tracking-tight">
        Approve Riders:{" "}
        <span className="text-amber-700 drop-shadow-sm">{riders.length}</span>
      </h3>

      <div
        className="
      overflow-x-auto 
      backdrop-blur-xl 
      bg-white/70 
      border border-gray-200
      "
      >
        <table className="w-full border-separate border-spacing-y-2">
          <thead>
            <tr className="text-gray-700 text-sm font-semibold uppercase">
              <th className="py-4 px-6 text-left">#</th>
              <th className="text-left px-2">Name</th>
              <th className="text-left px-2">Email</th>
              <th className="text-left px-2">District</th>
              <th className="text-left px-2">Application Status</th>
              <th className="text-left px-2">Work Status</th>
              <th className="text-center px-2 ">Actions</th>
            </tr>
          </thead>

          <tbody>
            {riders.map((rider, index) => (
              <tr
                key={rider._id}
                className="
                bg-white 
                hover:bg-gray-50 
                transition-all duration-300 
                shadow-sm 
                hover:shadow-xl 
                border border-gray-100 
                hover:-translate-y-1
              "
              >
                <td className="py-5 px-6 font-semibold text-gray-800">
                  {index + 1}
                </td>

                <td className="px-2 font-medium text-sm text-gray-800">
                  {rider.name.split(0,1).join(' ')}
                </td>

                <td className="px-2 text-gray-600 text-sm">{rider.email}</td>

                <td className="px-2 text-gray-600 text-sm">{rider.district}</td>

                <td className="px-2">
                  <span
                    className={` px-3 py-1 text-xs font-semibold 
                    rounded-full 
                    bg-amber-100 ${
                      rider.status === "approved"
                        ? "text-green-500"
                        : " text-amber-700"
                    }
                    shadow-sm`}
                  >
                    {rider.status}
                  </span>
                </td>

                <td className="px-2">
                  <span
                    className=" px-2 text-sm font-semibold 
                    "
                  >
                    {rider.workStatus}
                  </span>
                </td>

                <td className="px-6 py-4 flex justify-center gap-3">
                  <button
                    className="
              btn btn-sm
                    bg-green-50
                    hover:bg-green-100 
                    hover:shadow-lg 
                    transition-all 
                    border border-green-200
                    cursor-pointer
                  "
                  >
                    <FaEye size={16} />
                  </button>

                  <button
                    onClick={() => handleApproval(rider)}
                    className="
                  btn btn-sm
                    bg-green-50 text-green-700
                    hover:bg-green-100 
                    hover:shadow-lg 
                    transition-all 
                    border border-green-200
                    cursor-pointer
                  "
                  >
                    <FaUserCheck size={16} />
                  </button>

                  <button
                    onClick={() => handleRejection(rider)}
                    className="
                    btn btn-sm
                    bg-yellow-50 text-yellow-700
                    hover:bg-yellow-100 
                    hover:shadow-lg 
                    transition-all 
                    border border-yellow-200
                    cursor-pointer
                  "
                  >
                    <IoPersonRemove size={16} />
                  </button>

                  <button
                    className="
                    btn btn-sm
                    bg-red-50 text-red-700
                    hover:bg-red-100 
                    hover:shadow-lg 
                    transition-all 
                    border border-red-200
                    cursor-pointer
                  "
                  >
                    <FaTrashAlt size={16} />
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

export default ApproveRiders;
