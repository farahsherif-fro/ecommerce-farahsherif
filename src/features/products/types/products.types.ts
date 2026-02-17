export interface Product {
  _id: string;
  title: string;
  slug: string;
  description: string;

  price: number;
  priceAfterDiscount?: number;
  quantity: number;
  sold: number;

  imageCover: string;
  images: string[];

  category: Category;
  brand?: Brand;
  subcategories?: SubCategory[];

  ratingsAverage: number;
  ratingsQuantity: number;

  createdAt: string;
  updatedAt: string;
}

export interface Category {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

export interface SubCategory {
  _id: string;
  name: string;
  slug: string;
  category: string;
}

export interface Brand {
  _id: string;
  name: string;
  slug: string;
  image: string;
}

export interface ProductsResponse {
  results: number;
  metadata?: {
    currentPage: number;
    numberOfPages: number;
    limit: number;
  };
  data: Product[];
}

export interface SingleProductResponse {
  data: Product;
}

