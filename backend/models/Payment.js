const mongoose = require('mongoose');

const paymentSchema = new mongoose.Schema(
    {
        studentId: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Student',
            required: [true, 'Student ID is required'],
        },
        amount: {
            type: Number,
            required: [true, 'Payment amount is required'],
            min: [1, 'Amount must be at least 1'],
        },
        paymentDate: {
            type: Date,
            default: Date.now,
        },
        paymentMethod: {
            type: String,
            enum: ['Cash', 'Online', 'Cheque', 'UPI'],
            default: 'Cash',
        },
        note: {
            type: String,
            trim: true,
            default: '',
        },
    },
    { timestamps: true }
);

module.exports = mongoose.model('Payment', paymentSchema);
