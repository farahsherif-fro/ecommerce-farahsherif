import { getAllCategories } from "@/features/categories/server/categories.action";
import { faLayerGroup } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Image from "next/image";
import Link from "next/link";

export default async function Categories() {
  const response = await getAllCategories();
  return (
    <>
      <section className="bg-linear-to-b from-green-600 to-green-400 py-15">
        <div className="container mx-auto px-8">
          <nav className="text-sm text-white/80 mb-4">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <span className="text-white mx-2">/ Categories</span>
          </nav>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center">
              <FontAwesomeIcon
                icon={faLayerGroup}
                className="text-white text-2xl"
              />
            </div>

            <div>
              <h1 className="text-3xl font-bold text-white">All Categories</h1>
              <p className="text-white/80 text-sm">
                Browse our wide range of product categories
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="container">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-6 my-12 overflow-hidden">
          {response.data.map((category) => (
            <Link
              key={category._id}
              href={`/subcategories`}
              className="group flex flex-col items-center justify-center p-3 shadow-sm hover:shadow-md transition cursor-pointer rounded-xl"
            >
              <div className="overflow-hidden w-45 h-45 rounded-md bg-gray-100 flex items-center justify-center mb-2">
                <Image
                  src={category.image}
                  alt={category.name}
                  width={300}
                  height={300}
                  sizes="300"
                  className="w-full h-full object-cover rounded-xl group-hover:transition-transform duration-300 group-hover:scale-115"
                />
              </div>

              <p className="group-hover:text-primary-600 text-sm font-semibold text-gray-700 text-center">
                {category.name}
              </p>

              <p className="mb-6 text-primary-600 text-xs opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                View Subcategories
              </p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
