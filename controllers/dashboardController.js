const Employee = require('../models/Employee');

// @desc    Get admin dashboard stats
// @route   GET /api/dashboard/stats
exports.getStats = async (req, res, next) => {
  try {
    const [
      totalEmployees,
      activeEmployees,
      inactiveEmployees,
      departmentWise,
      recentEmployees,
    ] = await Promise.all([
      Employee.countDocuments(),
      Employee.countDocuments({ status: 'Active' }),
      Employee.countDocuments({ status: 'Inactive' }),
      Employee.aggregate([
        { $group: { _id: '$department', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),
      Employee.find().sort({ createdAt: -1 }).limit(5),
    ]);

    res.status(200).json({
      success: true,
      data: {
        totalEmployees,
        activeEmployees,
        inactiveEmployees,
        departmentWise,
        recentEmployees,
      },
    });
  } catch (error) {
    next(error);
  }
};
