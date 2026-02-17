import SubcategoriesScreen from "@/features/categories/screens/subcategories.screen";
import SubcategoriesDetailsScreen from "./../../../../features/categories/screens/subcategoriesDetails.screen";

type subDetailsPageParams = {
  params: Promise<{ id: string }>;
};


export default async function subcategoryDetailspage({ params,}: subDetailsPageParams) {
   let { id } = await params;
  return (
    <>
      <SubcategoriesDetailsScreen  subID={id}/>
    </>
  );
}


