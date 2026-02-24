import api from '@/lib/axios';
import type { Payment, ApiResponse, PaymentFormData } from '@/types';

export const paymentService = {
    addPayment: async (paymentData: PaymentFormData): Promise<Payment> => {
        const { data } = await api.post<ApiResponse<Payment>>('/payments', paymentData);
        return data.data;
    },

    getStudentPayments: async (studentId: string): Promise<Payment[]> => {
        const { data } = await api.get<ApiResponse<Payment[]>>(`/payments/student/${studentId}`);
        return data.data;
    },
};
