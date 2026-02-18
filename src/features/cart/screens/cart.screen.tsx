"use client";
import { useAppSelector } from "@/store/store";
import { faCartShopping } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import CartItem from "../components/cartItem";
import CartSummary from "../components/cartSummary";

export default function CartScreen() {
  const { cartId, error, isLoading, numOfCartItems, products, totalCartPrice } =
    useAppSelector((state) => state.cart);

  return (
    <>
      <section className="bg-gray-50">
        <div className=" min-h-screen p-6 container">
          <p className="text-sm text-gray-500 mb-4 flex">
            <Link href={"/"}> Home / </Link>
            <span className="text-primary-600 font-medium"> Shopping Cart</span>
          </p>

          <div className="mb-6">
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <FontAwesomeIcon
                icon={faCartShopping}
                className="bg-primary-600 text-white p-2 rounded-xl"
              />{" "}
              Shopping Cart
            </h1>
            <p className="text-gray-500 mt-1 text-sm flex gap-1">
              You have{" "}
              <span className="text-green-600 font-semibold">
                {numOfCartItems}
                {numOfCartItems == 1 ? "item" : "items"}
              </span>{" "}
              in your cart
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-7">
            <div className="lg:col-span-2 space-y-4">
              {products.map((product) => (
                <CartItem key={product._id} info={product} />
              ))}
            </div>

            <div>
              <CartSummary
                totalCartPrice={totalCartPrice}
                numOfCartItems={numOfCartItems}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
