import React from "react";
import {
  shippingAdressSchema,
  shippingAdressValues,
} from "./../schemas/checkout.schema";
import { FieldErrors, UseFormRegister } from "react-hook-form";

interface shippingAddressFormProps {
  register: UseFormRegister<shippingAdressValues>;
  errors: FieldErrors<shippingAdressValues>;
}

export default function ShippingForm({
  register,
  errors,
}: shippingAddressFormProps) {
  return (
    <>
      <div className="bg-white rounded-xl shadow-sm border border-gray-100">
        <div className="bg-green-600 text-white px-6 py-4 rounded-t-xl font-medium">
          Shipping Address
          <p className="text-xs">Where should we deliver your order?</p>
        </div>
        <div className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium mb-1">City *</label>
            <input
              type="text"
              placeholder="e.g. Cairo, Alexandria, Giza"
              className="w-full border border-gray-100 text-sm rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              {...register("city")}
            />
            {errors.city && (
              <p className="text-sm text-red-500 flex items-center gap-3">
                <span className="inline-block bg-red-500 w-1 h-1"></span>
                {errors.city.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Street Address *
            </label>
            <input
              type="text"
              placeholder="Street name, building number, floor, apartment..."
              className="w-full border border-gray-100 text-sm  rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              {...register("details")}
            />
            {errors.details && (
              <p className="text-sm text-red-500 flex items-center gap-3">
                <span className="inline-block bg-red-500 w-1 h-1"></span>
                {errors.details.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">
              Phone Number *
            </label>
            <input
              type="text"
              placeholder="01xxxxxxxxx"
              className="w-full border border-gray-100 text-sm  rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-green-500"
              {...register("phone")}
            />
            {errors.phone && (
              <p className="text-sm text-red-500 flex items-center gap-3">
                <span className="inline-block bg-red-500 w-1 h-1"></span>
                {errors.phone.message}
              </p>
            )}
          </div>
        </div>{" "}
      </div>
    </>
  );
}
