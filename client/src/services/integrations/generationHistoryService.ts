import api from "../api/api";
export type GenerationStatus = "pending" | "success" | "failed";

export interface GenerationHistoryItem {
  _id: string;
  productName: string;
  category: string;
  features: string[];
  status: GenerationStatus;
  errorMessage: string | null;
  duration: number;
  model: string;
  product: {
    _id: string;
    name: string;
    status: string;
  } | null;
  createdAt: string;
  updatedAt: string;
}

export interface GenerationHistoryPagination {
  currentPage: number;
  limit: number;
  totalRecords: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface GenerationHistoryResponse {
  success: boolean;
  message: string;
  data: {
    history: GenerationHistoryItem[];
    pagination: GenerationHistoryPagination;
  };
}

export interface GenerationHistoryParams {
  page?: number;
  limit?: number;
  status?: GenerationStatus;
  search?: string;
}

export const getGenerationHistory = async (
  params: GenerationHistoryParams = {},
): Promise<GenerationHistoryResponse> => {
  const response = await api.get<GenerationHistoryResponse>(
    "/generation-history",
    { params },
  );

  return response.data;
};
