"use client";
import Link from "next/link";
import Wishlist from "../components/wishlist";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCartShopping, faHeart } from "@fortawesome/free-solid-svg-icons";
import { useAppSelector } from "@/store/store";

export default function WishlistScreen() {
  const { count, error, isLoading, products } = useAppSelector(
    (state) => state.wishlist,
  );

  return (
    <>
      <section className="bg-gray-50">
        <div className="bg-white ">
          <div className=" pb-2 p-6 container">
            <p className="text-sm text-gray-500 mb-4 flex">
              <Link href={"/"}> Home / </Link>
              <span className="text-primary-600 font-medium"> My Wishlist</span>
            </p>

            <div className="mb-6 ">
              <h1 className="text-2xl font-bold  items-center gap-2 flex ">
                <FontAwesomeIcon
                  icon={faHeart}
                  className="bg-red-100 text-red-500 p-2 rounded-xl"
                />{" "}
                My Wishlist
              </h1>
              <p className="text-gray-500 mt-1 text-sm flex gap-1 ">
                <span className="text-red-500 font-semibold">
                  {count}
                  {count == 1 ? " item" : " items"}
                </span>{" "}
                saved
              </p>
            </div>
          </div>
        </div>

        <div className="w-full mt-5 space-y-2">
          <section className="flex  items-center justify-center mx-6">
            <div className=" w-full p-6 rounded-xl border border-gray-100 bg-white mx-15">
              <div className="grid grid-cols-4 text-sm text-primary-600 pb-4 border-b border-gray-100">
                <span>Product</span>
                <span className="text-center">Price</span>
                <span className="text-center">Status</span>
                <span className="text-center">Actions</span>
              </div>
              {products.map((product) => (
                <Wishlist key={product._id} info={product} />
              ))}{" "}
              {/* Continue Shopping */}
              <div className="pt-4 ">
                <Link
                  href="/shop"
                  className="text-sm text-gray-600 hover:text-green-600"
                >
                  ← Continue Shopping
                </Link>
              </div>
            </div>
          </section>
        </div>
      </section>
    </>
  );
}
