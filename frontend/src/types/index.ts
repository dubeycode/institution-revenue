export interface Admin {
    _id: string;
    username: string;
    role: string;
    token: string;
}

export interface Student {
    _id: string;
    name: string;
    fatherName: string;
    phone: string;
    className: string;
    admissionDate: string;
    totalFee: number;
    paidAmount: number;
    remainingAmount: number;
    status: 'Paid' | 'Pending';
    createdAt: string;
    updatedAt: string;
    payments?: Payment[];
}

export interface Payment {
    _id: string;
    studentId: string;
    amount: number;
    paymentDate: string;
    paymentMethod: 'Cash' | 'Online' | 'Cheque' | 'UPI';
    note?: string;
    createdAt: string;
}

export interface DashboardData {
    totalStudents: number;
    totalCollected: number;
    totalPending: number;
    totalFee: number;
    monthlyRevenue: MonthlyRevenue[];
    recentAdmissions: Student[];
    classDistribution: ClassDistribution[];
}

export interface MonthlyRevenue {
    month: string;
    amount: number;
    count: number;
}

export interface ClassDistribution {
    className: string;
    count: number;
}

export interface PaginatedResponse<T> {
    success: boolean;
    data: T[];
    pagination: {
        total: number;
        page: number;
        limit: number;
        pages: number;
    };
}

export interface ApiResponse<T> {
    success: boolean;
    data: T;
    message?: string;
}

export interface StudentFormData {
    name: string;
    fatherName: string;
    phone: string;
    className: string;
    admissionDate: string;
    totalFee: number;
    paidAmount?: number;
}

export interface PaymentFormData {
    studentId: string;
    amount: number;
    paymentDate: string;
    paymentMethod: string;
    note?: string;
}
