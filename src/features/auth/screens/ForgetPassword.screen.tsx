import React from "react";
import ForgetPasswordForm from "../components/ForgetPassword/ForgetPasswordForm";
import ForgetPasswordHero from "../components/ForgetPassword/ForgetPasswordHero";

export default function ForgetPasswordScreen() {
  return (
    <>
      <div className="grid grid-cols-2">
        <ForgetPasswordHero />
        <ForgetPasswordForm />
      </div>
    </>
  );
}
