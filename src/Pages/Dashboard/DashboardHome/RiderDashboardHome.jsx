import { useQuery } from "@tanstack/react-query";
import React from "react";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";

const RiderDashboardHome = () => {
  const axiosSecure = useAxiosSecure();

  const { data } = useQuery({
    queryKey: [],
    queryFn: async () => {
      const res = await axiosSecure.get("/riders/delivery-per-day");
      return res.data;
    },
  });

  return (
    <div>
      <h2 className="text-3xl font-extrabold text-secondary mb-8 flex items-center gap-3">
        Rider Dashing
      </h2>
    </div>
  );
};

export default RiderDashboardHome;
