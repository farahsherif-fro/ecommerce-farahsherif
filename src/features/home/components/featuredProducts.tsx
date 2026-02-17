import Products from "@/features/products/components/products";
import { getProducts } from "@/features/products/server/products.action";

export default async function FeaturedProducts() {
  const response = await getProducts();

  return (
    <>
      <section className=" mx-auto px-4 py-10">
        <div className="container flex items-center justify-between mb-3">
          <h2 className="text-3xl font-bold flex items-center gap-2">
            <span className="w-1.5 h-8 bg-green-600" />
            Featured <span className="text-green-600">Products</span>
          </h2>
        </div>
        <div className="px-25 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6 py-10">
          {response.data.map((product) => (
            <Products key={product._id} info={product} />
          ))}
        </div>
      </section>
    </>
  );
}
