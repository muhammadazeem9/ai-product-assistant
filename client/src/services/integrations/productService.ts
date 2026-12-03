import api from "../../services/api/api";

// Product status supported by the backend.
export type ProductStatus = "draft" | "approved" | "rejected";

// Product FAQ structure.
export interface ProductFAQ {
  question: string;
  answer: string;
}

// Product structure matching the MongoDB model.
export interface Product {
  _id: string;
  name: string;
  category: string;
  features: string[];

  seoTitle: string;
  metaDescription: string;
  slug: string;
  primaryKeyword: string;
  relatedKeywords: string[];
  shortDescription: string;
  description: string;
  faqs: ProductFAQ[];
  imageAltText: string;

  status: ProductStatus;
  createdAt: string;
  updatedAt: string;
}

// Standard API response.
interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

// Product listing response.
export interface ProductListData {
  products: Product[];
  pagination: {
    currentPage: number;
    limit: number;
    totalProducts: number;
    totalPages: number;
    hasNextPage: boolean;
    hasPreviousPage: boolean;
  };
}

// Product listing filters.
export interface ProductQuery {
  page?: number;
  limit?: number;
  status?: ProductStatus;
  category?: string;
  search?: string;
}

// Data required to generate a product.
export interface GenerateProductInput {
  name: string;
  category: string;
  features: string[];
  additionalInfo: string;
}

// Fields accepted by the backend update validator.
export type UpdateProductInput = Partial<
  Pick<
    Product,
    | "name"
    | "category"
    | "features"
    | "seoTitle"
    | "metaDescription"
    | "slug"
    | "primaryKeyword"
    | "relatedKeywords"
    | "shortDescription"
    | "description"
    | "faqs"
    | "imageAltText"
  >
>;

export const productService = {
  // Get products with pagination and filters.
  getProducts: async (params: ProductQuery = {}): Promise<ProductListData> => {
    const response = await api.get<ApiResponse<ProductListData>>("/products", {
      params,
    });

    return response.data.data;
  },

  // Get one product by its MongoDB ID.
  getProductById: async (productId: string): Promise<Product> => {
    const response = await api.get<ApiResponse<{ product: Product }>>(
      `/products/${productId}`,
    );

    return response.data.data.product;
  },

  // Generate AI content and create a draft product.
  generateProduct: async (
    productData: GenerateProductInput,
  ): Promise<Product> => {
    const response = await api.post<ApiResponse<{ product: Product }>>(
      "/products/generate-description",
      productData,
    );

    return response.data.data.product;
  },

  // Update product information and SEO content.
  updateProduct: async (
    productId: string,
    productData: UpdateProductInput,
  ): Promise<Product> => {
    const response = await api.patch<ApiResponse<{ product: Product }>>(
      `/products/${productId}`,
      productData,
    );

    return response.data.data.product;
  },

  // Approve or reject a draft product.
  updateProductStatus: async (
    productId: string,
    status: "approved" | "rejected",
  ): Promise<Product> => {
    const response = await api.patch<ApiResponse<{ product: Product }>>(
      `/products/${productId}/status`,
      { status },
    );

    return response.data.data.product;
  },

  // Soft-delete a product.
  deleteProduct: async (productId: string): Promise<Product> => {
    const response = await api.delete<ApiResponse<{ product: Product }>>(
      `/products/${productId}`,
    );

    return response.data.data.product;
  },
};
