"use client";

import { faFacebook, faGoogle } from "@fortawesome/free-brands-svg-icons";
import {
  faEnvelopeCircleCheck,
  faLock,
  faPhone,
  faSpinner,
  faUser,
  faUserPlus,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { SubmitHandler, useForm } from "react-hook-form";

import { useRouter } from "next/navigation";
import { toast } from "react-toastify";
import signupActions from "../../server/signup.actions";
import { SignupFormValues } from "./../../schemas/signup.schema";

export default function SignupForm() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<SignupFormValues>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      phone: "",
      terms: false,
    },
    // resolver: zodResolver(signupSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const onSubmit: SubmitHandler<SignupFormValues> = async (values) => {
    try {
      const response = await signupActions(values);
      if (response?.success) {
        toast.success(response.message);
        setTimeout(() => {
          router.push("/login");
        }, 1000);
      } else {
        if (response?.errors) {
          Object.keys(response.errors).forEach((key) => {
            const message = response.errors[key];
            console.log({ message });

            setError(key as keyof SignupFormValues, { message });
          });
        }
      }
    } catch (error) {}
  };

  return (
    <>
      <main className="">
        <div className=" bg-white relative flex flex-col justify-start items-center mt-7 gap-2 max-w-lg mx-auto rounded-2xl p-6 shadow-sm">
          <div className="container section pb-5">
            <div className="titles text-center py-4">
              <h3 className="text-2xl font-bold pb-1">Create Your Account</h3>
              <p className="text-sm">Start Your Fresh Journey With Us Today</p>
            </div>

            <div className="flex justify-between gap-5 items-center *:grow">
              <button className="bg-white-50 w-56 h-9 border border-red-500 rounded-lg text-red-500 font-semibold cursor-pointer">
                <FontAwesomeIcon icon={faGoogle} /> Google
              </button>
              <button className="w-56 h-9 border border-blue-600 rounded-lg text-blue-600 font-semibold cursor-pointer">
                <FontAwesomeIcon icon={faFacebook} /> Facebook
              </button>
            </div>

            <div className="relative border-b border-gray-200 w-full text-center py-3">
              <span className="absolute right-42 text-gray-400  bg-white px-4">
                or
              </span>
            </div>
          </div>

          <form
            action=""
            className="container space-x-2 space-y-5 flex flex-col mx-auto"
            onSubmit={handleSubmit(onSubmit)}
          >
            <div className="name">
              <label className="text-sm">Name</label>
              <div className="relative">
                <FontAwesomeIcon
                  icon={faUser}
                  className="absolute left-1.5 top-1.5"
                />
                <input
                  type="text"
                  className="text-sm py-1 px-3 rounded-sm border w-full border-gray-200 ps-7 focus:outline-none"
                  placeholder="Your full name"
                  id="name"
                  {...register("name")}
                />

                {errors.name && (
                  <p className="text-red-600 mt-0">{errors.name.message}</p>
                )}
              </div>
            </div>

            <div className="email">
              <label className="text-sm ">Email Address</label>
              <div className="relative">
                <FontAwesomeIcon
                  icon={faEnvelopeCircleCheck}
                  className="absolute left-1.5 top-1.5"
                />
                <input
                  type="text"
                  className="text-sm py-1 px-3 rounded-sm w-full border border-gray-200 ps-7 focus:outline-none"
                  placeholder="Enter your Email Address"
                  id="email"
                  {...register("email")}
                />
                {errors.email && (
                  <p className="text-red-600 mt-0">{errors.email.message}</p>
                )}
              </div>
            </div>

            <div className="phone">
              {" "}
              <label className="text-sm ">phone number</label>
              <div className="relative">
                <FontAwesomeIcon
                  icon={faPhone}
                  className="absolute left-1.5 top-1.5"
                />
                <input
                  type="number"
                  className="text-sm py-1 px-3 rounded-sm w-full border border-gray-200 ps-7 focus:outline-none"
                  placeholder="Enter your Password"
                  id="phone"
                  {...register("phone")}
                />{" "}
                {errors.phone && (
                  <p className="text-red-600 mt-0">{errors.phone.message}</p>
                )}
              </div>
            </div>

            <div className="password">
              {" "}
              <label className="text-sm ">Password</label>
              <div className="relative">
                <FontAwesomeIcon
                  icon={faLock}
                  className="absolute left-1.5 top-1.5"
                />
                <input
                  type="password"
                  className="text-sm py-1 px-3 rounded-sm w-full border border-gray-200 ps-7 focus:outline-none"
                  placeholder="Enter your Password"
                  id="password"
                  {...register("password")}
                />{" "}
                {errors.password ? (
                  <p className="text-red-600 mt-0">{errors.password.message}</p>
                ) : null}
              </div>
            </div>

            <div className="repassword">
              {" "}
              <label className="text-sm ">Confirm Password</label>
              <div className="relative">
                <FontAwesomeIcon
                  icon={faLock}
                  className="absolute left-1.5 top-1.5"
                />
                <input
                  type="password"
                  className="text-sm py-1 px-3 rounded-sm w-full border border-gray-200 ps-7 focus:outline-none"
                  placeholder="Re-Enter your Password"
                  id="repassword"
                  {...register("rePassword")}
                />
                {errors.rePassword && (
                  <p className="text-red-600 mt-0">
                    {errors.rePassword.message}
                  </p>
                )}
              </div>{" "}
            </div>

            <div className="space-y-4 checkboxes pt-2">
              <label className="flex items-start gap-2">
                <input type="checkbox" {...register("terms")} />{" "}
                <span className="text-xs pt-0">
                  {" "}
                  I’d like to receive promotional emails about new products,
                  discounts, and exclusive offers.
                </span>
              </label>
              {errors.terms && (
                <p className="text-red-600 mt-0">{errors.terms.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-primary-600 w-full py-2 mt-3 rounded-lg text-white mx-auto cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <FontAwesomeIcon icon={faSpinner} className="pe-2" />
                  <span>is submiting</span>
                </>
              ) : (
                <>
                  <FontAwesomeIcon icon={faUserPlus} className="pe-2" />
                  <span>Create Account </span>
                </>
              )}
            </button>

            <div className="text-center text-sm border-t w-full border-gray-100 py-3 px-1">
              Already have account{" "}
              <Link href={"/login"} className="text-primary-600 underline ">
                login
              </Link>
            </div>
          </form>
        </div>
      </main>
    </>
  );
}
