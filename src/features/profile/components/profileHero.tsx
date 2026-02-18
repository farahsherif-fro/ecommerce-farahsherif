import { faUserAlt } from "@fortawesome/free-regular-svg-icons";
import { faMap, faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

export default function ProfileHero() {
  return (
    <div>
      {/* Sidebar */}
      <aside className="bg-white rounded-lg shadow-sm p-6 space-y-6 m-5">
        <div className="flex items-center gap-3 border-b pb-4 border-gray-200">
          <div className="size-12 rounded-full bg-green-100 flex items-center justify-center">
            <FontAwesomeIcon
              icon={faUserAlt}
              className="text-primary-600 rounded-full"
            />
          </div>
          <h2 className="uppercase font-bold ">check your account</h2>
        </div>

        <ul className="space-y-4 text-sm *:cursor-pointer">
          <li className="hover:text-green-600 ">
            <Link href={"/orders"}>
              {" "}
              <FontAwesomeIcon
                icon={faUser}
                className="text-primary-600 pe-1"
              />{" "}
              My Orders{" "}
            </Link>
          </li>

          <li className="hover:text-green-600 ">
            <Link href={"/addresses"}>
              {" "}
              <FontAwesomeIcon
                icon={faMap}
                className="text-primary-600 pe-1"
              />{" "}
              my Addresses
            </Link>
          </li>

          <li className="hover:text-green-600 ">
            <Link href={"/settings"}>
              {" "}
              <FontAwesomeIcon
                icon={faUser}
                className="text-primary-600 pe-1"
              />{" "}
              Settings{" "}
            </Link>
          </li>
        </ul>
      </aside>
    </div>
  );
}
