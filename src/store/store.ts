import { authReducer, AuthState } from "@/features/auth/store/auth.slice";
import { cartReducer, CartState } from "@/features/cart/store/cart.slice";
import {
  wishlistReducer,
  WishlistState,
} from "@/features/wishlist/store/wishlist.slice";
import { configureStore } from "@reduxjs/toolkit";
import { useDispatch, useSelector } from "react-redux";

export type PreloadedState = {
  auth: AuthState;
  cart: CartState;
  wishlist: WishlistState;
};

export function createStore(preloadedState: PreloadedState) {
  const myStore = configureStore({
    reducer: {
      auth: authReducer,
      cart: cartReducer,
      wishlist: wishlistReducer,
    },
    preloadedState,
  });

  return myStore;
}

export type AppStore = ReturnType<typeof createStore>;
export type AppState = ReturnType<AppStore["getState"]>;

export const useAppSelector = useSelector.withTypes<AppState>();

// nnnee
export type AppDispatch = AppStore["dispatch"];
export const useAppDispatch = useDispatch.withTypes<AppDispatch>();
