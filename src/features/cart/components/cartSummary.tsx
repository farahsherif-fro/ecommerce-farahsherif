import {
  faLock,
  faShield,
  faTag,
  faTruck,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";
import Link from "next/link";
import { CartItem as CartItemType } from "../types/cart.types";

export default function CartSummary({
  totalCartPrice,
  numOfCartItems,
}: {
  totalCartPrice: number;
  numOfCartItems: number;
}) {
  const subtotal = totalCartPrice;
  const Shipping = subtotal > 500 ? 0 : 100;
  const total = Math.round(subtotal + Shipping);

  return (
    <>
      {/* RIGHT SIDE  */}
      <div className="bg-white rounded-xl shadow-md p-6 h-fit">
        <h3 className="text-lg font-bold mb-1 text-primary-600">
          Order Summary
        </h3>
        <p className="text-sm text-gray-500 mb-4">
          {numOfCartItems}items in your cart
        </p>

        {Shipping == 0 && (
          <div className="bg-green-50 text-green-600 p-3 rounded-lg text-sm mb-4">
            <FontAwesomeIcon icon={faTruck} className="pe-1" />
            <strong>Free Shipping!</strong>
            <p>You qualify for free delivery</p>
          </div>
        )}

        <div className="space-y-2 text-sm">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{totalCartPrice}</span>
          </div>

          <div className="flex justify-between">
            <span>Shipping</span>
            <span className="text-green-600 font-medium">FREE</span>
          </div>

          <div className="flex justify-between font-bold text-base border-t border-gray-200 pt-2">
            <span>Total</span>
            <span>{totalCartPrice}</span>
          </div>
        </div>

        <button className="text-sm border border-gray-200 w-full text-green-600 hover:bg-green-700 bg-white py-3 rounded-lg mt-4 font-semibold">
          <FontAwesomeIcon icon={faTag} className="pe-1" /> Apply your promocode
        </button>

        <Link href={"/checkout"}>
          <button className="w-full shadow-md bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg my-2 font-semibold">
            <FontAwesomeIcon icon={faLock} className="pe-1" /> Secure Checkout
          </button>
        </Link>

        <div className="flex justify-between text-xs text-gray-500 mt-4">
          <p>
            <FontAwesomeIcon icon={faShield} className="pe-1" /> Secure Payment
          </p>
          <p>
            <FontAwesomeIcon icon={faTruck} className="pe-1" /> Fast Delivery
          </p>
        </div>

        <button className="text-green-600 text-sm mt-4 hover:underline">
          <Link href={"/shop"}> ← Continue Shopping</Link>
        </button>
      </div>
    </>
  );
}
