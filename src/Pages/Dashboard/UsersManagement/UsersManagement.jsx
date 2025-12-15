import { useQuery } from "@tanstack/react-query";
import React, { useState } from "react";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import { FaUserShield } from "react-icons/fa";
import { FiShieldOff } from "react-icons/fi";
import Swal from "sweetalert2";

const UsersManagement = () => {
  const axiosSecure = useAxiosSecure();
  const [searchText, setSearchText] = useState("");

  const { refetch, data: users = [] } = useQuery({
    queryKey: ["users", searchText],
    queryFn: async () => {
      const res = await axiosSecure.get(`/users?searchText=${searchText}`);
      return res.data;
    },
  });

  //   update user role
  const updateUserRole = (status, user) => {
    const roleInfo = { role: status };

    Swal.fire({
      title: "Are you sure?",
      text: "This action cannot be undone.",
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Continue",
    }).then((result) => {
      if (result.isConfirmed) {
        axiosSecure.patch(`/users/${user._id}/role`, roleInfo).then((res) => {
          if (res.data.modifiedCount) {
            Swal.fire({
              position: "center",
              icon: "success",
              title: `${user.displayName} has been updated to ${status}.`,
              showConfirmButton: false,
              timer: 1500,
            });
            refetch();
          }
        });
      }
    });
  };

  //   Make admin role
  const handleMakeAdmin = (user) => {
    updateUserRole("admin", user);
  };

  //   remove from admin
  const handleRemoveAdmin = (user) => {
    updateUserRole("user", user);
  };

  return (
    <div className="bg-white p-6 shadow-md border border-gray-200">
      <div className="flex justify-between items-center mb-8">
        <h3 className="text-3xl font-bold text-gray-800">
          Approve Riders:{" "}
          <span className="text-amber-700 font-extrabold">{users.length}</span>
        </h3>

        <label className="input outline-none border">
          <svg
            className="h-[1em] opacity-50"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
          >
            <g
              strokeLinejoin="round"
              strokeLinecap="round"
              strokeWidth="2.5"
              fill="none"
              stroke="currentColor"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.3-4.3"></path>
            </g>
          </svg>
          <input
            onChange={(e) => setSearchText(e.target.value)}
            type="search"
            className="grow"
            placeholder="Search"
          />
          {/* <kbd className="kbd kbd-sm">⌘</kbd>
          <kbd className="kbd kbd-sm">K</kbd> */}
        </label>
      </div>

      <div className="overflow-x-auto">
        <table className="table w-full">
          <thead className="bg-gray-100 text-gray-700 font-bold">
            <tr>
              <th className="py-3">#</th>
              <th className="py-3">User</th>
              <th className="py-3">Email</th>
              <th className="py-3">Role</th>
              <th className="py-3">Admin Action</th>
              <th className="py-3">Other Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user, index) => (
              <tr
                key={user._id}
                className="hover:bg-gray-50 transition border-b last:border-none"
              >
                <td className="py-3">{index + 1}</td>

                {/* User with Avatar */}
                <td className="py-3">
                  <div className="flex items-center gap-3">
                    <div className="avatar">
                      <div className="w-12 rounded-lg border">
                        <img src={user.photoURL} alt="avatar" />
                      </div>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-800">
                        {user.displayName}
                      </p>
                      <p className="text-xs text-green-600">Bangladesh</p>
                    </div>
                  </div>
                </td>

                <td className="py-3 text-gray-700">{user.email}</td>

                {/* Role Tag */}
                <td className="py-3">
                  <span
                    className={`px-3 py-1 rounded-full text-sm font-semibold ${
                      user.role === "admin"
                        ? "bg-green-100 text-green-700"
                        : user.role === "rider"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-red-100 text-red-600"
                    }`}
                  >
                    {user.role}
                  </span>
                </td>

                {/* Admin Action Button */}
                <td className="py-3">
                  {user.role === "admin" ? (
                    <button
                      onClick={() => handleRemoveAdmin(user)}
                      className="btn btn-sm btn-outline btn-error flex items-center gap-2"
                    >
                      <FiShieldOff size={18} />
                      Remove
                    </button>
                  ) : (
                    <button
                      onClick={() => handleMakeAdmin(user)}
                      className="btn btn-sm btn-primary text-black flex items-center gap-2"
                    >
                      <FaUserShield size={18} />
                      Make Admin
                    </button>
                  )}
                </td>

                {/* Placeholder for future actions */}
                <td className="py-3">
                  <button className="btn btn-sm btn-outline">Action</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UsersManagement;
