const mongoose = require('mongoose');

const studentSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, 'Student name is required'],
            trim: true,
        },
        fatherName: {
            type: String,
            required: [true, 'Father name is required'],
            trim: true,
        },
        phone: {
            type: String,
            required: [true, 'Phone number is required'],
            trim: true,
        },
        className: {
            type: String,
            required: [true, 'Class is required'],
            enum: ['6th', '7th', '8th', '9th', '10th', '11th', '12th', 'Dropper'],
        },
        admissionDate: {
            type: Date,
            default: Date.now,
        },
        totalFee: {
            type: Number,
            required: [true, 'Total fee is required'],
            min: 0,
        },
        paidAmount: {
            type: Number,
            default: 0,
            min: 0,
        },
        remainingAmount: {
            type: Number,
            default: 0,
            min: 0,
        },
        status: {
            type: String,
            enum: ['Paid', 'Pending'],
            default: 'Pending',
        },
    },
    { timestamps: true }
);

// Auto-calculate remainingAmount and status before saving
studentSchema.pre('save', function (next) {
    this.remainingAmount = this.totalFee - this.paidAmount;
    if (this.remainingAmount < 0) this.remainingAmount = 0;
    this.status = this.remainingAmount <= 0 ? 'Paid' : 'Pending';
    next();
});

// Also handle findOneAndUpdate
studentSchema.pre('findOneAndUpdate', function (next) {
    const update = this.getUpdate();
    if (update.totalFee !== undefined || update.paidAmount !== undefined) {
        // We'll handle this in the controller to ensure accuracy
    }
    next();
});

module.exports = mongoose.model('Student', studentSchema);
