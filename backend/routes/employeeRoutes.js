const express = require('express');
const router = express.Router();
const {
  addEmployee,
  getAllEmployees,
  searchEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
  getAnalytics,
} = require('../controllers/employeeController');
const { protect } = require('../middleware/authMiddleware');

// All routes are protected
// @route   GET  /api/employees/search
router.get('/search', protect, searchEmployees);

// @route   GET  /api/employees/analytics/stats
router.get('/analytics/stats', protect, getAnalytics);

// @route   GET  /api/employees
// @route   POST /api/employees
router.route('/').get(protect, getAllEmployees).post(protect, addEmployee);

// @route   GET    /api/employees/:id
// @route   PUT    /api/employees/:id
// @route   DELETE /api/employees/:id
router
  .route('/:id')
  .get(protect, getEmployeeById)
  .put(protect, updateEmployee)
  .delete(protect, deleteEmployee);

module.exports = router;
