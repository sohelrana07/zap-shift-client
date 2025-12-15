import { useForm, useWatch } from "react-hook-form";
import useAuth from "../../Hooks/useAuth";
import useAxiosSecure from "../../Hooks/useAxiosSecure";
import Swal from "sweetalert2";
import { useLoaderData } from "react-router";
import riderImg from "../../assets/agent-pending.png";

const Rider = () => {
  const {
    register,
    handleSubmit,
    control,
    // formState: { errors },
    reset,
  } = useForm();

  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();

  const serviceCenters = useLoaderData();
  const regionsDuplicate = serviceCenters.map((c) => c.region);
  const regions = [...new Set(regionsDuplicate)];
  const riderRegion = useWatch({ control, name: "region" });

  const districtsByRegion = (region) => {
    const regionDistricts = serviceCenters.filter((c) => c.region === region);
    const districts = regionDistricts.map((d) => d.district);
    return districts;
  };

  //   handle data
  const handleRiderApplication = (data) => {
    console.log(data);

    axiosSecure.post("/riders", data).then((res) => {
      if (res.data.insertedId) {
        Swal.fire({
          position: "center",
          icon: "success",
          title:
            "Your application has been submitted. We will review to you in 10 days.",
          showConfirmButton: false,
          timer: 2000,
        });
        reset();
      }
    });
  };

  return (
    <div className="py-16 px-6 lg:p-22 bg-white rounded-4xl min-h-screen">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl md:text-5xl font-extrabold text-secondary">
          Be a Rider
        </h1>
        <p className="text-base text-neutral mt-4 max-w-2xl">
          Enjoy fast, reliable parcel delivery with real-time tracking and zero
          hassle. From personal packages to business shipments — we deliver on
          time, every time.
        </p>
      </div>

      <h2 className="text-3xl font-extrabold text-secondary pt-10 pb-6 border-t border-gray-300">
        Tell us about yourself
      </h2>

      {/* Form + Image */}
      <div className="flex flex-col-reverse lg:flex-row justify-between items-center gap-12 inter">
        {/* Form */}
        <form
          onSubmit={handleSubmit(handleRiderApplication)}
          className="w-full max-w-2xl"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Left */}
            <div>
              <label className="label text-sm font-medium text-black">
                Your Name
              </label>
              <input
                type="text"
                {...register("name")}
                defaultValue={user?.displayName}
                className="input w-full outline-none focus:border-2 focus:border-primary"
                placeholder="Your Name"
                // readOnly
              />

              {/* email */}
              <label className="label text-sm font-medium text-black mt-4">
                Your Email
              </label>
              <input
                type="email"
                {...register("email")}
                defaultValue={user?.email}
                className="input w-full outline-none focus:border-2 focus:border-primary"
                placeholder="Your Email"
                // readOnly
              />

              {/* Driving License */}
              <label className="label text-sm font-medium text-black mt-4">
                Driving License Number
              </label>
              <input
                type="text"
                {...register("license")}
                className="input w-full outline-none focus:border-2 focus:border-primary"
                placeholder="Driving License Number"
              />

              {/* your region */}
              <label className="label text-sm text-black font-medium mt-4">
                Your Region
              </label>
              <select
                defaultValue="Select Your Region"
                {...register("region")}
                className="select w-full outline-none focus:border-2 focus:border-primary"
              >
                <option disabled={true}>Select Your Region</option>
                {regions.map((r, index) => (
                  <option key={index} value={r}>
                    {r}
                  </option>
                ))}
              </select>

              {/* your district */}
              <label className="label text-sm text-black font-medium mt-4">
                Your District
              </label>
              <select
                defaultValue="Select Your District"
                {...register("district")}
                className="select w-full outline-none focus:border-2 focus:border-primary"
              >
                <option disabled={true}>Select Your District</option>
                {districtsByRegion(riderRegion).map((d, index) => (
                  <option key={index} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            {/* Right */}
            <div>
              {/* contact */}
              <label className="label text-sm font-medium text-black">
                Your Age
              </label>
              <input
                type="text"
                {...register("age")}
                className="input w-full outline-none focus:border-2 focus:border-primary"
                placeholder="Your age"
              />

              {/* nid */}
              <label className="label text-sm font-medium text-black mt-4">
                NID No
              </label>
              <input
                type="text"
                {...register("nidNumber")}
                className="input w-full outline-none focus:border-2 focus:border-primary"
                placeholder="NID"
              />

              {/* phone number */}
              <label className="label text-sm font-medium text-black mt-4">
                Phone Number
              </label>
              <input
                type="text"
                {...register("phoneNumber")}
                className="input w-full outline-none focus:border-2 focus:border-primary"
                placeholder="Phone Number"
              />

              {/* Bike brand model */}
              <label className="label text-sm font-medium text-black mt-4">
                Bike Brand Model and Year
              </label>
              <input
                type="text"
                {...register("brandModel")}
                className="input w-full outline-none focus:border-2 focus:border-primary"
                placeholder="Bike Brand Model and Year"
              />

              {/* Bike number */}
              <label className="label text-sm font-medium text-black mt-4">
                Bike Registration Number
              </label>
              <input
                type="text"
                {...register("registrationNumber")}
                className="input w-full outline-none focus:border-2 focus:border-primary"
                placeholder="Bike Registration Number"
              />
            </div>
          </div>

          {/* Warehouse dropdown */}
          <div className="mt-6">
            <label className="label text-sm font-medium text-black">
              Which wire-house you want to work?
            </label>

            <select
              defaultValue="Select wire-house"
              {...register("others")}
              className="select w-full outline-none focus:border-2 focus:border-primary"
            >
              <option disabled>Select wire-house</option>
            </select>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="btn bg-primary w-full mt-6 text-black border-none text-base font-semibold hover:opacity-90 rounded-md"
          >
            Apply Now
          </button>
        </form>

        {/* Image */}
        <div className="flex justify-center">
          <img src={riderImg} alt="" className="w-72 md:w-96 drop-shadow-lg" />
        </div>
      </div>
    </div>
  );
};

export default Rider;
