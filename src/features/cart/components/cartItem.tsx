"use client";
import { Product } from "@/features/products/types/products.types";
import { faBoxOpen, faTrash } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import Link from "next/link";
import { CartItem as CartItemType } from "../types/cart.types";
import { toast } from "react-toastify";
import {
  removeProductFromCart,
  updateProductQuantity,
} from "../server/cart.actions";
import Swal from "sweetalert2";
import { removeProduct, setCartInfo } from "../store/cart.slice";

import { useAppDispatch } from "@/store/store";

export default function CartItem({ info }: { info: CartItemType }) {
  const { count, price, product, _id } = info;
  const dispatch = useAppDispatch();

  const {
    title,
    description,
    imageCover,
    brand,
    ratingsAverage,
    category,
    createdAt,
    quantity,
  } = product;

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
      dispatch(removeProduct({ id: product._id }));
      const reponse = await removeProductFromCart(_id);
      toast.success("deleted successfully");
    }
  };

  const handleUpdate = async (newCount: number) => {
    if (newCount < 1) return;
    try {
      const response = await updateProductQuantity(product._id, newCount);
      dispatch(setCartInfo(response));
    } catch (error) {}
  };

  return (
    <>
      <div className="flex justify-between bg-white rounded-xl shadow-sm p-5 items-end">
        <div className="4 flex gap-8 items-center ">
          <div className="flex flex-col gap-2 items-end">
            <Image
              src={imageCover}
              alt={title}
              width={300}
              height={300}
              className="w-28 h-28 object-cover rounded-lg border"
            />
            <span className="text-xs text-white bg-primary-600 px-1 py-1 rounded-full w-14 h-6 flex justify-center items-center">
              In Stock
            </span>
          </div>

          <div className="flex flex-col gap-1">
            <h3 className="font-semibold text-lg ">{title}</h3>
            <p className="flex items-center">
              {" "}
              <span className="text-xs p-1  text-primary-600 bg-primary-50 me-1">
                {category.name}
              </span>
              <span className="text-xs text-gray-500">{brand?.name}</span>
            </p>

            <p className="text-green-600 font-bold mt-2 flex items-center gap-2">
              {price}
              <span className="text-gray-400 text-xs font-light">per unit</span>
            </p>

            <div className="flex items-center justify-between mt-3">
              <div className="p-1 flex items-center bg-gray-50 border border-gray-100 rounded-lg overflow-hidden">
                <button
                  onClick={() => {
                    handleUpdate(count - 1);
                  }}
                  disabled={count <= 1}
                  className="px-3 py-1 bg-gray-100 text-green-500 rounded-sm"
                >
                  -
                </button>
                <span className="px-4">{count}</span>
                <button
                  onClick={() => {
                    handleUpdate(count + 1);
                  }}
                  disabled={count > quantity}
                  className="px-3 py-1 bg-green-500 text-white rounded-sm"
                >
                  +
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-end">
          <button
            onClick={handleRemove}
            className="mt-2 text-red-500 hover:text-red-700"
          >
            <FontAwesomeIcon icon={faTrash} />
          </button>
          <div className="flex gap-1 items-center">
            <p className=" text-gray-500">Total:</p>
            <p className="font-semibold">{price * count}</p>
            <p className="text-sm">EGP</p>
          </div>
        </div>
      </div>

      
    </>
  );
}
