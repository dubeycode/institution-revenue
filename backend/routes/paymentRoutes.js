const express = require('express');
const router = express.Router();
const { addPayment, getStudentPayments } = require('../controllers/paymentController');
const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { paymentSchema } = require('../utils/validators');

router.use(protect);

router.post('/', validate(paymentSchema), addPayment);
router.get('/student/:studentId', getStudentPayments);

module.exports = router;
