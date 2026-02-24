const Student = require('../models/Student');
const Payment = require('../models/Payment');

// @desc    Get dashboard analytics
// @route   GET /api/dashboard
exports.getDashboard = async (req, res, next) => {
    try {
        // Total students
        const totalStudents = await Student.countDocuments();

        // Total fee collected and pending
        const feeAggregation = await Student.aggregate([
            {
                $group: {
                    _id: null,
                    totalCollected: { $sum: '$paidAmount' },
                    totalPending: { $sum: '$remainingAmount' },
                    totalFee: { $sum: '$totalFee' },
                },
            },
        ]);

        const totalCollected = feeAggregation[0]?.totalCollected || 0;
        const totalPending = feeAggregation[0]?.totalPending || 0;
        const totalFee = feeAggregation[0]?.totalFee || 0;

        // Monthly revenue (last 12 months)
        const twelveMonthsAgo = new Date();
        twelveMonthsAgo.setMonth(twelveMonthsAgo.getMonth() - 12);

        const monthlyRevenue = await Payment.aggregate([
            {
                $match: {
                    paymentDate: { $gte: twelveMonthsAgo },
                },
            },
            {
                $group: {
                    _id: {
                        year: { $year: '$paymentDate' },
                        month: { $month: '$paymentDate' },
                    },
                    amount: { $sum: '$amount' },
                    count: { $sum: 1 },
                },
            },
            {
                $sort: { '_id.year': 1, '_id.month': 1 },
            },
        ]);

        // Format monthly revenue
        const months = [
            'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
            'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
        ];

        const formattedMonthlyRevenue = monthlyRevenue.map((item) => ({
            month: `${months[item._id.month - 1]} ${item._id.year}`,
            amount: item.amount,
            count: item.count,
        }));

        // Recent admissions (last 10)
        const recentAdmissions = await Student.find()
            .sort({ createdAt: -1 })
            .limit(10)
            .select('name className admissionDate totalFee status phone');

        // Class-wise distribution
        const classDistribution = await Student.aggregate([
            {
                $group: {
                    _id: '$className',
                    count: { $sum: 1 },
                },
            },
            {
                $sort: { _id: 1 },
            },
        ]);

        const formattedClassDistribution = classDistribution.map((item) => ({
            className: item._id,
            count: item.count,
        }));

        res.status(200).json({
            success: true,
            data: {
                totalStudents,
                totalCollected,
                totalPending,
                totalFee,
                monthlyRevenue: formattedMonthlyRevenue,
                recentAdmissions,
                classDistribution: formattedClassDistribution,
            },
        });
    } catch (error) {
        next(error);
    }
};
