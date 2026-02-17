import { faApple, faGooglePlay } from "@fortawesome/free-brands-svg-icons";
import {
  faEnvelope,
  faMailReply,
  faMessage,
  faMobile,
  faStar,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Newsletter() {
  return (
    <>
      <section className="container mx-auto px-3 py-14">
        <div className="px-12 py-15 rounded-3xl shadow-sm bg-linear-to-br from-green-50 to-white p-10 grid lg:grid-cols-3 gap-10 items-center">
          {/* LEFT — Newsletter */}
          <div className="col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <FontAwesomeIcon
                icon={faEnvelope}
                className="w-25 h-25 p-3 rounded-md shadow-sm bg-green-500 flex items-center justify-center text-white text-xl"
              />
              <div>
                <p className="text-sm font-semibold text-green-600">
                  NEWSLETTER
                </p>
                <p className="text-xs text-gray-500">50,000+ subscribers</p>
              </div>
            </div>

            <h2 className="text-4xl font-bold mb-3 leading-snug">
              Get the Freshest Updates <br />
              <span className="text-green-600">Delivered Free</span>
            </h2>

            <p className="text-gray-600 mb-6">
              Weekly recipes, seasonal offers & exclusive member perks.
            </p>

            <div className="flex flex-nowrap gap-3 mb-6">
              {[
                "Fresh Picks Weekly",
                "Free Delivery Codes",
                "Members-Only Deals",
              ].map((item) => (
                <span
                  key={item}
                  className="flex items-center gap-2 px-6 py-4 rounded-sm shadow-md bg-white text-sm text-gray-700"
                >
                  <span className="w-2 h-2 bg-green-500" />
                  {item}
                </span>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mb-3">
              <input
                type="email"
                placeholder="you@example.com"
                className="flex-1 px-5 py-3 rounded-xl border focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <button className="px-6 py-3 rounded-xl bg-green-600 text-white font-medium hover:bg-green-700 transition flex items-center justify-center gap-2">
                Subscribe →
              </button>
            </div>

            <p className="text-xs text-gray-500">
              Unsubscribe anytime. No spam, ever.
            </p>
          </div>

          {/* RIGHT — App Promo */}
          <div className="col-span-1 rounded-2xl bg-linear-to-br from-slate-900 to-slate-800 p-8 text-white">
            <span className="inline-block mb-4 text-xs px-3 py-1 rounded-full bg-green-500/20 text-green-400">
              <FontAwesomeIcon icon={faMobile} /> MOBILE APP
            </span>

            <h3 className="text-2xl font-bold mb-2">Shop Faster on Our App</h3>

            <p className="text-sm text-gray-300 mb-6">
              Get app-exclusive deals & 15% off your first order.
            </p>

            <div className="space-y-3 mb-6">
              <button className="w-full flex items-center gap-3 bg-slate-700 hover:bg-slate-600 transition p-4 rounded-xl">
                <FontAwesomeIcon icon={faApple} />
                <div className="text-left">
                  <p className="text-xs text-gray-300">Download on the</p>
                  <p className="font-semibold">App Store</p>
                </div>
              </button>

              <button className="w-full flex items-center gap-3 bg-slate-700 hover:bg-slate-600 transition p-4 rounded-xl">
                <FontAwesomeIcon icon={faGooglePlay} />
                <div className="text-left">
                  <p className="text-xs text-gray-300">Get it on</p>
                  <p className="font-semibold">Google Play</p>
                </div>
              </button>
            </div>

            <div className="flex items-center gap-2 text-sm text-gray-300">
              <div className="flex text-yellow-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <FontAwesomeIcon icon={faStar} key={i} />
                ))}
              </div>
              <span>4.9 · 100K+ downloads</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
