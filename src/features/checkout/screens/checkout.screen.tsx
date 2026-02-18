"use client";
import { faCashApp } from "@fortawesome/free-brands-svg-icons";
import {
  faCartShopping,
  faCreditCard,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { SubmitHandler, useForm } from "react-hook-form";
import {
  shippingAdressSchema,
  shippingAdressValues,
} from "../schemas/checkout.schema";
import ShippingForm from "./../components/shippingForm";
import PaymentMethod from "../components/paymentMethod";
import { useState } from "react";
import { useAppDispatch, useAppSelector } from "@/store/store";
import { createCashOrder, createOnlineOrder } from "../server/checkout.actions";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import { clearCart } from "@/features/cart/store/cart.slice";

export default function CheckoutScreen() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      details: "",
      phone: "",
      city: "",
    },

    resolver: zodResolver(shippingAdressSchema),
    mode: "onSubmit",
    reValidateMode: "onChange",
  });

  const { cartId } = useAppSelector((state) => state.cart);
  const router = useRouter();
  const dispatch = useAppDispatch()

  const onSubmit: SubmitHandler<shippingAdressValues> = async (values) => {
    try {
      if (!cartId) {
        return;
      }

      if (paymentMethod == "cash") {
        const response = await createCashOrder({
          cartId,
          shippingAddress: values,
        });
        console.log(response);
        if (response.status == "success") {
          toast.success("order created successfully");
          dispatch(clearCart())
          setTimeout(() => {
            router.push("/orders");
          }, 3000);
        }
      } else {
        const response = await createOnlineOrder({
          cartId,
          shippingAddress: values,
          url: location.origin,
        });
        if (response.status == "success") {
          toast.loading("redirecting you to payment gateaway");
          dispatch(clearCart())
          setTimeout(() => {
            location.href = response.session.url;
          }, 3000);
        }
      }
    } catch (error) {}
  };

  const [paymentMethod, setPaymentMethod] = useState<"cash" | "card">("cash");

  return (
    <>
      <div className="  p-6 container">
        <div className="container ">
          <p className="text-sm text-gray-500 mb-4 flex">
            <Link href={"/"}> Home / Shopping Cart </Link>
            <span className="text-primary-600 font-medium"> / Checkout</span>
          </p>
          <div className="mb-6">
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <FontAwesomeIcon
                icon={faCartShopping}
                className="bg-primary-600 text-white p-2 rounded-xl"
              />{" "}
              Complete Your Order
            </h1>
            <p className="mt-1 text-sm">
              Review your items and complete your purchase
            </p>
          </div>{" "}
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-3">
          <div className="col-span-2  gap-5 container flex flex-col">
            <div className=" flex flex-col gap-6 ">
              <ShippingForm register={register} errors={errors} />
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100">
              <PaymentMethod
                selectedMethod={paymentMethod}
                changeMethod={setPaymentMethod}
              />
            </div>
          </div>

          {/* RIGHT SECTION */}
          <div className="col-span-1 bg-white rounded-xl shadow-sm border border-gray-100 ">
            <div className="bg-green-600 text-white px-6 py-4 rounded-t-xl font-medium">
              Order Summary
            </div>

            <div className="p-6 space-y-4">
              {/* Item */}

              <div className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span>1,445 EGP</span>
              </div>

              <div className="flex justify-between text-sm text-green-600">
                <span>Shipping</span>
                <span>FREE</span>
              </div>

              <div className="flex justify-between font-semibold text-lg">
                <span>Total</span>
                <span className="text-green-600">1,445 EGP</span>
              </div>

              <button className="w-full bg-green-600 text-white py-3 rounded-xl font-semibold hover:bg-green-700 transition">
                Place Order
              </button>

              <div className="flex justify-center gap-6 text-xs text-gray-500 pt-2">
                <span>Secure</span>
                <span>Fast Delivery</span>
                <span>Easy Returns</span>
              </div>
            </div>
          </div>
        </form>
      </div>
    </>
  );
}
