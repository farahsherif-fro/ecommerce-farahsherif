import { getProductById } from "../server/products.action";
import { notFound } from "next/navigation";
import ProductDetails from "../components/productDetails/productDetails";

export default async function ProductsDetailsScreen({
  productId,
}: {
  productId: string;
}) {
  try {
    const response = await getProductById({ id: productId });

    if (!response?.data) return notFound();

    return <ProductDetails product={response.data} />;
  } catch {
    return notFound();
  }
}
