"use client";
import {
  addProductToCart,
  getLoggedUserCart,
} from "@/features/cart/server/cart.actions";
import { addProductToWishlist } from "@/features/wishlist/server/wishlist.actions";
import { faEye, faPlus, faRefresh } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import Link from "next/link";
import { toast } from "react-toastify";
import { Product } from "../types/products.types";
import { setCartInfo } from "@/features/cart/store/cart.slice";
import { useDispatch } from "react-redux";
import { useAppDispatch } from "@/store/store";
import { faHeart } from "@fortawesome/free-regular-svg-icons";

export default function Products({ info }: { info: Product }) {
  const {
    _id,
    category,
    createdAt,
    description,
    imageCover,
    images,
    price,
    quantity,
    ratingsAverage,
    ratingsQuantity,
    priceAfterDiscount,
    slug,
    sold,
    title,
    updatedAt,
    brand,
    subcategories,
  } = info;

  const dispatch = useAppDispatch();
  const onSale = priceAfterDiscount && priceAfterDiscount < price;
  const discountPercentage = onSale
    ? Math.round(((price - priceAfterDiscount!) / price) * 100)
    : 0;

  const handleAddToCart = async () => {
    try {
      const response = await addProductToCart({ productId: _id });
      console.log(response);
      if (response.status == "success") {
        toast.success("successfully added to cart");
        // nneww
        const cartInfo = await getLoggedUserCart();
        dispatch(setCartInfo(cartInfo));
      }
    } catch (error) {
      toast.error("failed to add to cart");
    }
  };

  const handleAddToWishlist = async () => {
    try {
      const response = await addProductToWishlist({ productId: _id });
      console.log(response);
      if (response.status == "success") {
        toast.success("successfully added to Wishlist");
      }
    } catch (error) {
      toast.error("failed to add to Wishlist");
    }
  };

  return (
    <>
      {/* products grid */}
      <div className="relative shadow-sm border border-gray-100 hover:shadow-xl hover:-translate-y-0.5 rounded-lg p-3  group flex flex-col">
        {/* Sale badge */}
        {onSale && (
          <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-1 py-0.5 rounded z-10">
            -{discountPercentage}%
          </span>
        )}

        {/* Icons */}
        <div className="absolute top-2 right-2 flex flex-col gap-3 z-10 mt-2">
          <button
            onClick={handleAddToWishlist}
            className="px-1 py-0.5 items-center bg-white rounded-full shadow-sm text-sm"
          >
            <FontAwesomeIcon icon={faHeart} />
          </button>
          <button className="px-1 py-0.5 items-center bg-white rounded-full shadow-sm text-sm">
            <FontAwesomeIcon icon={faRefresh} />
          </button>

          <button className="px-1 py-0.5 items-center bg-white rounded-full shadow-sm text-sm">
            <FontAwesomeIcon icon={faEye} />
          </button>
        </div>

        {/* Image */}
        <div className="relative w-full h-44 mb-3">
          <Image sizes="300" src={imageCover} alt={slug} fill className="object-contain" />
        </div>

        {/* Category */}
        {category && (
          <p className="text-xs text-gray-500 mb-1">{category.name}</p>
        )}

        {/* Title */}
        <Link href={`/products/${_id}`}>
          <h3 className="text-sm font-medium line-clamp-2 mb-1">{title}</h3>

          {/* Rating */}
          <div className="text-yellow-400 text-xs mb-2 flex">
            {"★".repeat(Math.floor(ratingsAverage))}
            <span className="text-gray-300">
              {"★".repeat(5 - Math.floor(ratingsAverage))}
            </span>
            <span className="text-gray-500 ps-1">{ratingsQuantity} Review</span>
          </div>

          {/* Price */}
          <div className="flex items-center justify-between gap-2 mb-4 mt-auto">
            <div className="flex">
              {onSale ? (
                <>
                  <span className="text-green-600 font-semibold pe-2">
                    {priceAfterDiscount} EGP
                  </span>
                  <span className="text-gray-400 line-through text-sm">
                    {price} EGP
                  </span>
                </>
              ) : (
                <span className="text-green-600 font-semibold">
                  {price} EGP
                </span>
              )}
            </div>
          </div>
        </Link>
        {/* Add to cart */}
        <button
          onClick={handleAddToCart}
          className="self-end mt-auto p-4 bg-green-600 text-white rounded-full text-sm hover:bg-green-700 transition w-5 h-5 items-center justify-center flex"
        >
          <FontAwesomeIcon icon={faPlus} />
        </button>
      </div>{" "}
    </>
  );
}
