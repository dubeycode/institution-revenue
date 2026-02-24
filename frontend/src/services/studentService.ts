import api from '@/lib/axios';
import type { Student, PaginatedResponse, ApiResponse, StudentFormData } from '@/types';

interface StudentFilters {
    page?: number;
    limit?: number;
    search?: string;
    className?: string;
    status?: string;
    sortBy?: string;
    sortOrder?: string;
}

export const studentService = {
    getAll: async (filters: StudentFilters = {}): Promise<PaginatedResponse<Student>> => {
        const params = new URLSearchParams();
        Object.entries(filters).forEach(([key, value]) => {
            if (value !== undefined && value !== '') {
                params.append(key, String(value));
            }
        });
        const { data } = await api.get<PaginatedResponse<Student>>(`/students?${params.toString()}`);
        return data;
    },

    getById: async (id: string): Promise<Student> => {
        const { data } = await api.get<ApiResponse<Student>>(`/students/${id}`);
        return data.data;
    },

    create: async (studentData: StudentFormData): Promise<Student> => {
        const { data } = await api.post<ApiResponse<Student>>('/students', studentData);
        return data.data;
    },

    update: async (id: string, studentData: Partial<StudentFormData>): Promise<Student> => {
        const { data } = await api.put<ApiResponse<Student>>(`/students/${id}`, studentData);
        return data.data;
    },

    delete: async (id: string): Promise<void> => {
        await api.delete(`/students/${id}`);
    },
};
