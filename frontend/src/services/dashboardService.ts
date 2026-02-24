import api from '@/lib/axios';
import type { DashboardData, ApiResponse } from '@/types';

export const dashboardService = {
    getData: async (): Promise<DashboardData> => {
        const { data } = await api.get<ApiResponse<DashboardData>>('/dashboard');
        return data.data;
    },
};
