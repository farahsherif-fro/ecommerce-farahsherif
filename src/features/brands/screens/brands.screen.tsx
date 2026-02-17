import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Brands from "../components/brands";
import { getAllBrands } from "../server/brands.action";
import Link from "next/link";
import { faTags } from "@fortawesome/free-solid-svg-icons";
import BrandsItems from "../components/brands";

export default async function BrandsScreen() {
  const response = await getAllBrands();
  return (
    <>
      <section className="bg-linear-to-b from-violet-600 to-violet-400 py-15">
        <div className="container mx-auto px-8 ">
          <div className="text-sm text-white/80 mb-4 flex">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <span className="text-white mx-2">/ brands</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">
              <FontAwesomeIcon icon={faTags} className="text-white text-2xl" />
            </div>

            <div>
              <h1 className="text-3xl font-bold text-white">Top Brands</h1>
              <p className="text-white/80 text-sm">
                Shop from your favorite brands
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container">
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-6 my-12 overflow-hidden">
          {response.data.map((product) => (
            <BrandsItems key={product._id} info={product} />
          ))}
        </div>
      </section>
    </>
  );
}
