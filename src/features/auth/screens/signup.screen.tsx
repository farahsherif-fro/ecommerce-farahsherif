import SignupForm from "../components/signup/SignupForm";
import SignupHero from "../components/signup/SignupHero";

export default function SignupScreen() {
  return (
    <>
      <main className="">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 py-4 px-20">
          <div className="lg:col-span-1">
            {" "}
            <SignupHero />
          </div>
          <div className="lg:col-span-1">
            {" "}
            <SignupForm />
          </div>
        </div>
      </main>
    </>
  );
}
