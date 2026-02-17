import LoginForm from "../components/login/LoginForm";
import LoginHero from "../components/login/LoginHero";

export default function LoginScreen() {
  return <>
   <main className="">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-2 py-4 px-20">
            <div className="lg:col-span-1">
              {" "}
              <LoginHero />
            </div>
            <div className="lg:col-span-1">
              {" "}
              <LoginForm />
            </div>
          </div>
        </main>
  </>;
}
