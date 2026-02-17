"use client";
import { faCartPlus, faMinus, faPlus } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { useState } from "react";
import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/image-gallery.css";
import { Product } from "../../types/products.types";
import { addProductToWishlist } from "@/features/wishlist/server/wishlist.actions";
import { toast } from "react-toastify";
import { faCashApp } from "@fortawesome/free-brands-svg-icons";
import { faHeart } from "@fortawesome/free-regular-svg-icons";
import {
  addProductToCart,
  getLoggedUserCart,
} from "@/features/cart/server/cart.actions";

export default function ProductDetails({ product }: { product: Product }) {
  const onSale =
    product.priceAfterDiscount && product.priceAfterDiscount < product.price;

  const discountPercentage = onSale
    ? Math.round(
        ((product.price - product.priceAfterDiscount!) / product.price) * 100,
      )
    : 0;

  const isLowStock = product.quantity > 0 && product.quantity < 10;
  const [count, setCount] = useState(1);

  const handleAddToWishlist = async () => {
    try {
      const response = await addProductToWishlist({
        productId: product._id,
      });

      console.log(response);

      if (response.status === "success") {
        toast.success("Successfully added to Wishlist");
      }
    } catch (error) {
      toast.error("Failed to add to Wishlist");
    }
  };

  const handleAddToCart = async () => {
    try {
      const response = await addProductToWishlist({
        productId: product._id,
      });

      console.log(response);
      if (response.status == "success") {
        toast.success("successfully added to cart");
      }
    } catch (error) {
      toast.error("failed to add to cart");
    }
  };

  return (
    <>
      <div className="container mx-auto px-6 py-8">
        <div className="text-sm text-gray-500 mb-6">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <span> / Women’s Fashion / Women Clothing / </span>
          <span className="text-gray-800 font-medium">
            {product.category?.name}
          </span>
        </div>{" "}
        {/* Main Card */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            <div className="flex-col gap-4 lg:col-span-1">
              <div id="product-images">
                <div className="bg-white rounded-xl shadow-sm p-4 sticky top-4">
                  {product.images?.length > 0 && (
                    <ImageGallery
                      items={product.images.map((image) => ({
                        original: image,
                        thumbnail: image,
                      }))}
                      showFullscreenButton
                      showNav
                      showPlayButton
                    />
                  )}
                </div>
              </div>
            </div>

            {/* RIGHT SIDE - DETAILS */}
            <div className="lg:col-span-2">
              <h5 className="space-x-3 flex py-4">
                <span className=" text-sm text-primary-600 bg-gray-50 p-1.5 rounded-lg">
                  {product.category.name}
                </span>
                <span className=" text-sm text-gray-50 bg-primary-600 p-1.5 rounded-lg">
                  {product.brand?.name}
                </span>
              </h5>
              <h1 className="text-3xl font-semibold mb-3">{product.title}</h1>
              {/* Rating */}
              <div className="text-yellow-400 text-xs mb-2 flex ">
                {"★".repeat(Math.floor(product.ratingsAverage))}
                <span className="text-gray-300">
                  {"★".repeat(5 - Math.floor(product.ratingsAverage))}
                </span>
                <span className="text-gray-500 ps-1">
                  {product.ratingsQuantity} Review
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-3 mb-2 ">
                {onSale ? (
                  <>
                    <span className="text-3xl font-bold">
                      {product.priceAfterDiscount} EGP
                    </span>
                    <span className="bg-red-500 text-white text-xs px-2 py-1 rounded">
                      Save {discountPercentage}%
                    </span>
                  </>
                ) : (
                  <span className="text-2xl font-bold">
                    {product.price} EGP
                  </span>
                )}
              </div>

              {/* Stock Status */}
              <div className="flex items-center gap-2 mb-6">
                {product.quantity > 0 ? (
                  <span
                    className={`flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full bg-green-50 text-green-700`}
                  >
                    <span
                      className={`w-2 h-2 rounded-full ${
                        isLowStock ? "bg-yellow-600" : "bg-green-500"
                      }`}
                    ></span>

                    {isLowStock
                      ? `Only ${product.quantity} left - Order soon!`
                      : "In Stock"}
                  </span>
                ) : (
                  <span className="flex items-center gap-1.5 text-sm px-3 py-1.5 rounded-full bg-red-50 text-red-700">
                    <span className="w-2 h-2 rounded-full bg-red-500"></span>
                    Out of Stock
                  </span>
                )}
              </div>

              <p className="text-gray-500 text-sm mb-6 border-t border-gray-100 pt-4">
                {product.description}
              </p>

              {/* Quantity Selector */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Quantity
                </label>

                <div className="flex items-center gap-4">
                  <div className="flex items-center border-2 border-gray-200 rounded-lg overflow-hidden">
                    <button
                      id="decrease-qty"
                      onClick={() => {
                        setCount(count - 1);
                      }}
                      className="px-4 py-3 text-gray-600 hover:bg-gray-100 hover:text-primary-600 transition disabled:opacity-50"
                    >
                      <FontAwesomeIcon icon={faMinus} />
                    </button>

                    <input
                      type="number"
                      min={1}
                      value={count}
                      onChange={(e) => {
                        setCount(+e.target.value);
                      }}
                      className="w-16 text-center border-0 focus:ring-0 focus:outline-none text-lg font-medium"
                      id="quantity"
                    />

                    <button
                      id="increase-qty"
                      onClick={() => {
                        setCount(count + 1);
                      }}
                      className="px-4 py-3 text-gray-600 hover:bg-gray-100 hover:text-primary-600 transition disabled:opacity-50"
                    >
                      <FontAwesomeIcon icon={faPlus} />
                    </button>
                  </div>

                  <span className="text-sm text-gray-500">
                    {product.quantity} available
                  </span>
                </div>
              </div>

              {/* Total */}
              <div className="flex justify-between items-center mb-4">
                <span className="text-lg text-gray-600">Total Price:</span>
                <span className="text-xl font-semibold text-green-600">
                  {count * (product.priceAfterDiscount || product.price)} EGP
                </span>
              </div>

              {/* Buttons */}
              <div className="flex gap-4 mb-3">
                <button
                  onClick={handleAddToCart}
                  className="shadow-sm flex-1 bg-green-600 text-white py-3 rounded-md hover:bg-green-700 transition"
                >
                  <FontAwesomeIcon icon={faCartPlus} /> Add to Cart
                </button>
                <button className="shadow-sm flex-1 bg-black text-white py-3 rounded-md">
                  <FontAwesomeIcon icon={faCashApp} /> Buy Now
                </button>
              </div>
              <button
                onClick={handleAddToWishlist}
                className="shadow-sm mb-6 w-full flex-1 text-gray-500 border border-gray-500 py-3 rounded-md"
              >
                <FontAwesomeIcon icon={faHeart} /> Add to Wishlist
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
