import api from '@/lib/axios';
import type { Admin, ApiResponse } from '@/types';

export const authService = {
    login: async (username: string, password: string): Promise<Admin> => {
        const { data } = await api.post<ApiResponse<Admin>>('/auth/login', {
            username,
            password,
        });
        return data.data;
    },

    getMe: async (): Promise<Admin> => {
        const { data } = await api.get<ApiResponse<Admin>>('/auth/me');
        return data.data;
    },
};
