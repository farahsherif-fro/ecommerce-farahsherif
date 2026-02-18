"use client";

import { faBox, faShoppingBasket } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import React, { useEffect, useState } from "react";
import { getUserOrders } from "../server/orders.actions";
import OrderCard from "../components/orderCard";
import { useAppSelector } from "@/store/store";
import { OrdersResponse } from "../types/orders.types";

export default function OrdersScreen() {
  const { userInfo } = useAppSelector((state) => state.auth);
  const [orders, setOrders] = useState<OrdersResponse>([]);

  useEffect(() => {
    if (!userInfo?.id) return;

    const id = userInfo.id;

    const fetchOrders = async () => {
      const response = await getUserOrders({ id });
      setOrders(response);
    };

    fetchOrders();
  }, [userInfo]);

  if (!userInfo?.id) return null;

  if (!orders || orders.length === 0) {
    return (
      <div className=" flex items-center justify-center px-4">
        <div className="max-w-sm text-center">
          <div className="w-30 h-30 rounded-3xl bg-gray-100 flex items-center justify-center mx-auto mb-6">
            <FontAwesomeIcon icon={faBox} className="text-4xl text-gray-400" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-3">
            No orders yet
          </h2>
          <p className="text-gray-500 mb-8 text-sm ">
            When you place orders, they'll appear here
            <br />
            so you can track them.
          </p>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-primary-600 hover:bg-primary-700 text-white py-3.5"
          >
            <FontAwesomeIcon icon={faShoppingBasket} />
            Start Shopping
          </Link>
        </div>
      </div>
    );
  }
  return (
    <>
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-6">
            <Link href="/" className="hover:text-primary-600 transition">
              Home
            </Link>
            <span className="text-gray-300">/</span>
            <span className="text-gray-800 font-medium">My Orders</span>
          </nav>

          {/* Title Section */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-3xl bg-linear-to-br from-primary-500 to-primary-600 flex items-center justify-center">
                <FontAwesomeIcon icon={faBox} className="text-2xl text-white" />
              </div>
              <div>
                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                  My Orders
                </h1>

                <p className="text-gray-500 text-sm mt-0.5">
                  track and manage your {orders.length} orders
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="space-y-3">
          {orders.map((order) => (
            <OrderCard key={order._id} orderInfo={order} />
          ))}
        </div>
      </div>
    </>
  );
}
