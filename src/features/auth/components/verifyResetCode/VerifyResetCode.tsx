"use client";

import { faShieldAlt } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { useForm, SubmitHandler } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useState } from "react";

import verifyResetCodeAction from "../../server/VerifyResetCode.actions";

type VerifyCodeInputs = {
  resetCode: string;
};

export default function VerifyResetCode() {
  const router = useRouter();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<VerifyCodeInputs>();

  const onSubmit: SubmitHandler<VerifyCodeInputs> = async (values) => {
    setServerError(null);

    const response = await verifyResetCodeAction(values);

    if (response.success) {
      router.push("/resetpassword");
    } else {
      if (response.errors?.resetCode) {
        setServerError(response.errors.resetCode);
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
                icon={faShieldAlt}
                className="text-primary-600 bg-primary-100/55 rounded-4xl p-4 text-2xl"
              />
              <h3 className="text-2xl font-bold pb-1">Verify Reset Password</h3>
              <p className="text-sm max-w-80 mx-auto">
                We have sent a verification code to your email address
              </p>
            </div>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="container space-x-2 space-y-5 flex flex-col mx-auto"
          >
            <div className="password flex flex-col items-center">
              <label htmlFor="resetCode" className="text-sm *:grow">
                Enter 6-digit verification code
              </label>

              <div className="relative">
                <input
                  type="password"
                  className="text-sm py-1 px-3 rounded-sm w-full border border-gray-400 ps-7 focus:outline-none"
                  id="resetCode"
                  {...register("resetCode", {
                    required: "Verification code is required",
                    minLength: {
                      value: 6,
                      message: "Code must be 6 digits",
                    },
                    maxLength: {
                      value: 6,
                      message: "Code must be 6 digits",
                    },
                  })}
                />
              </div>

              {errors.resetCode && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.resetCode.message}
                </p>
              )}

              {serverError && (
                <p className="text-red-500 text-sm mt-1">{serverError}</p>
              )}
            </div>

            <button
              type="submit"
              className="shadow-sm bg-primary-600 w-full py-2 mb-3 rounded-lg text-white mx-auto cursor-pointer"
            >
              Verify Code
            </button>

            <div className="text-sm mx-auto flex flex-col items-center">
              <Link href={"/verifyresetpassword"}>
                Didn't recieve code?{" "}
                <span className="text-primary-600 ">Resend Code</span>
              </Link>

              <Link href={"/login"} className="text-primary-600 ">
                Back to Sign in
              </Link>
            </div>
          </form>
        </div>
      </main>
    </>
  );
}
