import api from "../api/api.ts";

export interface DashboardRecentProduct {
  _id: string;
  name: string;
  category: string;
  status: "draft" | "approved" | "rejected";
  createdAt: string;
}

export interface WeeklyActivity {
  date: string;
  day: string;
  count: number;
}

export interface DashboardStats {
  totalProducts: number;
  draftProducts: number;
  approvedProducts: number;
  rejectedProducts: number;
  recentProducts: DashboardRecentProduct[];
  weeklyActivity: WeeklyActivity[];
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export const dashboardService = {
  getStats: async (): Promise<DashboardStats> => {
    const response =
      await api.get<ApiResponse<DashboardStats>>("/dashboard/stats");

    return response.data.data;
  },
};
