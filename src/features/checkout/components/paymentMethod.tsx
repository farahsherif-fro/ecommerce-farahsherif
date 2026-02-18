import { faCashApp } from "@fortawesome/free-brands-svg-icons";
import { faCheck, faCreditCard } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

interface paymentMethodsProps {
  selectedMethod: "cash" | "card";
  changeMethod: (method: "cash" | "card") => void;
}

export default function PaymentMethod({
  selectedMethod,
  changeMethod,
}: paymentMethodsProps) {
  return (
    <>
      <div className="bg-green-600 text-white px-6 py-4 rounded-t-xl font-medium">
        Payment Method
        <p className="text-xs">Choose how you'd like to pay</p>
      </div>

      <div className="p-6 space-y-4">
        <button
          onClick={() => {
            changeMethod("cash");
          }}
          className="w-full text-left"
        >
          <div
            className={`${
              selectedMethod == "cash"
                ? "bg-primary-100 text-primary-600 shadow-md"
                : "bg-gray-100 text-gray-400"
            } border border-gray-100 rounded-xl p-4 flex items-center justify-between cursor-pointer hover:border-green-600 transition`}
          >
            <div>
              <h3 className="font-bold">
                {" "}
                <FontAwesomeIcon icon={faCashApp} />
                Cash on Delivery
              </h3>
              <p className="text-xs text-gray-500">
                Pay when your order arrives at your doorstep
              </p>
            </div>
            {selectedMethod == "cash" ? (
              <FontAwesomeIcon icon={faCheck} className="font-bold"/>
            ) : (
              ""
            )}{" "}
          </div>
        </button>

        {/* Pay Online */}
        <button
          onClick={() => {
            changeMethod("card");
          }}
          className="w-full text-left"
        >
          <div
            className={`${
              selectedMethod == "card"
                ? "bg-primary-100 text-primary-600 shadow-md"
                : "bg-gray-100 text-gray-400"
            } border border-gray-100 rounded-xl p-4 flex items-center justify-between cursor-pointer hover:border-green-600 transition`}
          >
            <div>
              <h3 className="font-bold space-y-1">
                <FontAwesomeIcon icon={faCreditCard} />
                Pay Online
              </h3>
              <p className="text-xs text-gray-500">
                Secure payment with Credit/Debit Card via Stripe
              </p>
            </div>
            {selectedMethod == "card" ? (
              <FontAwesomeIcon icon={faCheck} className="font-bold"/>
            ) : (
              ""
            )}{" "}
          </div>
        </button>
      </div>
    </>
  );
}
