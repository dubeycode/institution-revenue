const Student = require('../models/Student');
const Payment = require('../models/Payment');

// @desc    Get all students (paginated, searchable, filterable)
// @route   GET /api/students
exports.getStudents = async (req, res, next) => {
    try {
        const {
            page = 1,
            limit = 10,
            search = '',
            className = '',
            status = '',
            sortBy = 'createdAt',
            sortOrder = 'desc',
        } = req.query;

        const query = {};

        // Search by name
        if (search) {
            query.name = { $regex: search, $options: 'i' };
        }

        // Filter by class
        if (className) {
            query.className = className;
        }

        // Filter by status
        if (status) {
            query.status = status;
        }

        const total = await Student.countDocuments(query);
        const students = await Student.find(query)
            .sort({ [sortBy]: sortOrder === 'asc' ? 1 : -1 })
            .skip((parseInt(page) - 1) * parseInt(limit))
            .limit(parseInt(limit));

        res.status(200).json({
            success: true,
            data: students,
            pagination: {
                total,
                page: parseInt(page),
                limit: parseInt(limit),
                pages: Math.ceil(total / parseInt(limit)),
            },
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get single student
// @route   GET /api/students/:id
exports.getStudent = async (req, res, next) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: 'Student not found',
            });
        }

        // Get payment history for this student
        const payments = await Payment.find({ studentId: student._id }).sort({
            paymentDate: -1,
        });

        res.status(200).json({
            success: true,
            data: { ...student.toObject(), payments },
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Create student
// @route   POST /api/students
exports.createStudent = async (req, res, next) => {
    try {
        const student = await Student.create(req.body);

        res.status(201).json({
            success: true,
            data: student,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Update student
// @route   PUT /api/students/:id
exports.updateStudent = async (req, res, next) => {
    try {
        let student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: 'Student not found',
            });
        }

        // Update fields
        Object.keys(req.body).forEach((key) => {
            student[key] = req.body[key];
        });

        // Save triggers pre-save hook for auto-calculations
        await student.save();

        res.status(200).json({
            success: true,
            data: student,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete student
// @route   DELETE /api/students/:id
exports.deleteStudent = async (req, res, next) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                success: false,
                message: 'Student not found',
            });
        }

        // Delete associated payments
        await Payment.deleteMany({ studentId: student._id });
        await Student.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: 'Student and associated payments deleted',
        });
    } catch (error) {
        next(error);
    }
};
