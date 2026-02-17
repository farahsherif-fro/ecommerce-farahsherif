"use client";

import Image from "next/image";
import logoFC from "../../assests/images/freshcart-logo.svg";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebookF,
  faTwitter,
  faInstagram,
  faPinterestP,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import {
  faAddressBook,
  faArrowAltCircleDown,
  faBicycle,
  faEnvelope,
  faHeadphones,
  faLocation,
  faPhone,
  faShieldAlt,
} from "@fortawesome/free-solid-svg-icons";

export default function Footer() {
  const features = [
    {
      icon: faBicycle,
      title: "Free Shipping",
      des: "On orders over 500 EGP",
      colors: "bg-primary-200 text-primary-600 px-3",
    },
    {
      icon: faShieldAlt,
      title: "Secure Payment",
      des: "100% secure transactions",
      colors: "bg-primary-200 text-primary-600 px-3",
    },
    {
      icon: faArrowAltCircleDown,
      title: "Easy Returns",
      des: "14-day return policy",
      colors: "bg-primary-200 text-primary-600 px-3",
    },
    {
      icon: faHeadphones,
      title: "24/7 Support",
      des: "Dedicated support team",
      colors: "bg-primary-200 text-primary-600 px-3",
    },
  ];
  return (
    <footer>
      {/* FEATURES */}
      <section className=" mx-auto px-4 py-2 gap-2 bg-primary-100/35 *:grow">
        <ul className="container flex justify-around gap-6">
          {features.map((feature, index) => (
            <li
              key={index}
              className="  flex gap-2 justify-start ps-7 items-center w-82 py-5 rounded-lg "
            >
              <div
                className={`"icon" size-8 flex justify-center items-center rounded-lg ${feature.colors}`}
              >
                <FontAwesomeIcon icon={feature.icon} className="block" />
              </div>
              <div className="card-body flex flex-col justify-center ps-1.5">
                <span className="title font-semibold pb-0 text-md text-xs">
                  {feature.title}
                </span>
                <span className="description text-xs">{feature.des}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <footer className="bg-linear-to-b from-slate-900 to-slate-950 text-gray-300">
        <div className="container mx-auto py-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-2 p-4 space-y-3">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <Link href="/" className="mb-4 inline-block">
                  <Image
                    src={logoFC}
                    alt="FreshCart Logo"
                    className="bg-white p-3 rounded-xl"
                  />
                </Link>
              </div>

              <p className="text-sm text-gray-400 mb-6 max-w-90">
                FreshCart is your one-stop destination for quality products.
                From fashion to electronics, we bring you the best brands at
                competitive prices with a seamless shopping experience.
              </p>

              <ul className="space-y-3 text-sm">
                <li className="flex items-center gap-2">
                  <span className="text-green-500">
                    <FontAwesomeIcon icon={faPhone} />
                  </span>{" "}
                  +1 (800) 123-4567
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">
                    <FontAwesomeIcon icon={faEnvelope} />
                  </span>{" "}
                  support@freshcart.com
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-green-500">
                    <FontAwesomeIcon icon={faLocation} />
                  </span>
                  123 Commerce Street, New York, NY 10001
                </li>
              </ul>

              <div className="flex gap-3 mt-6">
                {[
                  <FontAwesomeIcon icon={faFacebookF} />,
                  <FontAwesomeIcon icon={faTwitter} />,
                  <FontAwesomeIcon icon={faInstagram} />,
                  <FontAwesomeIcon icon={faYoutube} />,
                ].map((icon, i) => (
                  <div
                    key={i}
                    className="w-9 h-9 flex items-center justify-center rounded-full bg-slate-800 hover:bg-green-600 transition cursor-pointer"
                  >
                    <span className="text-white text-sm">{icon}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Shop */}
            <div className="lg:col-span-1">
              <h3 className="text-white font-semibold mb-4">Shop</h3>
              <ul className="space-y-3 text-sm">
                <li className="hover:text-green-500 cursor-pointer">
                  All Products
                </li>
                <li className="hover:text-green-500 cursor-pointer">
                  Categories
                </li>
                <li className="hover:text-green-500 cursor-pointer">Brands</li>
                <li className="hover:text-green-500 cursor-pointer">
                  Electronics
                </li>
                <li className="hover:text-green-500 cursor-pointer">
                  Men's Fashion
                </li>
                <li className="hover:text-green-500 cursor-pointer">
                  Women's Fashion
                </li>
              </ul>
            </div>

            {/* Account */}
            <div className="lg:col-span-1">
              <h3 className="text-white font-semibold mb-4">Account</h3>
              <ul className="space-y-3 text-sm">
                <li className="hover:text-green-500 cursor-pointer">
                  My Account
                </li>
                <li className="hover:text-green-500 cursor-pointer">
                  Order History
                </li>
                <li className="hover:text-green-500 cursor-pointer">
                  Wishlist
                </li>
                <li className="hover:text-green-500 cursor-pointer">
                  Shopping Cart
                </li>
                <li className="hover:text-green-500 cursor-pointer">Sign In</li>
                <li className="hover:text-green-500 cursor-pointer">
                  Create Account
                </li>
              </ul>
            </div>

            {/* Support */}
            <div className="lg:col-span-1">
              <h3 className="text-white font-semibold mb-4">Support</h3>
              <ul className="space-y-3 text-sm">
                <li className="hover:text-green-500 cursor-pointer">
                  Contact Us
                </li>
                <li className="hover:text-green-500 cursor-pointer">
                  Help Center
                </li>
                <li className="hover:text-green-500 cursor-pointer">
                  Shipping Info
                </li>
                <li className="hover:text-green-500 cursor-pointer">
                  Returns & Refunds
                </li>
                <li className="hover:text-green-500 cursor-pointer">
                  Track Order
                </li>
              </ul>
            </div>

            {/* Legal */}
            <div className="lg:col-span-1">
              <h3 className="text-white font-semibold mb-4">Legal</h3>
              <ul className="space-y-3 text-sm">
                <li className="hover:text-green-500 cursor-pointer">
                  Privacy Policy
                </li>
                <li className="hover:text-green-500 cursor-pointer">
                  Terms of Service
                </li>
                <li className="hover:text-green-500 cursor-pointer">
                  Cookie Policy
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </footer>
  );
}
