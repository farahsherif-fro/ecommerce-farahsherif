import ProductsDetailsScreen from "@/features/products/screens/productsDetails.screen";
import { notFound } from "next/navigation";

type productDetailsPageParams = {
  params: Promise<{ id: string }>;
};

export default async function productDetailsPage({
  params,
}: productDetailsPageParams) {
  let { id } = await params;
  return (
    <>
      <ProductsDetailsScreen productId={id} />
    </>
  );
}

