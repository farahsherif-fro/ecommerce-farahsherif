import ShopCategories from "../components/ShopCategories";
import Deals from "../components/deals";

import FeaturedProducts from "../components/featuredProducts";
import Newsletter from "../components/newsletter";
import Promo from "../components/promo";
import Slider from "./../components/slider";

export default function HomeScreen() {
  return (
    <>
      <main className="bg-white">
        <Slider />
        <Promo />
        <ShopCategories />
        <Deals />

        <FeaturedProducts />
        <Newsletter />
      </main>
    </>
  );
}
