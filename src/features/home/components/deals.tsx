import Link from "next/link";
import React from "react";

export default function Deals() {
  return (
    <>
      {/* Deals Section */}
      <section className="container mx-auto px-4 py-10">
        <div className="grid md:grid-cols-2 gap-6">
          {/* Left Banner */}
          <div className="rounded-2xl p-8 text-white bg-linear-to-r from-green-800 to-green-500 relative overflow-hidden">
            <span className="inline-block bg-white/20 px-3 py-1 rounded-full text-sm mb-4">
              🔥 Deal of the Day
            </span>

            <h3 className="text-2xl font-bold mb-2">Fresh Organic Fruits</h3>
            <p className="mb-4 text-sm ">
              Get up to 40% off on selected organic fruits
            </p>

            <p className="text-lg font-bold mb-4">
              40% OFF{" "}
              <span className="text-sm font-normal">
                Use code: <b className="font-bold">ORGANIC40</b>
              </span>
            </p>

            <button className="bg-white text-green-600 px-5 py-2 rounded-full font-medium hover:bg-gray-100 transition">
              Shop Now →
            </button>
          </div>

          {/* Right Banner */}
          <div className="rounded-2xl p-8 text-white bg-linear-to-r from-orange-400 to-red-500 relative overflow-hidden">
            <span className="inline-block bg-white/20 px-3 py-1 rounded-full text-sm mb-4">
              ✨ New Arrivals
            </span>

            <h3 className="text-2xl font-bold mb-2">Exotic Vegetables</h3>
            <p className="mb-4 text-sm">
              Discover our latest collection of premium vegetables
            </p>

            <p className="text-lg font-bold mb-4">
              25% OFF{" "}
              <span className="text-sm font-normal">
                Use code: <b className="font-bold">FRESH25</b>
              </span>
            </p>

            <button className="bg-white text-orange-600 px-5 py-2 rounded-full font-medium hover:bg-gray-100 transition">
              Explore Now →
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
