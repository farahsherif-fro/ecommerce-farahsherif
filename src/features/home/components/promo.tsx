import {
  faArrowAltCircleDown,
  faBicycle,
  faHeadphones,
  faShieldAlt,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Promo() {
  const features = [
    {
      icon: faBicycle,
      title: "Free Shipping",
      des: "On orders over 500 EGP",
      colors: "bg-blue-200 text-blue-600 px-3",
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
      colors: "bg-red-200 text-red-600 px-3",
    },
    {
      icon: faHeadphones,
      title: "24/7 Support",
      des: "Dedicated support team",
      colors: "bg-violet-200 text-violet-600 px-3",
    },
  ];
  return (
    <>
      {/* FEATURES */}
      <section className=" mx-auto px-4 py-8 gap-2 bg-gray-100 *:grow">
        <ul className="container flex justify-around gap-6">
          {features.map((feature, index) => (
            <li
              key={index}
              className=" bg-white flex gap-2 justify-start ps-7 items-center w-82 py-5 rounded-lg shadow-sm"
            >
              <div
                className={`"icon" size-8 flex justify-center items-center rounded-lg ${feature.colors}`}
              >
                <FontAwesomeIcon icon={feature.icon} className="block" />
              </div>
              <div className="card-body flex flex-col justify-center ps-1.5">
                <span className="title font-semibold pb-0 text-md">
                  {feature.title}
                </span>
                <span className="description text-xs">{feature.des}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

    
    </>
  );
}
