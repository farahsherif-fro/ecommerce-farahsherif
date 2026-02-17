import {
  faAppleWhole,
  faBreadSlice,
  faCartArrowDown,
  faEgg,
  faShrimp,
  faSwimmer,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import imageCart from "../assests/images/404.svg";
import Link from "next/link";
import { faApple } from "@fortawesome/free-brands-svg-icons";

export default function NotfoundPage() {
  return (
    <div className="min-h-screen flex items-center justify-center  px-4 pt-12 py-8  bg-gray-100/35">
      <div className="text-center max-w-lg w-full space-y-6">
        <div className="flex justify-center">
          <div className="text-green-200 text-8xl font-bold flex items-center justify-between">
            4
            <div className="size-32  text-center opacity-75">
              <Image alt=" " src={imageCart} />
            </div>
            4
          </div>
        </div>

        <h1 className="text-2xl font-bold">Oops! Page Not Found</h1>

        <div className="text-gray-500 text-sm">
          The page you’re looking for seems to have gone shopping!
          <p className="pt-2 text-xs">
            Don’t worry, our fresh products are still available for you.
          </p>
        </div>

        <div className="flex justify-center gap-4 flex-wrap">
          <Link href={"/"} className="specialbutton text-white min-w-52">
            Back to Home
          </Link>

          <button className="contrastbutton">Search Products</button>
        </div>

        <div className="categories pt-4 space-y-3">
          <p className="text-gray-600 font-bold">
            Or explore our popular categories
          </p>

          <div className="flex justify-center gap-2 text-sm">
            <div className="flex flex-col font-bold items-center gap-1 p-3 py-5 bg-white rounded-md hover:bg-gray-100 cursor-pointer">
              <FontAwesomeIcon
                icon={faAppleWhole}
                className="text-primary-600 pb-2"
              />
              <span>Fruits & Vegetables</span>
            </div>
            <div className="flex flex-col font-bold items-center gap-1 p-3 py-5 bg-white rounded-md hover:bg-gray-100 cursor-pointer">
              <FontAwesomeIcon icon={faEgg} className="text-primary-600 pb-2" />
              <span>Dairy & Eggs</span>
            </div>
            <div className="flex flex-col font-bold items-center gap-1 p-3 py-5 bg-white rounded-md hover:bg-gray-100 cursor-pointer">
              <FontAwesomeIcon
                icon={faBreadSlice}
                className="text-primary-600 pb-2"
              />
              <span>Bakery & Snacks</span>
            </div>
            <div className="flex flex-col font-bold items-center gap-1 p-3 py-5 bg-white rounded-md hover:bg-gray-100 cursor-pointer">
              <FontAwesomeIcon
                icon={faShrimp}
                className="text-primary-600 pb-2"
              />
              <span>Meat & Seafood</span>
            </div>
          </div>
        </div>

        <div className="pt-6 bg-white space-y-2 text-sm text-gray-500 py-4">
          <p className="font-medium text-gray-700">Need Help?</p>
          <p>Our customer support team is here to assist you 24/7</p>

          <div className="flex justify-center gap-4 flex-wrap text-green-600">
            <span>+1 (800) 123-4567</span>
            <span>support@freshcart.com</span>
            <span>Live Chat</span>
          </div>
        </div>
      </div>
    </div>
  );
}
