import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { FcGoogle } from "react-icons/fc";
import { Link, useLocation, useNavigate } from "react-router";
import useAuth from "../../../Hooks/useAuth";
import useGoogleLogin from "../../../Hooks/useGoogleLogin";
import { IoEye, IoEyeOff } from "react-icons/io5";
import axios from "axios";
import useAxiosSecure from "../../../Hooks/useAxiosSecure";
import { toast } from "react-toastify";
// import userIcon from "../../../assets/image-upload-icon.png";

const Register = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();
  const { registerUser, updateUserProfile } = useAuth();
  const handleGoogleSignIn = useGoogleLogin();
  const [showPassword, SetShowPassword] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const axiosSecure = useAxiosSecure();

  //   Register user
  const handleRegistration = (data) => {
    const profileImg = data.photo[0];

    registerUser(data.email, data.password)
      .then((result) => {
        console.log(result.user);

        // 1. store the image in form data
        const formData = new FormData();
        formData.append("image", profileImg);
        const image_API_URL = `https://api.imgbb.com/1/upload?key=${
          import.meta.env.VITE_IMG_HOST_KEY
        }`;

        // 2. send the image to store and get the url
        axios
          .post(image_API_URL, formData)
          .then((res) => {
            const photoURL = res.data.data.url;
            console.log("after image upload", photoURL);

            // create user in the database
            const userInfo = {
              email: data.email,
              displayName: data.name,
              photoURL: photoURL,
            };

            axiosSecure
              .post("/users", userInfo)
              .then((res) => {
                if (res.data.insertedId) {
                  console.log("user created in the database");
                }
              })
              .catch((err) => console.log("Error:", err.message));

            // update user profile to firebase
            const userProfile = {
              displayName: data.name,
              photoURL: photoURL,
            };

            updateUserProfile(userProfile)
              .then(() => {
                console.log("Profile updated!");
                toast.success("Register successful");
                reset();
                navigate(location?.state || "/");
              })
              .catch((error) => {
                const errorMessage = error.message;
                console.log("error Message", errorMessage);
              });
          })
          .catch((error) => {
            console.log("Error Message", error);
          });
      })
      .catch((error) => {
        const errorMessage = error.message;
        console.log(errorMessage);
      });
  };

  //   toggle password visibility
  const handlePasswordVisibility = () => {
    SetShowPassword(!showPassword);
  };

  return (
    <div className="max-w-sm mx-auto bg-white inter">
      <div className="card-body">
        {/* header */}
        <div className="text-left mb-4">
          <h1 className="text-3xl font-extrabold">Create an Account</h1>
          <p className="pt-1.5 text-gray-700">Register with ZapShift</p>
          {/* <figure>
            <img src={userIcon} alt="" className="mt-3" />
          </figure> */}
        </div>
        <form onSubmit={handleSubmit(handleRegistration)}>
          <fieldset className="fieldset">
            {/* name field */}
            <label className="label">Name</label>
            <input
              type="text"
              {...register("name", { required: true })}
              className="input w-full outline-none focus:border-2 focus:border-primary"
              placeholder="Name"
            />
            {errors.name?.type === "required" && (
              <p role="alert" className="text-error">
                Name is required.
              </p>
            )}

            {/* photo field */}
            <label className="label">Photo</label>
            <input
              type="file"
              {...register("photo", { required: true })}
              className="file-input w-full outline-none focus:border-2 focus:border-primary"
            />
            {errors.photo?.type === "required" && (
              <p role="alert" className="text-error">
                Photo is required.
              </p>
            )}

            {/* email field */}
            <label className="label">Email</label>
            <input
              type="email"
              {...register("email", { required: true })}
              className="input w-full outline-none focus:border-2 focus:border-primary"
              placeholder="Email"
            />
            {errors.email?.type === "required" && (
              <p role="alert" className="text-error">
                Email is required.
              </p>
            )}

            {/* password field */}
            <label className="label">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                {...register("password", {
                  required: true,
                  minLength: 6,
                  pattern:
                    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).+$/,
                })}
                className="input w-full outline-none focus:border-2 focus:border-primary"
                placeholder="Password"
              />
              <span
                onClick={handlePasswordVisibility}
                className="absolute top-[50%] translate-y-[-50%] right-6 z-50 cursor-pointer"
              >
                {showPassword ? <IoEye size={19} /> : <IoEyeOff size={19} />}
              </span>
            </div>
            {errors.password?.type === "required" && (
              <p role="alert" className="text-error">
                Password is required.
              </p>
            )}

            {errors.password?.type === "minLength" && (
              <p role="alert" className="text-error">
                Password must be 6 characters or longer.
              </p>
            )}
            {errors.password?.type === "pattern" && (
              <p role="alert" className="text-error">
                Password must include uppercase, lowercase, number, and special
                character.
              </p>
            )}

            <button className="btn btn-primary mt-4 border-none shadow-none text-black inter rounded-md hover:opacity-90">
              Register
            </button>
          </fieldset>
        </form>
        {/* Link */}
        <p className="mb-2 text-[#71717A] font-medium">
          Already have an account?{" "}
          <Link
            to="/login"
            state={location?.state}
            className="text-[#8FA748] hover:underline"
          >
            Login
          </Link>
        </p>

        {/* Divider */}
        <div className="flex justify-center items-center gap-2 mb-2">
          <div className="w-1/3 bg-neutral h-px"></div>
          <span className="text-neutral font-medium">Or</span>
          <div className="w-1/3 bg-neutral h-px"></div>
        </div>

        {/* Google */}
        <button
          type="button"
          onClick={handleGoogleSignIn}
          className="btn bg-[#E9ECF1] text-black rounded-md"
        >
          <FcGoogle size={20} />
          Register with Google
        </button>
      </div>
    </div>
  );
};

export default Register;
