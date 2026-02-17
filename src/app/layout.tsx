import Footer from "@/components/shared/Footer";
import Navbar from "@/components/shared/Navbar";
import { ReactNode } from "react";
import "../../src/styles/globals.css";
import "../library/fontawesome";
import Providers from "@/components/providers/providers";

import { Exo } from "next/font/google";
import { verifytoken } from "@/features/auth/server/auth.actions";
import { getLoggedUserCart } from "@/features/cart/server/cart.actions";
import { getLoggedUserWishlist } from "@/features/wishlist/server/wishlist.actions";

import { CartState } from "@/features/cart/store/cart.slice";
import { WishlistState } from "@/features/wishlist/store/wishlist.slice";

const exo = Exo({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-exo",
});


let cartState: CartState = {
  cartId: null,
  numOfCartItems: 0,
  totalCartPrice: 0,
  products: [],
  error: null,
  isLoading: false,
};

let wishlistState: WishlistState = {
  count: 0,
  products: [],
  error: null,
  isLoading: false,
};



export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const authResponse = await verifytoken();

  if (authResponse.isAuthenticated) {
    try {
      // ==========================
      // Fetch Cart
      // ==========================
      const cartResponse = await getLoggedUserCart();

      cartState = {
        cartId: cartResponse.cartId,
        numOfCartItems: cartResponse.numOfCartItems,
        totalCartPrice: cartResponse.data.totalCartPrice,
        products: cartResponse.data.products,
        error: null,
        isLoading: false,
      };

      // ==========================
      // Fetch Wishlist
      // ==========================
      const wishlistResponse = await getLoggedUserWishlist();

      wishlistState = {
        count: wishlistResponse.count,
        products: wishlistResponse.data,
        error: null,
        isLoading: false,
      };
    } catch (error) {
      // If any request fails, default states remain
    }
  }

  return (
    <html lang="en">
      <body className={`${exo.className} font-medium pt-28`}>
        <Providers
          preloadedState={{
            auth: authResponse,
            cart: cartState,
            wishlist: wishlistState,
          }}
        >
          <Navbar />
          {children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
