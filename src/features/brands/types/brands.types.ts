export interface Brand {
  _id: string;
  name: string;
  slug: string;
  image: string;
  createdAt: string;
  updatedAt: string;
};

export interface PaginationMetadata {
  currentPage: number;
  numberOfPages: number;
  limit: number;
  nextPage?: number;
};
export interface BrandsResponse {
  results: number;
  metadata: PaginationMetadata;
  data: Brand[];
};

export interface SingleBrandResponse {
  data: Brand;
}
