const express = require('express');
const router = express.Router();
const {
    getStudents,
    getStudent,
    createStudent,
    updateStudent,
    deleteStudent,
} = require('../controllers/studentController');
const { protect } = require('../middleware/auth');
const validate = require('../middleware/validate');
const { studentSchema, updateStudentSchema } = require('../utils/validators');

router.use(protect); // All student routes are protected

router.route('/')
    .get(getStudents)
    .post(validate(studentSchema), createStudent);

router.route('/:id')
    .get(getStudent)
    .put(validate(updateStudentSchema), updateStudent)
    .delete(deleteStudent);

module.exports = router;
