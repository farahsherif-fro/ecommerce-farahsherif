"use client";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faArrowRightFromBracket,
  faBaby,
  faBars,
  faCarBattery,
  faCartPlus,
  faChevronDown,
  faClose,
  faEnvelope,
  faFemale,
  faGift,
  faHeadphones,
  faHeart,
  faList,
  faLongArrowAltRight,
  faMale,
  faPhone,
  faPhoneAlt,
  faSearch,
  faTruck,
  faUserCircle,
  faUserPlus,
} from "@fortawesome/free-solid-svg-icons";

import {
  faEnvelopeOpen,
  faIdBadge,
  faUser,
} from "@fortawesome/free-regular-svg-icons";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import logoFC from "../../assests/images/freshcart-logo.svg";
import { useSelector } from "react-redux";
import { AppState, useAppSelector } from "@/store/store";
import useLogout from "@/features/auth/hooks/useLogout";

export default function Navbar() {
  const { logout } = useLogout();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { numOfCartItems } = useAppSelector((state) => state.cart);
  const { count } = useAppSelector((state) => state.wishlist);

  function toggleMenu() {
    setIsMenuOpen(!isMenuOpen);
  }

  const { isAuthenticated } = useSelector(
    (AppState: AppState) => AppState.auth,
  );

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 bg-white">
        <div className=" py-3 shadow-sm">
          {/* top Navbar */}
          <div className="container text-sm hidden lg:flex justify-between items-center border-b border-gray-200/45 pb-1">
            <ul className="flex justify-between items-center gap-4 *:flex *:items-center *:gap-2">
              <li>
                <FontAwesomeIcon
                  className="size-3 text-primary-600"
                  icon={faTruck}
                />
                Free Shipping on Orders 500 EGP
              </li>
              <li>
                <FontAwesomeIcon
                  className="size-3 text-primary-600"
                  icon={faGift}
                />
                New Arrivals Daily
              </li>
            </ul>

            <ul className="flex justify-between items-center gap-5">
              <li>
                <Link
                  href="callto:support@freshcart.com"
                  className="flex items-center gap-2 hover:text-primary-600"
                >
                  <FontAwesomeIcon icon={faPhone} />
                  +1 (800) 123-4567
                </Link>
              </li>
              <li>
                <Link
                  href="mailto:support@freshcart.com"
                  className="flex items-center gap-2 hover:text-primary-600"
                >
                  <FontAwesomeIcon icon={faEnvelope} />
                  support@freshcart.com
                </Link>
              </li>

              {isAuthenticated ? (
                <>
                  <li className="flex flex-col items-center justify-center  hover:text-primary-400 transition-colors duration-150 cursor-pointer">
                    <Link href={"/profile"} className=" hover:text-primary-600">
                      <FontAwesomeIcon icon={faUser} className="pe-1 " />
                      Profile
                    </Link>
                  </li>

                  <li
                    onClick={logout}
                    className="flex flex-col items-center justify-center  hover:text-primary-400 transition-colors duration-150 cursor-pointer"
                  >
                    <Link href={"/signup"} className=" hover:text-primary-600">
                      <FontAwesomeIcon
                        icon={faArrowRightFromBracket}
                        className="pe-1 "
                      />
                      Sign out
                    </Link>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link href={"/login"} className=" hover:text-primary-600">
                      <FontAwesomeIcon icon={faUser} className="pe-1 " />
                      sign in
                    </Link>
                  </li>
                  <li>
                    <Link href={"/signup"} className=" hover:text-primary-600">
                      <FontAwesomeIcon icon={faUserPlus} className="pe-1 " />
                      signup
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>

          {/* main Navbar */}
          <nav className="container flex justify-between items-center *:flex *:gap-0.5 *:items-center pt-4 pb-2 ">
            <h1 className="logo">
              <Link href={`/`}>
                <Image src={logoFC} alt="fresh cart logo" />
              </Link>
            </h1>

            <div className="relative search">
              <input
                type="text"
                className="form-control min-w-72 hidden lg:flex rounded-4xl bg-gray-100/25 text-sm py-2.5"
                placeholder="Search For Products, brands..."
              />
              <FontAwesomeIcon
                className="size-3 absolute right-1.5 hidden lg:flex bg-primary-600 p-2 rounded-full text-white"
                icon={faSearch}
              />
            </div>

            <ul className="flex space-x-4">
              <li>
                <Link href={`/`}>Home</Link>
              </li>
              <li>
                <Link href={`/shop`}>shop</Link>
              </li>
              <li className="relative group">
                <button className="flex items-center gap-1 hover:text-primary-600">
                  <Link href="/categories">Categories</Link>
                  <FontAwesomeIcon className="size-2" icon={faChevronDown} />
                </button>

                <ul
                  className="
      absolute top-full left-0 mt-2
      hidden group-hover:block
      bg-white rounded-lg shadow-lg
      w-48 py-2 z-80 "
                >
                  <li>
                    <Link
                      href="/categories"
                      className="block px-4 py-2 hover:bg-gray-100"
                    >
                      All Categories
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/subcategories"
                      className="block px-4 py-2 hover:bg-gray-100"
                    >
                      Electronics
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/subcategories"
                      className="block px-4 py-2 hover:bg-gray-100"
                    >
                      Women's Fashion
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/subcategories"
                      className="block px-4 py-2 hover:bg-gray-100"
                    >
                      Men's Fashion
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/subcategories"
                      className="block px-4 py-2 hover:bg-gray-100"
                    >
                      Beauty & Health
                    </Link>
                  </li>
                </ul>
              </li>

              <li>
                <Link href={`/brands`}>brands</Link>
              </li>
            </ul>

            <ul className="*:hidden *:lg:flex ps-1 flex items-center justify-center">
              <li className="pe-4">
                <Link
                  href={`/contact`}
                  className="flex items-center justify-center gap-2"
                >
                  {" "}
                  <FontAwesomeIcon
                    className="bg-primary-100 rounded-full text-md text-primary-600 p-2"
                    icon={faHeadphones}
                  />
                  <div className="flex-col items-center justify-center text-xs text-gray-400">
                    <div>support</div>
                    <div className="text-black">24/7 Help</div>
                  </div>
                  <span className="text-3xl text-gray-200">|</span>
                </Link>
              </li>
              <li className="pe-2">
                <Link href={`/wishlist`}>
                  {" "}
                  <div className="relative">
                    <FontAwesomeIcon
                      className="text-md text-gray-500 hover:text-primary-400  transition-colors duration-150"
                      icon={faHeart}
                    />
                    <span className="text-xs absolute top-0 -right-1 -translate-y-1/2 size-3 bg-primary-600 text-white p-2 rounded-full flex items-center justify-center">
                      {count}
                    </span>
                  </div>
                </Link>
              </li>
              <li className="pe-2">
                <Link href={`/cart`}>
                  <div className="relative">
                    {" "}
                    <FontAwesomeIcon
                      className="text-md text-gray-500 hover:text-primary-400  transition-colors duration-150"
                      icon={faCartPlus}
                    />
                    <span className="text-xs absolute top-0 -right-1 -translate-y-1/2 size-3 bg-primary-600 text-white p-2 rounded-full flex items-center justify-center">
                      {numOfCartItems}
                    </span>
                  </div>
                </Link>
              </li>

              {/* // isAuthenticated true/false */}
              {isAuthenticated ? (
                <>
                  <li className="flex flex-col items-center justify-center  hover:text-primary-400 transition-colors duration-150 cursor-pointer">
                    <Link href="/profile">
                      <FontAwesomeIcon
                        className="text-md text-gray-500 hover:text-primary-400  transition-colors duration-150"
                        icon={faUserCircle}
                      />
                    </Link>
                  </li>
                </>
              ) : (
                <>
                  <li>
                    <Link
                      href={`/login`}
                      className=" hover:text-primary-400 transition-colors duration-150 "
                    >
                      <button className="flex items-center specialbutton rounded-2xl py-1.5 hover:scale-105 duration-150">
                        {" "}
                        <FontAwesomeIcon
                          className="text-xs pe-1"
                          icon={faUser}
                        />
                        <span className="text-sm">sign in</span>
                      </button>
                    </Link>
                  </li>
                </>
              )}
            </ul>

            <button onClick={toggleMenu} className="lg:hidden">
              <FontAwesomeIcon
                className="bg-primary-500 p-2 rounded-md text-white"
                icon={faList}
              />
            </button>
          </nav>
        </div>

        {/* off-canvas  */}

        {isMenuOpen && (
          <>
            {" "}
            <div className="background  fixed inset-0 bg-black/30 z-50"></div>{" "}
            <div className="offcanvas animate-slide-in fixed inset-0 rounded-sm shadow-sm z-60 max-w-1/3 bg-white space-y-4 px-5 py-6">
              <div className="firstpart flex items-center justify-between border-b border-gray-300 py-3">
                <Link href={`/`}>
                  <Image src={logoFC} alt="fresh cart logo" />
                </Link>
                <FontAwesomeIcon icon={faClose} onClick={toggleMenu} />
              </div>

              <div className="searchPart">
                <search className="relative">
                  <input
                    type="text"
                    className="form-control sm:min-w-12 lg:min-w-52"
                    placeholder="Search For Products..."
                  />
                </search>
              </div>

              <div className="secondPart border-b border-gray-300 pb-3">
                <h3 className="font-bold">Main Menu</h3>{" "}
                <ul className="">
                  <li>
                    <Link
                      href={`/wishlist`}
                      className="py-2 flex  items-center gap-2 hover:bg-gray-300/10  hover:text-primary-400 transition-colors duration-150 "
                    >
                      {" "}
                      <FontAwesomeIcon className="size-5" icon={faHeart} />
                      <span className="text-sm">Wishlist</span>
                    </Link>
                  </li>
                  <Link
                    href={`/cart`}
                    className="flex py-2 items-center gap-2  hover:bg-gray-300/10  hover:text-primary-400 transition-colors duration-150 "
                  >
                    <FontAwesomeIcon className="size-5" icon={faCartPlus} />
                    <span className="text-sm">Cart</span>
                  </Link>
                  =
                </ul>
              </div>

              <div className="thirdPart">
                <h3 className="font-bold">Account</h3>
                <ul className="">
                  {" "}
                  {isAuthenticated ? (
                    <li
                      onClick={logout}
                      className="py-2 flex  items-center gap-2  hover:bg-gray-300/10  hover:text-primary-400 transition-colors duration-150 cursor-pointer"
                    >
                      <FontAwesomeIcon
                        className="size-5"
                        icon={faLongArrowAltRight}
                      />
                      <span className="text-sm">Logout</span>
                    </li>
                  ) : (
                    <>
                      {" "}
                      <li>
                        {" "}
                        <Link
                          href={`/Signup`}
                          className="py-2 flex  items-center gap-2  hover:bg-gray-300/10  hover:text-primary-400 transition-colors duration-150 "
                        >
                          {" "}
                          <FontAwesomeIcon
                            className="size-5"
                            icon={faUserPlus}
                          />
                          <span className="text-sm">Signup</span>
                        </Link>
                      </li>
                      <li>
                        <Link
                          href={`/Login`}
                          className="py-2 flex  items-center gap-2  hover:bg-gray-300/10  hover:text-primary-400 transition-colors duration-150 "
                        >
                          {" "}
                          <FontAwesomeIcon
                            className="size-5"
                            icon={faIdBadge}
                          />
                          <span className="text-sm">Login</span>
                        </Link>
                      </li>
                    </>
                  )}
                </ul>
              </div>
            </div>
          </>
        )}
      </header>
    </>
  );
}
