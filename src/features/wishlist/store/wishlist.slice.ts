import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { WishlistProduct, WishlistResponse } from "../types/wishlist.types";
import { Product } from "./../../products/types/products.types";

export interface WishlistState {
  count: number;
  products: WishlistProduct[];
  isLoading: boolean;
  error: string | null;
  cartId: string | null;
}

const initialState: WishlistState = {
  cartId: null,
  count: 0,
  products: [],
  isLoading: false,
  error: null,
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {
    removeProduct: function (state, action: PayloadAction<{ id: string }>) {
      const productId = action.payload.id;

      const productExists = state.products.find(
        (item) => item._id === productId,
      );

      if (productExists) {
        state.products = state.products.filter(
          (item) => item._id !== productId,
        );

        state.count = state.products.length;
      }
    },
  },
});

export const wishlistReducer = wishlistSlice.reducer;
export const { removeProduct } = wishlistSlice.actions;
