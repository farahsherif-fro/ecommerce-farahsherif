import { getAllCategories } from "@/features/categories/server/categories.action";
import Image from "next/image";
import Link from "next/link";

export default async function ShopCategories() {
  //  keda hage el data men file el actions elly feha el data
  const response = await getAllCategories();

  return (
    <>
      <section className="container mx-auto px-4 py-10">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-3xl font-bold flex items-center gap-2">
            <span className="w-1.5 h-8 bg-green-600 " />
            Shop By <span className="text-green-600">Category</span>
          </h2>

          <button className="text-green-600 hover:underline flex items-center gap-1">
           <Link href={"/categories"}> View All Categories →</Link>
          </button>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6 gap-6 mb-12">
          {response.data.map((cat) => (
            <div
              key={cat.name}
              className="flex flex-col items-center justify-center p-4 rounded-lg shadow-sm hover:shadow-md transition cursor-pointer"
            >
              <div className="w-20 h-20 rounded-full bg-gray-100 flex items-center justify-center mb-3">
                <Image
                  src={cat.image}
                  alt={cat._id}
                  width={300}
                  height={300}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>
              <p className="text-sm font-medium text-gray-700 text-center">
                {cat.name}
              </p>
            </div>
          ))}
        </div>

       
      </section>
    </>
  );
}
