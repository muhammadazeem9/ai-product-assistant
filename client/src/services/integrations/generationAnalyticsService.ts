import api from "../api/api";

export interface GenerationOverview {
  total: number;
  successful: number;
  failed: number;
  pending: number;
  successRate: number;
  failureRate: number;
  averageDuration: number;
}

export interface DailyGenerationTrend {
  date: string;
  total: number;
  successful: number;
  failed: number;
}

export interface TopGenerationCategory {
  category: string;
  total: number;
}

export interface GenerationAnalyticsData {
  overview: GenerationOverview;
  dailyTrends: DailyGenerationTrend[];
  topCategories: TopGenerationCategory[];
}

interface GenerationAnalyticsResponse {
  success: boolean;
  message: string;
  data: GenerationAnalyticsData;
}

export const getGenerationAnalytics =
  async (): Promise<GenerationAnalyticsData> => {
    const response = await api.get<GenerationAnalyticsResponse>(
      "/generation-analytics",
    );

    return response.data.data;
  };
