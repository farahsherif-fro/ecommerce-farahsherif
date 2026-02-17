"use client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faHeart } from "@fortawesome/free-regular-svg-icons";
import Link from "next/link";
import { WishlistProduct } from "../types/wishlist.types";
import Image from "next/image";
import { faShoppingCart, faTrash } from "@fortawesome/free-solid-svg-icons";
import {
  addProductToCart,
  getLoggedUserCart,
} from "@/features/cart/server/cart.actions";
import { useAppDispatch } from "@/store/store";
import { toast } from "react-toastify";
import { setCartInfo } from "@/features/cart/store/cart.slice";
import Swal from "sweetalert2";
import { removeProductFromWishlist } from "../server/wishlist.actions";
import { removeProduct } from "../store/wishlist.slice";

export default function Wishlist({ info }: { info: WishlistProduct }) {
  const {
    _id,
    brand,
    category,
    description,
    id,
    imageCover,
    title,
    price,
    sold,
  } = info;

  const dispatch = useAppDispatch();
  const handleAddToCart = async () => {
    try {
      const response = await addProductToCart({ productId: _id });
      console.log(response);
      if (response.status == "success") {
        toast.success("successfully added to cart");
      }
    } catch (error) {
      toast.error("failed to add to cart");
    }
  };

  const handleRemove = async () => {
    const result = await Swal.fire({
      showConfirmButton: true,
      showCancelButton: true,
      confirmButtonText: "Remove",
      cancelButtonText: "Cancel",

      buttonsStyling: false,
      title: "Remove Item?",
      text: `Remove ${title} from your wishlist?`,
      icon: "warning",

      customClass: {
        popup: "rounded-2xl shadow-2xl border-0",
        htmlContainer: "p-6",
        actions: "px-6 pb-6 pt-0 gap-3 flex",
        confirmButton:
          "bg-red-500 hover:bg-red-600 text-white font-semibold py-3 px-6 rounded-xl transition",
        cancelButton:
          "bg-gray-100 hover:bg-gray-200 text-gray-700 font-semibold py-3 px-6 rounded-xl transition",
      },
    });

    if (result.isConfirmed) {
      dispatch(removeProduct({ id }));
      const reponse = await removeProductFromWishlist(_id);
      toast.success("deleted successfully");
    }
  };
  return (
    <div className="grid grid-cols-4 items-center py-6">
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 relative">
          <Image
            src={imageCover}
            alt={title}
            fill
            className="object-cover rounded-lg"
          />
        </div>

        <div>
          <h3 className="font-semibold text-gray-800">{title}</h3>
          <p className="text-sm text-gray-500">{category.name}</p>
        </div>
      </div>

      {/* Price */}
      <div className="text-center font-medium text-gray-800 flex justify-center items-center space-x-1">
        <span> {price}</span> <span className="text-sm">EGP</span>
      </div>

      {/* Status */}
      <div className="flex justify-center">
        <span className="text-green-600 bg-green-50 px-3 py-1 rounded-full text-sm font-medium">
          ● In Stock
        </span>
      </div>

      {/* Actions */}
      <div className="flex justify-center items-center gap-3">
        <button
          onClick={handleAddToCart}
          className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition"
        >
          <FontAwesomeIcon icon={faShoppingCart} />
          Add to Cart
        </button>

        <button
          onClick={handleRemove}
          className="p-2 border rounded-lg text-gray-500 hover:text-red-500 hover:border-red-300 transition"
        >
          <FontAwesomeIcon icon={faTrash} />
        </button>
      </div>
    </div>
  );
}
