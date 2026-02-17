import React from "react";
import ProfileHero from "./profileHero";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faAddressBook, faLocation } from "@fortawesome/free-solid-svg-icons";

export default function Addresses() {
  return (
    <>
      <main className="bg-gray-100/30">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-2 p-4">
          <div className="lg:col-span-1">
            {" "}
            <ProfileHero />
          </div>
          <div className="lg:col-span-3">
            {" "}
            <main className="bg-gray-50 min-h-screen p-6">
              <div className="max-w-5xl mx-auto">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h1 className="text-xl font-semibold text-gray-800">
                      My Addresses
                    </h1>
                    <p className="text-sm text-gray-500">
                      Manage your saved delivery addresses
                    </p>
                  </div>

                  <button className="bg-green-600 hover:bg-green-700 text-white text-sm font-medium px-4 py-2 rounded-md shadow-sm flex items-center gap-2">
                    <span className="text-lg">+</span>
                    Add Address
                  </button>
                </div>

                <div className="bg-white rounded-xl border border-gray-200 p-10 flex flex-col items-center justify-center text-center">
                  <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-4">
                   < FontAwesomeIcon icon={faLocation} />
                  </div>

                  <h2 className="text-md font-semibold text-gray-800 mb-2">
                    No Addresses Yet
                  </h2>

                  <p className="text-sm text-gray-500 mb-6 max-w-md">
                    Add your first delivery address to make checkout faster and
                    easier.
                  </p>

                  <button className="bg-green-600 hover:bg-green-700 text-white text-sm font-medium px-6 py-2 rounded-md shadow-sm flex items-center gap-2">
                    <span className="text-lg">+</span>
                    Add Your First Address
                  </button>
                </div>
              </div>
            </main>
          </div>{" "}
        </div>
      </main>
    </>
  );
}
