"use client";

import { faLock, faSave, faUser } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useFormState } from "react-dom";

import changePasswordAction from "@/features/auth/server/changePassword.actions";

export default function Settings() {
  const initialState = {
    success: false,
    message: "",
    errors: {},
  };

  const [state, formAction] = useFormState(changePasswordAction, initialState);

  return (
    <main className="bg-gray-100/30">
      <div className="lg:col-span-3">
        <main className="bg-gray-50 min-h-screen p-6">
          <div className="max-w-5xl mx-auto">
            <div className="mb-6">
              <h1 className="text-xl font-semibold text-gray-800">
                Account Settings
              </h1>
              <p className="text-sm text-gray-500">
                Update your profile information and change your password
              </p>
            </div>

            <div className="bg-white rounded-xl border border-gray-200 mb-6">
              <div className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-md bg-green-100 flex items-center justify-center">
                    <FontAwesomeIcon icon={faUser} />
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold text-gray-800">
                      Profile Information
                    </h2>
                    <p className="text-xs text-gray-500">
                      Update your personal details
                    </p>
                  </div>
                </div>

                <div className="space-y-4">
                  <input
                    type="text"
                    placeholder="Full Name"
                    className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm"
                  />

                  <input
                    type="email"
                    placeholder="Email Address"
                    className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm"
                  />

                  <input
                    type="text"
                    placeholder="Phone Number"
                    className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm"
                  />

                  <button className="bg-green-600 hover:bg-green-700 text-white text-sm font-medium px-4 py-2 rounded-md shadow-sm flex items-center gap-2">
                    <FontAwesomeIcon icon={faSave} /> Save Changes
                  </button>
                </div>
              </div>
            </div>

            {/*CHANGE PASSWORD SECTION */}
            <div className="bg-white rounded-xl border border-gray-200">
              <div className="p-6">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-8 h-8 rounded-md bg-orange-400 text-white flex items-center justify-center">
                    <FontAwesomeIcon icon={faLock} />
                  </div>
                  <div>
                    <h2 className="text-sm font-semibold text-gray-800">
                      Change Password
                    </h2>
                    <p className="text-xs text-gray-500">
                      Update your account password
                    </p>
                  </div>
                </div>

                <form action={formAction} className="space-y-4">
                  <div>
                    <input
                      name="currentPassword"
                      type="password"
                      placeholder="Enter your current password"
                      className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-orange-500"
                    />
                    {state.errors?.currentPassword && (
                      <p className="text-xs text-red-500 mt-1">
                        {state.errors.currentPassword}
                      </p>
                    )}
                  </div>

                  <div>
                    <input
                      name="password"
                      type="password"
                      placeholder="Enter your new password"
                      className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-orange-500"
                    />
                    {state.errors?.password && (
                      <p className="text-xs text-red-500 mt-1">
                        {state.errors.password}
                      </p>
                    )}
                  </div>

                  <div>
                    <input
                      name="rePassword"
                      type="password"
                      placeholder="Confirm your new password"
                      className="w-full border border-gray-200 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-orange-500"
                    />
                    {state.errors?.rePassword && (
                      <p className="text-xs text-red-500 mt-1">
                        {state.errors.rePassword}
                      </p>
                    )}
                  </div>

                  {state.message && (
                    <p
                      className={`text-sm ${
                        state.success ? "text-green-600" : "text-red-500"
                      }`}
                    >
                      {state.message}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="bg-orange-500 hover:bg-orange-600 text-white text-sm font-medium px-4 py-2 rounded-md shadow-sm flex items-center gap-2"
                  >
                    <FontAwesomeIcon icon={faLock} /> Change Password
                  </button>
                </form>
              </div>
            </div>
          </div>
        </main>
      </div>
    </main>
  );
}
