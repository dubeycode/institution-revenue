const express = require('express');
const router = express.Router();
const { login, getMe } = require('../controllers/authController');
const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { loginSchema } = require('../utils/validators');

router.post('/login', validate(loginSchema), login);
router.get('/me', protect, getMe);

module.exports = router;
