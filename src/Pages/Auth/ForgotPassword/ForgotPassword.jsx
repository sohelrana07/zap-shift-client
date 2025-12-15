import React from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router";
import useAuth from "../../../Hooks/useAuth";
import { toast } from "react-toastify";

const ForgotPassword = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();
  const { forgotPassword } = useAuth();
  const navigate = useNavigate();

  //  Forgot password
  const handleForgotPassword = (data) => {
    forgotPassword(data.email)
      .then(() => {
        reset();
        toast.success("Password reset email sent!");
        setTimeout(() => {
          navigate("/login");
        }, 1000);
      })
      .catch((error) => {
        const errorMessage = error.message;
        console.log(errorMessage);
      });
  };

  return (
    <div className="max-w-sm bg-white mx-auto inter">
      <div className="card-body">
        {/* header */}
        <div className="text-left mb-4">
          <h1 className="text-3xl font-extrabold">ForgotPassword</h1>
          <p className="pt-1.5 text-gray-700">
            Enter your email address and we’ll <br /> send you a reset link.
          </p>
        </div>
        <form onSubmit={handleSubmit(handleForgotPassword)}>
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

            <button className="btn btn-primary mt-4 border-none shadow-none text-black inter rounded-md hover:opacity-90">
              Send
            </button>
          </fieldset>
        </form>
        {/* Link */}
        <p className="mb-2 text-[#71717A] font-medium">
          Remember your password?{" "}
          <Link to="/login" className="text-[#8FA748] hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;
