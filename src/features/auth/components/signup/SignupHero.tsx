import {
  faBicycle,
  faImage,
  faLeaf,
  faStar,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import imageReview from "../../../../assests/images/review-author.png";
import Image from "next/image";

export default function SignupHero() {
  const cards = [
    {
      icon: faLeaf,
      title: "Fresh & Organic",
      des: "Premium quality products sourced directly from farms",
    },
    {
      icon: faBicycle,
      title: "Fast Delivery",
      des: "Same-day delivery available in most areas",
    },
    {
      icon: faUser,
      title: "Secure Shopping",
      des: "Your data and payments are completely secure",
    },
  ];

  return (
    <>
      <main className="signupHero py-10 flex flex-col justify-start items-center gap-4 min-h-full">
        <div className="content-area space-y-7  max-w-120">
          <div className="first-section">
            <h2 className="title text-3xl font-bold uppercase ">
              Welcome to
              <span className="ps-1.5 bg-linear-to-r from-primary-600 to-primary-400 bg-clip-text text-transparent">
                FreshCart
              </span>
            </h2>
            <p className="description">
              Join thousands of happy customers who enjoy fresh groceries
              delivered right to their doorstep.
            </p>
          </div>

          <div className="cards">
            <ul className="flex flex-col gap-4">
              {cards.map((card, index) => (
                <li
                  key={index}
                  className="hover:scale-105 transition-transform duration-300  flex flex-row gap-2 items-center  py-2 rounded-2xl "
                >
                  <div
                    className="size-8 flex justify-center items-center rounded-lg bg-primary-200 text-primary-600 px-3"
                  >
                    <FontAwesomeIcon icon={card.icon} className=" block " />
                  </div>
                  <div className="card-body text-sm flex flex-col justify-center items-start ps-1.5 space-y-0">
                    <h4 className="title font-bold">{card.title}</h4>
                    <div className="description font-light">{card.des}</div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="review shadow-sm rounded-xl bg-white px-6 py-4">
            <div className="flex gap-4 items-center">
              <Image alt="review" src={imageReview} className="size-11"></Image>
              <div className="space-y-0">
                <h3 className="font-semibold text-md">Sarah Johnson</h3>

                <FontAwesomeIcon
                  icon={faStar}
                  className="text-yellow-300 text-xs"
                />
                <FontAwesomeIcon
                  icon={faStar}
                  className="text-yellow-300 text-xs"
                />
                <FontAwesomeIcon
                  icon={faStar}
                  className="text-yellow-300 text-xs"
                />
                <FontAwesomeIcon
                  icon={faStar}
                  className="text-yellow-300 text-xs"
                />
                <FontAwesomeIcon
                  icon={faStar}
                  className="text-yellow-300 text-xs"
                />
              </div>
            </div>

            <p className="text-sm pt-2 italic text-gray-400">
              “FreshCart has completely changed how I shop for groceries. The
              quality is amazing and delivery is always on time!”
            </p>
          </div>
        </div>
      </main>
    </>
  );
}
