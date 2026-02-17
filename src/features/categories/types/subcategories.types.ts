export interface SubCategory {
  _id: string;
  name: string;
  slug: string;
  category: string;
  createdAt: string;
  updatedAt: string;
}

export interface PaginationMetadata {
  currentPage: number;
  numberOfPages: number;
  limit: number;
  nextPage?: number;
}

export interface SubCategoriesResponse {
  results: number;
  metadata: PaginationMetadata;
  data: SubCategory[];
}

export interface SingleSubcategoryResponse {
  data: SubCategory;
}
