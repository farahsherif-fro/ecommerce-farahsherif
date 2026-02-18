import React from "react";
import { Order } from "../types/orders.types";
import {
  faBox,
  faCalendarDays,
  faCircleCheck,
  faClock,
  faLocationPin,
  faLocationPinLock,
  faTimesCircle,
  faTruck,
  faTruckLoading,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function OrderCard({ orderInfo }: { orderInfo: Order }) {
  function getStatus() {
    if (orderInfo.isDelivered) {
      return {
        label: "Delivered",
        icon: faCircleCheck,
        colors: {
          background: "bg-green-100",
          text: "text-green-600",
          border: "border-green-300",
        },
      };
    }

    if (orderInfo.isPaid) {
      return {
        label: "On the way",
        icon: faTruck,
        colors: {
          background: "bg-blue-100",
          text: "text-blue-600",
          border: "border-blue-300",
        },
      };
    }

    return {
      label: "Processing",
      icon: faTimesCircle,
      colors: {
        background: "bg-yellow-100",
        text: "text-yellow-600",
        border: "border-yellow-300",
      },
    };
  }

  const status = getStatus();
  return (
    <>
      <div className="bg-white rounded-2xl shadow-sm p-6 border">
        {/* Header */}
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-4">
            {orderInfo.cartItems[0] && (
              <img
                src={orderInfo.cartItems[0].product.imageCover}
                alt="product"
                className="w-20 h-20 rounded-xl object-cover border"
              />
            )}

            <div>
              <div className="flex items-center gap-2 mb-2">
                {orderInfo.cartItems.length > 1 && (
                  <span className="bg-gray-200 text-xs px-2 py-1 rounded-full">
                    {orderInfo.cartItems.length - 1}
                  </span>
                )}

                <span
                  className={`${status.colors.background} ${status.colors.border} ${status.colors.text} text-xs px-3 py-1 rounded-full`}
                >
                  <FontAwesomeIcon icon={status.icon} /> {status.label}
                </span>
              </div>

              <p className="font-semibold text-gray-800 text-xl">
                # {orderInfo.id}
              </p>

              <div className="flex items-center gap-2 text-sm text-gray-500 mt-1">
                <span>
                  <FontAwesomeIcon
                    icon={faCalendarDays}
                    className="text-gray-600"
                  />
                  {orderInfo.createdAt}
                </span>
                <span>
                  <FontAwesomeIcon icon={faBox} className="text-gray-600" />
                </span>
                {orderInfo.cartItems.reduce((acc, el) => (acc += el.count), 0)}
                <span>
                  {" "}
                  <FontAwesomeIcon
                    icon={faLocationPin}
                    className="text-gray-600"
                  />
                </span>
                {orderInfo.shippingAddress.city}
              </div>

              <h3 className="mt-3 font-semibold text-lg text-gray-900 flex items-baseline gap-1">
                {orderInfo.totalOrderPrice}
                <span className="text-sm text-gray-400">EGP</span>
              </h3>
            </div>
          </div>
        </div>

        {/* Order Items */}
        <div className="border-t pt-4">
          <p className="text-sm font-medium text-gray-700 mb-4">Order Items</p>
          <div className="space-y-3">
            {orderInfo.cartItems.map((item) => (
              <div
                key={item._id}
                className="flex items-center gap-4 p-4 bg-white rounded-xl"
              >
                <div className="w-15 h-15 rounded-xl bg-gray-50 p-2 shrink-0">
                  <img
                    src={item.product.imageCover}
                    alt={item.product.title}
                    className="w-full h-full object-contain"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 truncate">
                    {item.product.title}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">
                    <span className="font-medium text-gray-700">
                      {item.count}
                    </span>{" "}
                    {item.price.toLocaleString()} EGP
                  </p>
                </div>

                <div className="text-right shrink-0">
                  <p className="text-lg font-bold text-gray-900">
                    {(item.count * item.price).toLocaleString()}
                  </p>
                  <p className="text-xs text-gray-400">EGP</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-6 ">
            {/* Delivery Address */}
            <div className="space-y-2 mt-3">
              <p className="font-medium text-primary-500 flex items-baseline gap-2">
                Delivery Address:{" "}
                <span className="text-xs text-gray-700">
                  {orderInfo.shippingAddress.details}
                </span>
              </p>
              <p className="text-sm text-primary-500 flex items-baseline gap-2">
                city:
                <span className="text-xs text-gray-700">
                  {orderInfo.shippingAddress.city}
                </span>
              </p>

              <p className="text-sm text-primary-500 flex items-baseline gap-2">
                phone:
                <span className="text-xs text-gray-700">
                  {orderInfo.shippingAddress.phone}
                </span>
              </p>
            </div>

            {/* Order Summary */}
            <div className="bg-primary-200 rounded-xl p-4">
              <p className="font-medium text-gray-800 mb-3">Order Summary</p>

              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Subtotal</span>
                <span>
                  {orderInfo.totalOrderPrice - orderInfo.shippingPrice}
                </span>
              </div>

              <div className="flex justify-between text-sm text-gray-600 mb-2">
                <span>Shipping</span>
                <span>{orderInfo.shippingPrice}</span>
              </div>

              <div className="flex justify-between font-semibold text-gray-900 mt-4">
                <span>Total</span>
                <span>{orderInfo.totalOrderPrice}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
