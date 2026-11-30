const Employee = require('../models/Employee');
const User = require('../models/User');

// @desc    Get all employees with search, department, status, pagination
// @route   GET /api/employees
exports.getAllEmployees = async (req, res, next) => {
  try {
    const { search, department, status, page = 1, limit = 10 } = req.query;

    const filter = {};
    if (department) filter.department = department;
    if (status) filter.status = status;
    if (search) {
      filter.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { employeeId: { $regex: search, $options: 'i' } },
        { designation: { $regex: search, $options: 'i' } },
      ];
    }

    const pageNum = Math.max(1, Number(page));
    const limitNum = Math.max(1, Math.min(100, Number(limit)));
    const skip = (pageNum - 1) * limitNum;

    const [employees, total] = await Promise.all([
      Employee.find(filter)
        .populate('createdBy', 'name email')
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limitNum),
      Employee.countDocuments(filter),
    ]);

    res.status(200).json({
      success: true,
      data: employees,
      pagination: {
        total,
        page: pageNum,
        limit: limitNum,
        pages: Math.ceil(total / limitNum) || 1,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get logged-in employee's own profile
// @route   GET /api/employees/me
exports.getMyProfile = async (req, res, next) => {
  try {
    let employee = null;
    if (req.user.employeeProfile) {
      employee = await Employee.findById(req.user.employeeProfile);
    }
    if (!employee) {
      employee = await Employee.findOne({ email: req.user.email });
    }

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee record not found for your account. Please contact your Admin.',
      });
    }

    res.status(200).json({
      success: true,
      data: employee,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update logged-in employee's own contact details (phone, address)
// @route   PUT /api/employees/me
exports.updateMyProfile = async (req, res, next) => {
  try {
    let employee = null;
    if (req.user.employeeProfile) {
      employee = await Employee.findById(req.user.employeeProfile);
    }
    if (!employee) {
      employee = await Employee.findOne({ email: req.user.email });
    }

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee record not found for your account.',
      });
    }

    if (req.body.phone !== undefined) employee.phone = req.body.phone;
    if (req.body.address !== undefined) employee.address = req.body.address;
    await employee.save();

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: employee,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get single employee by ID
// @route   GET /api/employees/:id
exports.getEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.findById(req.params.id).populate('createdBy', 'name email');
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found',
      });
    }
    res.status(200).json({
      success: true,
      data: employee,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update logged-in employee's own contact details (phone, address)
// @route   PUT /api/employees/me
exports.updateMyProfile = async (req, res, next) => {
  try {
    let employee = null;
    if (req.user.employeeProfile) {
      employee = await Employee.findById(req.user.employeeProfile);
    }
    if (!employee) {
      employee = await Employee.findOne({ email: req.user.email });
    }

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee record not found for your account.',
      });
    }

    if (req.body.phone !== undefined) employee.phone = req.body.phone;
    if (req.body.address !== undefined) employee.address = req.body.address;
    await employee.save();

    res.status(200).json({
      success: true,
      message: 'Profile updated successfully',
      data: employee,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Create new employee (optionally creates employee login account)
// @route   POST /api/employees
exports.createEmployee = async (req, res, next) => {
  try {
    const {
      name,
      email,
      phone,
      department,
      designation,
      joiningDate,
      status,
      salary,
      address,
      loginPassword,
    } = req.body;

    const employee = await Employee.create({
      name,
      email,
      phone,
      department,
      designation,
      joiningDate: joiningDate || Date.now(),
      status: status || 'Active',
      salary: salary ? Number(salary) : 0,
      address: address || '',
      createdBy: req.user._id,
    });

    // If admin provided a loginPassword, create or link User account for Employee Dashboard
    if (loginPassword && loginPassword.length >= 6) {
      const existingUser = await User.findOne({ email: employee.email });
      if (!existingUser) {
        await User.create({
          name: employee.name,
          email: employee.email,
          password: loginPassword,
          role: 'employee',
          employeeProfile: employee._id,
        });
      } else if (!existingUser.employeeProfile) {
        existingUser.employeeProfile = employee._id;
        await existingUser.save();
      }
    }

    res.status(201).json({
      success: true,
      message: 'Employee created successfully',
      data: employee,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update employee
// @route   PUT /api/employees/:id
exports.updateEmployee = async (req, res, next) => {
  try {
    const allowedFields = [
      'name',
      'email',
      'phone',
      'department',
      'designation',
      'joiningDate',
      'status',
      'salary',
      'address',
    ];

    const updates = {};
    for (const field of allowedFields) {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    }

    const employee = await Employee.findByIdAndUpdate(req.params.id, updates, {
      new: true,
      runValidators: true,
    });

    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Employee updated successfully',
      data: employee,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete employee
// @route   DELETE /api/employees/:id
exports.deleteEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);
    if (!employee) {
      return res.status(404).json({
        success: false,
        message: 'Employee not found',
      });
    }

    await User.updateMany(
      { employeeProfile: employee._id },
      { $set: { employeeProfile: null } }
    );

    res.status(200).json({
      success: true,
      message: 'Employee deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};
