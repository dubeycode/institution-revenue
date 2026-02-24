const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');

// Generate JWT token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRE || '7d',
    });
};

// @desc    Login admin
// @route   POST /api/auth/login
exports.login = async (req, res, next) => {
    try {
        const { username, password } = req.body;

        if (!username || !password) {
            return res.status(400).json({
                success: false,
                message: 'Please provide username and password',
            });
        }

        // Find admin and include password field
        const admin = await Admin.findOne({ username }).select('+password');

        if (!admin) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials',
            });
        }

        const isMatch = await admin.matchPassword(password);

        if (!isMatch) {
            return res.status(401).json({
                success: false,
                message: 'Invalid credentials',
            });
        }

        const token = generateToken(admin._id);

        res.status(200).json({
            success: true,
            data: {
                _id: admin._id,
                username: admin.username,
                role: admin.role,
                token,
            },
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get current admin
// @route   GET /api/auth/me
exports.getMe = async (req, res, next) => {
    try {
        const admin = await Admin.findById(req.admin._id);
        res.status(200).json({
            success: true,
            data: admin,
        });
    } catch (error) {
        next(error);
    }
};
