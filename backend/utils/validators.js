const { z } = require('zod');

const loginSchema = z.object({
    username: z.string().min(1, 'Username is required'),
    password: z.string().min(1, 'Password is required'),
});

const studentSchema = z.object({
    name: z.string().min(1, 'Student name is required'),
    fatherName: z.string().min(1, 'Father name is required'),
    phone: z.string().min(1, 'Phone number is required'),
    className: z.enum(['6th', '7th', '8th', '9th', '10th', '11th', '12th', 'Dropper'], {
        errorMap: () => ({ message: 'Please select a valid class' }),
    }),
    admissionDate: z.string().optional(),
    totalFee: z.coerce.number().min(0, 'Total fee must be positive'),
    paidAmount: z.coerce.number().min(0).optional(),
});

const updateStudentSchema = z.object({
    name: z.string().min(1).optional(),
    fatherName: z.string().min(1).optional(),
    phone: z.string().min(1).optional(),
    className: z.enum(['6th', '7th', '8th', '9th', '10th', '11th', '12th', 'Dropper']).optional(),
    admissionDate: z.string().optional(),
    totalFee: z.coerce.number().min(0).optional(),
    paidAmount: z.coerce.number().min(0).optional(),
});

const paymentSchema = z.object({
    studentId: z.string().min(1, 'Student ID is required'),
    amount: z.number().min(1, 'Amount must be at least 1'),
    paymentDate: z.string().optional(),
    paymentMethod: z.enum(['Cash', 'Online', 'Cheque', 'UPI']).optional(),
    note: z.string().optional(),
});

module.exports = {
    loginSchema,
    studentSchema,
    updateStudentSchema,
    paymentSchema,
};
