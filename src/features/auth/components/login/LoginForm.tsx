"use client";
import { faFacebook, faGoogle } from "@fortawesome/free-brands-svg-icons";
import {
  faEnvelopeCircleCheck,
  faLock,
  faSpinner,
  faUser
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { SubmitHandler, useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import FCimage from "../../../../assests/images/freshcart-logo.svg";
import { setToken } from "../../server/auth.actions";
import loginAction from "../../server/login.actions";
import { setAuthInfo } from "../../store/auth.slice";
import { loginFormValues } from "./../../schemas/login.schema";

export default function LoginForm() {
  const router = useRouter();
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<loginFormValues>({
    defaultValues: {
      email: "",
      password: "",
      rememberME: false,
    },
    // resolver: zodResolver(loginSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const onSubmit: SubmitHandler<loginFormValues> = async (values) => {
    try {
      const response = await loginAction(values);
      if (response?.success) {
        //cookies
        await setToken(response.data.token, values.rememberME);

        //isauthenitacted
        dispatch(
          setAuthInfo({ isAuthenticated: true, userInfo: response.data.user }),
        );

        toast.success(response.message);
        setTimeout(() => {
          router.push("/");
        }, 1000);
      } else {
        if (response?.errors) {
          Object.keys(response.errors).forEach((key) => {
            const message = response.errors[key];
            console.log({ message });

            setError(key as keyof loginFormValues, { message });
          });
        }
      }
    } catch (error) {}
  };

  return (
    <>
      <main className="">
        <div className="container bg-white relative flex flex-col justify-start items-center mt-7 gap-2 max-w-lg mx-auto rounded-2xl p-6 shadow-sm">
          <div className="section pb-5">
            <div className="titles text-center py-4 ">
              <Image
                src={FCimage}
                alt="log"
                className="mx-auto py-5 min-w-12"
              />
              <h3 className="text-2xl font-bold pb-1">Welcome Back!</h3>
              <p className="text-sm">
                Sign in to continue your Freshcart experience
              </p>
            </div>

            <div className="flex flex-col justify-between gap-4 items-center *:grow">
              <button className="bg-white-50 w-100 h-9 border border-gray-300 rounded-lg text-red-500 font-semibold cursor-pointer">
                <FontAwesomeIcon icon={faGoogle} />
                Continue With Google
              </button>
              <button className="w-100 h-9 border border-gray-300 rounded-lg text-blue-600 font-semibold cursor-pointer">
                <FontAwesomeIcon icon={faFacebook} />
                Continue With Facebook
              </button>
            </div>

            <div className="relative border-b border-gray-200 w-full text-center py-4">
              <span className="absolute right-26 top-6 text-xs text-gray-400  bg-white px-4">
                OR CONTINUE WITH EMAIL
              </span>
            </div>
          </div>

          <form
            action=""
            onSubmit={handleSubmit(onSubmit)}
            className="container space-x-2 space-y-5 flex flex-col mx-auto"
          >
            <div className="email">
              <label htmlFor="" className="text-sm ">
                Email Address
              </label>
              <div className="relative">
                <FontAwesomeIcon
                  icon={faEnvelopeCircleCheck}
                  className="absolute left-1.5 top-1.5"
                />
                <input
                  type="email"
                  className="text-sm py-1 px-3 rounded-sm w-full border border-gray-400 ps-7 focus:outline-primary-600 bg-primary-100/25"
                  placeholder="Enter your Email Address"
                  id="email"
                  {...register("email")}
                />
                {errors.email && (
                  <p className="text-red-600 mt-0">{errors.email.message}</p>
                )}
              </div>
            </div>

            <div className="password">
              {" "}
              <label htmlFor="" className="text-sm ">
                Password
              </label>
              <div className="relative">
                <FontAwesomeIcon
                  icon={faLock}
                  className="absolute left-1.5 top-1.5"
                />
                <input
                  type="password"
                  className="text-sm py-1 px-3 rounded-sm w-full border border-gray-400 ps-7  focus:outline-primary-600 bg-primary-100/25"
                  placeholder="Enter your Password"
                  id="password"
                  {...register("password")}
                />{" "}
                {errors.password && (
                  <p className="text-red-600 mt-0">{errors.password.message}</p>
                )}
              </div>
              <div className="text-primary-600 text-xs text-right underline">
                <Link href={"/forgetpassword"}>Forget Password</Link>{" "}
              </div>
            </div>

            <div className="checkboxes">
              <label htmlFor="" className="flex items-start gap-2">
                <input type="checkbox" {...register("rememberME")} />{" "}
                <span className="text-xs pt-0"> Keep me signed in</span>
              </label>
            </div>

            <button
              type="submit"
              className="shadow-sm bg-primary-600 w-full py-2 mb-3 rounded-lg text-white mx-auto cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <FontAwesomeIcon icon={faSpinner} className="pe-2" />
                  <span>is submiting</span>
                </>
              ) : (
                <>
                  <FontAwesomeIcon icon={faUser} className="pe-2" />
                  <span>sign-in Account</span>
                </>
              )}
            </button>

            <div className="text-center text-sm border-t w-full border-gray-100 py-3 px-1">
              New to FreshCart?
              <Link
                href={"/signup"}
                className="text-primary-600 underline ps-1"
              >
                Create an account
              </Link>
            </div>
          </form>
        </div>
      </main>
    </>
  );
}
