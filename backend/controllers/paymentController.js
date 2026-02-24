const Payment = require('../models/Payment');
const Student = require('../models/Student');

// @desc    Add payment
// @route   POST /api/payments
exports.addPayment = async (req, res, next) => {
    try {
        const { studentId, amount, paymentDate, paymentMethod, note } = req.body;

        // Find the student
        const student = await Student.findById(studentId);
        if (!student) {
            return res.status(404).json({
                success: false,
                message: 'Student not found',
            });
        }

        // Check if payment exceeds remaining amount
        if (amount > student.remainingAmount) {
            return res.status(400).json({
                success: false,
                message: `Payment amount (${amount}) exceeds remaining fee (${student.remainingAmount})`,
            });
        }

        // Create payment record
        const payment = await Payment.create({
            studentId,
            amount,
            paymentDate: paymentDate || Date.now(),
            paymentMethod: paymentMethod || 'Cash',
            note: note || '',
        });

        // Update student's paid amount
        student.paidAmount += amount;
        await student.save(); // pre-save hook recalculates remainingAmount & status

        res.status(201).json({
            success: true,
            data: payment,
            student: {
                paidAmount: student.paidAmount,
                remainingAmount: student.remainingAmount,
                status: student.status,
            },
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get payments for a student
// @route   GET /api/payments/student/:studentId
exports.getStudentPayments = async (req, res, next) => {
    try {
        const payments = await Payment.find({
            studentId: req.params.studentId,
        }).sort({ paymentDate: -1 });

        res.status(200).json({
            success: true,
            data: payments,
        });
    } catch (error) {
        next(error);
    }
};
