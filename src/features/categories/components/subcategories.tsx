import { faFolderOpen, faLayerGroup } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { getAllSubCategories } from "../server/subcategories.action";

export default async function Subcategories() {
  const response = await getAllSubCategories();
  return (
    <>
      <section className="bg-linear-to-b from-green-600 to-green-400 py-15">
        <div className="container mx-auto px-8">
          <div className="text-sm text-white/80 mb-4 flex">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <span className="text-white mx-2">
              / categories / subcategories
            </span>
          </div>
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

      {/* subcategories Grid */}
      <section className="container">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 my-12 overflow-hidden ">
          {response.data.map((category) => (
            <div
              key={category.name}
              className="group flex flex-col p-6 items-start justify-start shadow-sm hover:shadow-md transition cursor-pointer rounded-xl"
            >
              <FontAwesomeIcon
                icon={faFolderOpen}
                className="text-xl text-primary-600 bg-primary-100/25 p-2 rounded-lg mb-3"
              />
              <p className="group-hover:text-primary-600 text-md font-bold text-gray-700 text-center ">
                {category.name}
              </p>
              <p className=" text-primary-600 text-xs opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
                <Link href={"/"}>Browse Products</Link>
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
