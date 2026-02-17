"use client";

import { faTelegram } from "@fortawesome/free-brands-svg-icons";
import {
  faEnvelope,
  faKey,
  faLock,
  faMailBulk,
  faSpinner,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { useForm, SubmitHandler } from "react-hook-form";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { forgotPasswordFormValues } from "../../schemas/forgotPassword.schema";

type ForgetPasswordInputs = {
  email: string;
};

export default function ForgetPasswordForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors ,isSubmitting },
  } = useForm<forgotPasswordFormValues>({
    defaultValues: {
      email: "",
    },
    mode: "onSubmit",
  });

  const onSubmit: SubmitHandler<ForgetPasswordInputs> = (data) => {
    console.log(data);
    router.push("/verifyresetcode");
  };

  return (
    <>
      <main>
        <div className="container bg-white relative flex flex-col justify-start items-center my-12 gap-2 max-w-lg mx-auto rounded-2xl p-6 shadow-sm">
          <div className="section ">
            <div className="titles text-center py-2 space-y-2">
              <FontAwesomeIcon
                icon={faLock}
                className="text-primary-600 bg-primary-100/55 rounded-full p-4 text-2xl"
              />
              <h3 className="text-2xl font-bold pb-1">Forget Password ?</h3>
              <p className="text-sm max-w-80 mx-auto">
                No Worries! we will send you a link to reset code
              </p>
            </div>
            <div className="flex items-center justify-center">
              <div className="flex items-center justify-center w-7 h-7 rounded-full bg-green-600">
                <FontAwesomeIcon icon={faEnvelope} className="text-white" />
              </div>
              <div className="w-16 h-0.5 bg-gray-300" />

              <div className="flex items-center justify-center w-7 h-7 rounded-full bg-gray-200">
                <FontAwesomeIcon icon={faKey} className="text-gray-500" />
              </div>

              <div className="w-16 h-0.5 bg-gray-300" />

              <div className="flex items-center justify-center w-7 h-7 rounded-full bg-gray-200">
                <FontAwesomeIcon icon={faLock} className="text-gray-500" />
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="container space-x-2 space-y-5 flex flex-col mx-auto"
          >
            <div className="email">
              <label htmlFor="email" className="text-sm font-semibold">
                Email Address
              </label>

              <div className="relative">
                <input
                  type="email"
                  className="text-sm py-1 px-3 rounded-sm w-full border border-gray-400 ps-3 focus:outline-primary-600"
                  placeholder="Your Registered Email Address"
                  id="email"
                  {...register("email")}
                />
              </div>

              {errors.email && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="shadow-sm bg-primary-600 w-full py-2 mb-3 rounded-lg text-white mx-auto cursor-pointer"
            >
              {" "}
              {isSubmitting ? (
                <>
                  <FontAwesomeIcon icon={faSpinner} className="pe-2" />
                  <span>is submiting</span>
                </>
              ) : (
                <>
                  <FontAwesomeIcon icon={faTelegram} className="me-2" />
                  Send Reset Link
                </>
              )}
            </button>

            <p className="text-sm mx-auto">
              <Link href={"/login"} className="text-primary-600">
                back to Sign in
              </Link>
            </p>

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
