"use client";

import {
  faEnvelopeCircleCheck,
  faKey,
  faLock,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import resetPasswordAction from "../../server/resetPassword.actions";

type ResetPasswordInputs = {
  email: string;
  newPassword: string;
  confirmPassword: string;
};

export default function ResetPasswordForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<ResetPasswordInputs>();

  const onSubmit: SubmitHandler<ResetPasswordInputs> = async (values) => {
    setServerError(null);

    if (values.newPassword !== values.confirmPassword) {
      return;
    }

    const response = await resetPasswordAction({
      email: values.email,
      newPassword: values.newPassword,
      rePassword: values.newPassword,
    });

    if (response.success) {
      // 🔥 API returns token → auto login
      // here you can set token if you want
      // await setToken(response.token);

      router.push("/");
    } else {
      if (response.errors) {
        // handled automatically by form if you want to use setError
        setServerError("Validation error occurred");
      } else {
        setServerError(response.message);
      }
    }
  };

  return (
    <>
      <main>
        <div className="container bg-white relative flex flex-col justify-start items-center my-12 gap-2 max-w-lg mx-auto rounded-2xl p-6 shadow-sm">
          <div className="section ">
            <div className="titles text-center py-2 space-y-2">
              <FontAwesomeIcon
                icon={faKey}
                className="text-primary-600 bg-primary-100/55 rounded-4xl p-4 text-2xl"
              />
              <h3 className="text-2xl font-bold pb-1">Reset Password</h3>
              <p className="text-sm max-w-80 mx-auto">
                Enter your email address and new password to reset your password
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="container space-x-2 space-y-5 flex flex-col mx-auto"
          >
            {/* EMAIL */}
            <div className="email">
              <label htmlFor="email" className="text-sm ">
                Email Address
              </label>
              <div className="relative">
                <FontAwesomeIcon
                  icon={faEnvelopeCircleCheck}
                  className="absolute left-1.5 top-1.5"
                />
                <input
                  type="email"
                  className="text-sm py-1 px-3 rounded-sm w-full border border-gray-400 ps-7 focus:outline-none"
                  placeholder="Enter your Email Address"
                  id="email"
                  {...register("email", {
                    required: "Email is required",
                  })}
                />
              </div>
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/* NEW PASSWORD */}
            <div className="password">
              <label htmlFor="newPassword" className="text-sm ">
                New Password
              </label>
              <div className="relative">
                <FontAwesomeIcon
                  icon={faLock}
                  className="absolute left-1.5 top-1.5"
                />
                <input
                  type="password"
                  className="text-sm py-1 px-3 rounded-sm w-full border border-gray-400 ps-7 focus:outline-none"
                  placeholder="Enter your Password"
                  id="newPassword"
                  {...register("newPassword", {
                    required: "Password is required",
                    minLength: {
                      value: 8,
                      message: "Minimum 8 characters required",
                    },
                    pattern: {
                      value: /^(?=.*[A-Z])(?=.*\d).+$/,
                      message:
                        "Must contain one uppercase letter and one number",
                    },
                  })}
                />
                <div>
                  <ul className="text-xs text-gray-400 pt-2">
                    <p>password must contain</p>
                    <li>- At least 8 characters</li>
                    <li>- One number</li>
                    <li>- One uppercase letter</li>
                  </ul>
                </div>
              </div>
              {errors.newPassword && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.newPassword.message}
                </p>
              )}
            </div>

            {/* CONFIRM PASSWORD */}
            <div className="repassword">
              <label htmlFor="confirmPassword" className="text-sm ">
                Confirm new Password
              </label>
              <div className="relative">
                <FontAwesomeIcon
                  icon={faLock}
                  className="absolute left-1.5 top-1.5"
                />
                <input
                  type="password"
                  className="text-sm py-1 px-3 rounded-sm w-full border border-gray-400 ps-7 focus:outline-none"
                  placeholder="Re-Enter your Password"
                  id="confirmPassword"
                  {...register("confirmPassword", {
                    required: "Please confirm password",
                    validate: (value) =>
                      value === watch("newPassword") ||
                      "Passwords do not match",
                  })}
                />
              </div>
              {errors.confirmPassword && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            {serverError && (
              <p className="text-red-500 text-sm text-center">{serverError}</p>
            )}

            <button
              type="submit"
              className="shadow-sm bg-primary-600 w-full py-2 mb-3 rounded-lg text-white mx-auto cursor-pointer"
            >
              Reset Password
            </button>

            <p className="text-sm mx-auto">
              Remember you password?{" "}
              <Link href={"/login"} className="text-primary-600 underline">
                Sign in
              </Link>
            </p>
          </form>
        </div>
      </main>
    </>
  );
}
