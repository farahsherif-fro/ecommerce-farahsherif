import Image from "next/image";
import groceryImage from "../../../../assests/images/grocery.jpg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faLock } from "@fortawesome/free-solid-svg-icons";

export default function ForgetPasswordHero() {
  return (
    <>
      <main className="signupHero py-10 flex flex-col justify-center items-center min-h-full">
        <div className="content-area space-y-7  max-w-100 flex items-center flex-col">
          <div className="bg-white p-5 shadow-md rounded-2xl ">
            <FontAwesomeIcon
              icon={faLock}
              className="text-9xl text-primary-600 bg-primary-100/25 px-5 py-7 rounded-2xl "
            />
          </div>
          <div className="first-section  text-center space-y-4">
            <h2 className="title text-3xl font-bold uppercaser">
              Reset Your Password
            </h2>
            <p className="description">
              Don't worry, it happens to the best of us. We'll help you get back
              into your account in no time.
            </p>
          </div>
        </div>
      </main>
    </>
  );
}
