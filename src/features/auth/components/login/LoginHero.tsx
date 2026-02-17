import Image from "next/image";
import groceryImage from "../../../../assests/images/grocery.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBicycle, faClock, faShield } from "@fortawesome/free-solid-svg-icons";

export default function LoginHero() {
  return (
    <>
      <main className="signupHero py-15 flex flex-col justify-center items-center gap-1 ">
        <div className="content-area space-y-7  max-w-100">
          <Image alt="" src={groceryImage} className="shadow-sm" />
          <div className="first-section  text-center space-y-4">
            <h2 className="title text-3xl font-bold uppercaser">
              Fresh Groceries Delivered
            </h2>
            <p className="description">
              Join thousands of happy customers who enjoy fresh groceries
              delivered right to their doorstep.
            </p>
          </div>
          <div className="flex gap-5 justify-center">
            <p className="text-sm text-gray-500">
              <FontAwesomeIcon icon={faBicycle} className="text-primary-600 pe-1"/>
              Free Delivery
            </p>
             <p className="text-sm text-gray-500">
              <FontAwesomeIcon icon={faShield} className="text-primary-600 pe-1"/>
              Secure Payment
            </p>
             <p className="text-sm text-gray-500">
              <FontAwesomeIcon icon={faClock} className="text-primary-600 pe-1"/>
              24/7 Support
            </p>
          </div>
        </div>
      </main>
    </>
  );
}
