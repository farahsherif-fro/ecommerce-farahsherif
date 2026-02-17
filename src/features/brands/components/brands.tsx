"use client";
import React from "react";
import { getAllBrands } from "../server/brands.action";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLayerGroup, faTags } from "@fortawesome/free-solid-svg-icons";
import Image from "next/image";
import { Brand, BrandsResponse } from "../types/brands.types";

export default function BrandsItems({ info }: { info: Brand }) {
  const { _id, createdAt, image, slug, name, updatedAt } = info;

  return (
    <>
      {/* Categories Grid */}
      <div className="group flex flex-col items-center justify-center p-3 shadow-sm hover:shadow-md transition cursor-pointer rounded-xl">
        <div className="overflow-hidden w-45 h-45 rounded-md flex items-center justify-center mb-2">
          <Image
            src={image}
            alt={name}
            width={300}
            height={300}
            className="w-half h-half object-cover rounded-xl group-hover:transition-transform duration-300 group-hover:scale-115 "
          />
        </div>{" "}
        <p className="group-hover:text-violet-600 text-sm font-semibold text-gray-700 text-center ">
          {name}
        </p>
        <p className="mb-6 text-violet-600 text-xs opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <Link href={"/subcategories"}> View Subcategories</Link>
        </p>
      </div>
    </>
  );
}
