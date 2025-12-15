import { useForm, useWatch } from "react-hook-form";
import { FaRegCircle, FaDotCircle } from "react-icons/fa";
import { useLoaderData, useNavigate } from "react-router";
import useAuth from "../../Hooks/useAuth";
import Swal from "sweetalert2";
import useAxiosSecure from "../../Hooks/useAxiosSecure";

const SendParcel = () => {
  const {
    register,
    handleSubmit,
    // watch,
    control,
    reset,
    // formState: { errors },
  } = useForm();

  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const navigate = useNavigate();

  const serviceCenters = useLoaderData();
  const regionsDuplicate = serviceCenters.map((c) => c.region);
  const regions = [...new Set(regionsDuplicate)];
  const senderRegion = useWatch({ control, name: "senderRegion" }); // best practice
  const receiverRegion = useWatch({ control, name: "receiverRegion" });
  //   const senderRegion = watch("senderRegion"); // alternative

  const districtsByRegion = (region) => {
    const regionDistricts = serviceCenters.filter((c) => c.region === region);
    const districts = regionDistricts.map((d) => d.district);
    return districts;
  };

  //   handle data
  const handleSendParcel = (data) => {
    const isDocument = data.parcelType === "document";
    const isSameDistricts = data.senderDistrict === data.receiverDistrict;
    const parcelWeight = parseFloat(data.parcelWeight);

    let cost = 0;

    if (isDocument) {
      cost = isSameDistricts ? 60 : 80;
    } else {
      if (parcelWeight < 3) {
        cost = isSameDistricts ? 110 : 150;
      } else {
        const minCharge = isSameDistricts ? 110 : 150;
        const extraWeight = parcelWeight - 3;
        const extraCharge = isSameDistricts
          ? extraWeight * 40
          : extraWeight * 40 + 40;

        cost = minCharge + extraCharge;
      }
    }

    data.cost = cost;

    Swal.fire({
      title: "Agree with the cost?",
      text: `You have to pay ${cost} taka.`,
      icon: "question",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Confirm and continue",
    }).then((result) => {
      if (result.isConfirmed) {
        // save the parcel info to the database
        axiosSecure.post("/parcels", data).then((res) => {
          console.log("after saving parcel", res.data);
          if (res.data.insertedId) {
            reset();
            Swal.fire({
              position: "center",
              icon: "success",
              title: "Your parcel order request has been booked.",
              showConfirmButton: false,
              timer: 1500,
            });
            setTimeout(() => {
              navigate("/dashboard/my-parcels");
            }, 2000);
          }
        });
      }
    });
  };

  return (
    <div className="py-16 px-8 lg:p-22 rounded-4xl bg-white min-h-screen">
      {/* Header */}
      <div className="mb-14">
        <h1 className="text-3xl md:text-4xl lg:text-5xl text-secondary font-extrabold text-left">
          Send A Parcel
        </h1>
        <p className="text-2xl text-secondary font-extrabold mt-12">
          Enter your parcel details
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(handleSendParcel)}>
        {/* Parcel type */}
        <div className="flex items-center gap-10 mb-7 pt-10 border-t border-gray-300">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              value="document"
              {...register("parcelType")}
              className="radio radio-success"
              defaultChecked
            />
            <span className="font-semibold text-secondary">Document</span>
          </label>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              value="non-document"
              {...register("parcelType")}
              className="radio radio-success"
            />
            <span className="font-semibold text-secondary">Non-Document</span>
          </label>
        </div>

        {/* Parcel Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-10 pb-10 inter border-b border-gray-300">
          <div>
            <label className="label text-sm font-medium text-black">
              Parcel Name
            </label>
            <input
              type="text"
              {...register("parcelName")}
              className="input w-full outline-none focus:border-2 focus:border-primary"
              placeholder="Parcel Name"
              required
            />
          </div>

          <div>
            <label className="label text-sm font-medium text-black">
              Parcel Weight (KG)
            </label>
            <input
              type="number"
              {...register("parcelWeight")}
              className="input w-full outline-none focus:border-2 focus:border-primary"
              placeholder="Parcel Weight (KG)"
              required
            />
          </div>
        </div>

        {/* Sender & Receiver Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 md:gap-10">
          {/* Sender */}
          <div>
            <h2 className="text-xl text-secondary font-bold mb-4">
              Sender Details
            </h2>

            {/* sender name */}
            <label className="label text-sm text-black font-medium inter">
              Sender Name
            </label>
            <input
              type="text"
              {...register("senderName")}
              defaultValue={user?.displayName}
              className="input w-full outline-none focus:border-2 focus:border-primary"
              placeholder="Sender Name"
            />

            {/* sender email */}
            <label className="label text-sm text-black font-medium inter mt-4">
              Sender Email
            </label>
            <input
              type="email"
              {...register("senderEmail")}
              defaultValue={user?.email}
              className="input w-full outline-none focus:border-2 focus:border-primary"
              placeholder="Sender Email"
            />

            {/* sender phone */}
            <label className="label text-sm text-black font-medium inter mt-4">
              Sender Phone No
            </label>
            <input
              type="text"
              {...register("senderPhone")}
              className="input w-full outline-none focus:border-2 focus:border-primary"
              placeholder="Sender Phone No"
            />

            {/* sender region */}
            <label className="label text-sm text-black font-medium inter mt-4">
              Sender Region
            </label>
            <select
              defaultValue="Select Sender Region"
              {...register("senderRegion")}
              className="select w-full outline-none focus:border-2 focus:border-primary"
            >
              <option disabled={true}>Select Sender Region</option>
              {regions.map((r, index) => (
                <option key={index} value={r}>
                  {r}
                </option>
              ))}
            </select>

            {/* sender district */}
            <label className="label text-sm text-black font-medium inter mt-4">
              Sender District
            </label>
            <select
              defaultValue="Select Sender District"
              {...register("senderDistrict")}
              className="select w-full outline-none focus:border-2 focus:border-primary"
            >
              <option disabled={true}>Select Sender District</option>
              {districtsByRegion(senderRegion).map((d, index) => (
                <option key={index} value={d}>
                  {d}
                </option>
              ))}
            </select>

            {/* sender address */}
            <label className="label text-sm text-black font-medium inter mt-4">
              Sender Address
            </label>
            <input
              type="text"
              {...register("senderAddress")}
              className="input w-full outline-none focus:border-2 focus:border-primary"
              placeholder="Address"
            />

            {/* sender about */}
            <label className="label text-sm text-black font-medium inter mt-4">
              Pickup Instruction
            </label>
            <textarea
              {...register("pickupInstruction")}
              className="textarea w-full outline-none focus:border-2 focus:border-primary"
              placeholder="Pickup Instruction"
            ></textarea>
          </div>

          {/* Receiver */}
          <div>
            <h2 className="text-xl text-secondary font-bold mb-4">
              Receiver Details
            </h2>

            {/* receiver name */}
            <label className="label text-sm text-black font-medium inter">
              Receiver Name
            </label>
            <input
              type="text"
              {...register("receiverName")}
              className="input w-full outline-none focus:border-2 focus:border-primary"
              placeholder="Receiver Name"
            />

            {/* receiver email */}
            <label className="label text-sm text-black font-medium inter mt-4">
              Receiver Email
            </label>
            <input
              type="email"
              {...register("receiverEmail")}
              className="input w-full outline-none focus:border-2 focus:border-primary"
              placeholder="Receiver Email"
            />

            {/* receiver Contact number */}
            <label className="label text-sm text-black font-medium inter mt-4">
              Receiver Contact No
            </label>
            <input
              type="text"
              {...register("receiverPhone")}
              className="input w-full outline-none focus:border-2 focus:border-primary"
              placeholder="Receiver Contact No"
            />

            {/* receiver district */}
            <label className="label text-sm text-black font-medium inter mt-4">
              Receiver Region
            </label>
            <select
              defaultValue="Select Receiver Region"
              {...register("receiverRegion")}
              className="select w-full outline-none focus:border-2 focus:border-primary"
            >
              <option disabled={true}>Select Receiver Region</option>
              {regions.map((r, index) => (
                <option key={index} value={r}>
                  {r}
                </option>
              ))}
            </select>

            {/* receiver district */}
            <label className="label text-sm text-black font-medium inter mt-4">
              Receiver District
            </label>
            <select
              defaultValue="Select Receiver District"
              {...register("receiverDistrict")}
              className="select w-full outline-none focus:border-2 focus:border-primary"
            >
              <option disabled={true}>Select Receiver District</option>
              {districtsByRegion(receiverRegion).map((d, index) => (
                <option key={index} value={d}>
                  {d}
                </option>
              ))}
            </select>

            {/* receiver address */}
            <label className="label text-sm text-black font-medium inter mt-4">
              Receiver Address
            </label>
            <input
              type="text"
              {...register("receiverAddress")}
              className="input w-full outline-none focus:border-2 focus:border-primary"
              placeholder="Address"
            />

            {/* receiver about */}
            <label className="label text-sm text-black font-medium inter mt-4">
              Delivery Instruction
            </label>
            <textarea
              {...register("deliveryInstruction")}
              className="textarea w-full outline-none focus:border-2 focus:border-primary"
              placeholder="Delivery Instruction"
            ></textarea>
          </div>
        </div>

        {/* Submit Button */}
        <div className="inter mb-16">
          <p className="my-16 text-sm">
            <span className="text-red-500">*</span> Pickup Time 4pm–7pm Approx.
          </p>

          <button
            type="submit"
            className="btn bg-primary text-black font-medium hover:opacity-90 rounded-md px-8"
          >
            Proceed to Confirm Booking
          </button>
        </div>
      </form>
    </div>
  );
};

export default SendParcel;
