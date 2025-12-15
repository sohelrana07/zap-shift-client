import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { FcGoogle } from "react-icons/fc";
import { Link, useLocation, useNavigate } from "react-router";
import useAuth from "../../../Hooks/useAuth";
import useGoogleLogin from "../../../Hooks/useGoogleLogin";
import { IoEye, IoEyeOff } from "react-icons/io5";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();
  const { signInUser } = useAuth();
  const handleGoogleSignIn = useGoogleLogin();
  const [showPassword, SetShowPassword] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  //   User Login
  const handleLogin = (data) => {
    signInUser(data.email, data.password)
      .then((result) => {
        console.log(result.user);
        reset();
        navigate(location?.state || "/");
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
    <div className="max-w-sm bg-white mx-auto inter">
      <div className="card-body">
        {/* header */}
        <div className="text-left mb-4">
          <h1 className="text-3xl font-extrabold">Welcome Back</h1>
          <p className="pt-1.5 text-gray-700">Login with ZapShift</p>
        </div>
        <form onSubmit={handleSubmit(handleLogin)}>
          <fieldset className="fieldset">
            {/* Email field */}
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

            <div>
              <Link to="/forgotPassword" className="link link-hover">
                Forgot password?
              </Link>
            </div>
            <button className="btn btn-primary mt-4 border-none shadow-none text-black inter rounded-md hover:opacity-90">
              Login
            </button>
          </fieldset>
        </form>
        {/* Link */}
        <p className="mb-2 text-[#71717A] font-medium">
          Don’t have any account?{" "}
          <Link
            to="/register"
            state={location?.state}
            className="text-[#8FA748] hover:underline"
          >
            Register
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
          Login with Google
        </button>
      </div>
    </div>
  );
};

export default Login;
