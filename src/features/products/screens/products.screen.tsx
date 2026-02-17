import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Products from "../components/products";
import { getProducts } from "../server/products.action";
import { faLayerGroup } from "@fortawesome/free-solid-svg-icons";
import Link from "next/link";

export default async function ProductsScreen() {
  const response = await getProducts();

  return (
    <>
      <section className="bg-linear-to-b from-green-600 to-green-400 py-15">
        <div className="container mx-auto px-8">
          <div className="text-sm text-white/80 mb-4 flex">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <span className="text-white mx-2">/ All Products</span>
          </div>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">
              <FontAwesomeIcon
                icon={faLayerGroup}
                className="text-white text-2xl"
              />
            </div>

            <div>
              <h1 className="text-3xl font-bold text-white">All Products</h1>
              <p className="text-white/80 text-sm">
                Explore our complete product collection
              </p>
            </div>
          </div>
        </div>
      </section>

      <div className="px-25 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 py-10">
        {response.data.map((product) => (
          <Products key={product._id} info={product} />
        ))}
      </div>
    </>
  );
}
