const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const {
  getAllEmployees,
  getMyProfile,
  updateMyProfile,
  getEmployee,
  createEmployee,
  updateEmployee,
  deleteEmployee,
} = require('../controllers/employeeController');
const { protect, authorize } = require('../middleware/auth');
const validate = require('../middleware/validate');

const DEPARTMENTS = ['HR', 'Engineering', 'Marketing', 'Sales', 'Finance', 'Operations', 'IT', 'Design'];

const employeeValidation = [
  body('name').trim().isLength({ min: 2 }).withMessage('Employee name must be at least 2 characters'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('phone').trim().notEmpty().withMessage('Phone number is required'),
  body('department').isIn(DEPARTMENTS).withMessage('Valid department is required'),
  body('designation').trim().notEmpty().withMessage('Designation is required'),
  body('status').optional().isIn(['Active', 'Inactive']).withMessage('Status must be Active or Inactive'),
  body('salary').optional().isNumeric().withMessage('Salary must be a number'),
];

router.use(protect);

// Employee self-service profile routes
router.get('/me', getMyProfile);
router.put(
  '/me',
  [
    body('phone').optional().trim().notEmpty().withMessage('Phone number cannot be empty'),
    body('address').optional().trim(),
  ],
  validate,
  updateMyProfile
);

// Admin CRUD routes
router
  .route('/')
  .get(authorize('admin'), getAllEmployees)
  .post(authorize('admin'), employeeValidation, validate, createEmployee);

router
  .route('/:id')
  .get(authorize('admin'), getEmployee)
  .put(authorize('admin'), employeeValidation, validate, updateEmployee)
  .delete(authorize('admin'), deleteEmployee);

module.exports = router;
