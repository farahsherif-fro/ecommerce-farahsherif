export interface WishlistSubcategory {
  _id: string;
  name: string;
  slug: string;
  category: string;
}

export interface WishlistCategory {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

export interface WishlistBrand {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

export interface WishlistProduct {
  sold: number;
  images: string[];
  subcategory: WishlistSubcategory[];
  ratingsQuantity: number;

  _id: string;
  id: string;

  title: string;
  slug: string;
  description: string;
  quantity: number;
  price: number;

  imageCover: string;

  category: WishlistCategory;
  brand: WishlistBrand;

  ratingsAverage: number;

  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface WishlistResponse {
  status: string;
  count: number;
  data: WishlistProduct[];
}
