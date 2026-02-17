import {
  faFacebook,
  faInstagram,
  faLinkedin,
  faTwitter,
} from "@fortawesome/free-brands-svg-icons";
import {
  faClock,
  faEnvelope,
  faHeadphonesAlt,
  faMapMarkerAlt,
  faPhoneAlt,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";

export default function Contact() {
  return (
    <>
      <section className="bg-linear-to-b from-green-600 to-green-400 py-15">
        <div className="container mx-auto px-8">
          <nav className="text-sm text-white/80 mb-4">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <span className="text-white mx-2">/ Contact Us</span>
          </nav>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">
              <FontAwesomeIcon
                icon={faHeadphonesAlt}
                className="text-white text-2xl"
              />
            </div>

            <div>
              <h1 className="text-3xl font-bold text-white">Contact Us</h1>
              <p className="text-white/80 text-sm">
                We'd love to hear from you. Get in touch with our team.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* LEFT SIDE */}
          <div className="space-y-6">
            <div className="p-5 bg-white rounded-xl shadow-sm flex gap-4">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                <FontAwesomeIcon icon={faPhoneAlt} />
              </div>
              <div>
                <h4 className="font-semibold">Phone</h4>
                <p className="text-sm text-gray-500">Mon–Fri from 8am to 6pm</p>
                <p className="text-green-600 font-medium">+1 (800) 123-4567</p>
              </div>
            </div>

            <div className="p-5 bg-white rounded-xl shadow-sm flex gap-4">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                <FontAwesomeIcon icon={faEnvelope} />
              </div>
              <div>
                <h4 className="font-semibold">Email</h4>
                <p className="text-sm text-gray-500">
                  We’ll respond within 24 hours
                </p>
                <p className="text-green-600 font-medium">
                  support@freshcart.com
                </p>
              </div>
            </div>

            <div className="p-5 bg-white rounded-xl shadow-sm flex gap-4">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                <FontAwesomeIcon icon={faMapMarkerAlt} />
              </div>
              <div>
                <h4 className="font-semibold">Office</h4>
                <p className="text-sm text-gray-500">
                  123 Commerce Street
                  <br />
                  New York, NY 10001
                  <br />
                  United States
                </p>
              </div>
            </div>

            <div className="p-5 bg-white rounded-xl shadow-sm flex gap-4">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                <FontAwesomeIcon icon={faClock} />
              </div>
              <div>
                <h4 className="font-semibold">Business Hours</h4>
                <p className="text-sm text-gray-500">
                  Monday – Friday: 8am – 6pm
                  <br />
                  Saturday: 9am – 4pm
                  <br />
                  Sunday: Closed
                </p>
              </div>
            </div>

            <div className="p-5 bg-white rounded-xl shadow-sm">
              <h4 className="font-semibold mb-3">Follow Us</h4>
              <div className="flex gap-3 text-gray-500">
                <span className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center hover:bg-green-100 hover:text-green-600 cursor-pointer">
                  <FontAwesomeIcon icon={faFacebook} />
                </span>
                <span className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center hover:bg-green-100 hover:text-green-600 cursor-pointer">
                  <FontAwesomeIcon icon={faTwitter} />
                </span>
                <span className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center hover:bg-green-100 hover:text-green-600 cursor-pointer">
                  <FontAwesomeIcon icon={faInstagram} />
                </span>
                <span className="w-9 h-9 rounded-full bg-gray-100 flex items-center justify-center hover:bg-green-100 hover:text-green-600 cursor-pointer">
                  <FontAwesomeIcon icon={faLinkedin} />
                </span>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE FORM */}
          <div className="lg:col-span-2">
            <form className="space-y-4  bg-white rounded-xl shadow-sm p-8">
              <h3 className="text-xl font-bold mb-1">
                <FontAwesomeIcon
                  icon={faEnvelope}
                  className="text-primary-600 pe-1"
                />
                Send us a Message
              </h3>
              <p className="text-sm text-gray-500 mb-6">
                Fill out the form and we’ll get back to you
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="John Doe"
                  className="border border-gray-100 rounded-lg px-4 py-2 w-full focus:ring-2 focus:ring-green-500 outline-none"
                />
                <input
                  type="email"
                  placeholder="john@example.com"
                  className="border border-gray-100 rounded-lg px-4 py-2 w-full focus:ring-2 focus:ring-green-500 outline-none"
                />
              </div>

              <select className="border border-gray-100 rounded-lg px-4 py-2 w-full focus:ring-2 focus:ring-green-500 outline-none">
                <option>Select a subject</option>
                <option>Order Support</option>
                <option>Shipping Question</option>
                <option>Returns & Refunds</option>
                <option>Products Informations</option>
                <option>Feedback & Suggestions</option>
                <option>other</option>
              </select>

              <textarea
                rows={5}
                placeholder="How can we help you?"
                className="border border-gray-100 rounded-lg px-4 py-2 w-full focus:ring-2 focus:ring-green-500 outline-none"
              />

              <button className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition flex items-center gap-2">
                Send Message →
              </button>
            </form>
            {/* HELP CENTER */}
            <div className="mt-10 bg-green-50 rounded-xl p-6 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-green-100 text-green-600 flex items-center justify-center font-bold">
                ?
              </div>
              <div>
                <h4 className="font-semibold">Looking for quick answers?</h4>
                <p className="text-sm text-gray-600">
                  Check out our Help Center for FAQs about orders, shipping,
                  returns, and more.
                </p>
                <a className="text-green-600 font-medium inline-block mt-1 cursor-pointer">
                  Visit Help Center →
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
