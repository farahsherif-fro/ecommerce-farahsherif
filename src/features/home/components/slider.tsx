"use client";

import Image from "next/image";
import "swiper/css";
import "swiper/css/autoplay";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Autoplay, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide, useSwiper } from "swiper/react";
import sliderimage from "../../../../src/assests/images/home-slider-1.png";
import {
  faChevronLeft,
  faChevronRight,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

export default function Slider() {
  const swiper = useSwiper();
  return (
    <>
      <section>
        <Swiper
          modules={[Pagination, Autoplay, Navigation]}
          spaceBetween={20}
          slidesPerView={1}
          navigation={{
            prevEl: ".custom-prev",
            nextEl: ".custom-next",
          }}
          autoplay={{ delay: 3000 }}
          loop={true}
          pagination={{ clickable: true }}
          onSwiper={(swiper) => console.log(swiper)}
          onSlideChange={() => console.log("slide change")}
        >
          <SwiperSlide>
            <section className="relative h-105">
              <Image
                src={sliderimage}
                alt="Fresh vegetables"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-green-600/80"></div>

              <div className="relative container mx-auto px-6 h-full flex items-center">
                <div className="text-white max-w-lg space-y-4">
                  <h1 className="text-4xl font-bold">
                    Fresh Products Delivered <br /> to Your Door
                  </h1>
                  <p className="text-sm">Get 20% off on your first order</p>
                  <div className="flex gap-3">
                    <button className="specialbutton px-8 shadow-sm">
                     <Link href={"/shop"}>Shop Now</Link> 
                    </button>
                    <button className="border border-white px-8 py-2 rounded-md">
                      <Link href={"/shop"}> View Deals</Link>
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </SwiperSlide>
          <SwiperSlide>
            {" "}
            <section className="relative h-105">
              <Image
                src={sliderimage}
                alt="Fresh vegetables"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-green-600/80"></div>

              <div className="relative container mx-auto px-6 h-full flex items-center">
                <div className="text-white max-w-lg space-y-4">
                  <h1 className="text-4xl font-bold">
                    Premium Quality <br /> Guaranteed
                  </h1>
                  <p className="text-sm">Fresh From The Farm To Your Table</p>
                  <div className="flex gap-3">
                    <button className="specialbutton px-8 shadow-sm">
                      <Link href={"/shop"}>Shop Now</Link> 
                    </button>
                    <button className="border border-white px-8 py-2 rounded-md">
                      Learn More
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </SwiperSlide>
          <SwiperSlide>
            <section className="relative h-105">
              <Image
                src={sliderimage}
                alt="Fresh vegetables"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-green-600/80"></div>

              <div className="relative container mx-auto px-6 h-full flex items-center">
                <div className="text-white max-w-lg space-y-4">
                  <h1 className="text-4xl font-bold">
                    Fast and Free Delivery <br />
                  </h1>
                  <p className="text-sm">Same day delivery available</p>
                  <div className="flex gap-3">
                    <button className="specialbutton px-8 shadow-sm">
                      <Link href={"/shop"}>Shop Now</Link> 
                    </button>
                    <button className="border border-white px-8 py-2 rounded-md">
                      Delivery Available
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </SwiperSlide>
        </Swiper>

        <button
          className="custom-prev absolute left-4 top-1/2 translate-y-1/2 z-10 cursor-pointer
                   bg-white/90 hover:bg-white rounded-full w-10 h-10
                   flex items-center justify-center shadow opacity-85"
        >
          <FontAwesomeIcon
            icon={faChevronLeft}
            className="text-lg text-gray-700"
          />
        </button>

        <button
          className="custom-next absolute right-4 top-1/2 translate-y-1/2 z-10 cursor-pointer
                   bg-white/90 hover:bg-white rounded-full w-10 h-10
                   flex items-center justify-center shadow opacity-85"
        >
          <FontAwesomeIcon
            icon={faChevronRight}
            className="text-lg text-gray-700"
          />
        </button>
      </section>
    </>
  );
}
