import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { WishlistProduct, WishlistResponse } from "../types/wishlist.types";

export interface WishlistState {
  count: number;
  products: WishlistProduct[];
  isLoading: boolean;
  error: string | null;
}

const initialState: WishlistState = {
  count: 0,
  products: [],
  isLoading: false,
  error: null,
};

const wishlistSlice = createSlice({
  name: "wishlist",
  initialState,
  reducers: {},
});

export const wishlistReducer = wishlistSlice.reducer;
