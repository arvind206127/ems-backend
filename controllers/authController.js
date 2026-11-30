const User = require('../models/User');
const Employee = require('../models/Employee');

const attachEmployeeProfile = async (user) => {
  if (user.employeeProfile) {
    const emp = await Employee.findById(user.employeeProfile);
    if (emp) return emp;
  }
  return Employee.findOne({ email: user.email });
};

// @desc    Register user (admin or employee)
// @route   POST /api/auth/register
exports.register = async (req, res, next) => {
  try {
    const { name, email, password, role = 'employee' } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide name, email and password',
      });
    }

    const existingUser = await User.findOne({ email: email.toLowerCase() });
    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: 'User already exists with this email',
      });
    }

    // Link existing Employee record if email matches
    const matchedEmployee = await Employee.findOne({ email: email.toLowerCase() });

    const user = await User.create({
      name,
      email,
      password,
      role: ['admin', 'employee'].includes(role) ? role : 'employee',
      employeeProfile: matchedEmployee ? matchedEmployee._id : null,
    });

    const token = user.getSignedJwtToken();

    res.status(201).json({
      success: true,
      message: 'Registration successful',
      token,
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        employeeProfile: matchedEmployee || null,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Login user
// @route   POST /api/auth/login
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password',
      });
    }

    const user = await User.findOne({ email: email.toLowerCase() }).select('+password');
    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password',
      });
    }

    const employeeProfile = user.role === 'employee' ? await attachEmployeeProfile(user) : null;
    if (employeeProfile && !user.employeeProfile) {
      user.employeeProfile = employeeProfile._id;
      await user.save();
    }

    const token = user.getSignedJwtToken();

    res.status(200).json({
      success: true,
      message: 'Login successful',
      token,
      data: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        employeeProfile,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get current logged-in user
// @route   GET /api/auth/me
exports.getMe = async (req, res, next) => {
  try {
    const employeeProfile =
      req.user.role === 'employee' ? await attachEmployeeProfile(req.user) : null;

    res.status(200).json({
      success: true,
      data: {
        id: req.user._id,
        name: req.user.name,
        email: req.user.email,
        role: req.user.role,
        employeeProfile,
      },
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Logout user
// @route   POST /api/auth/logout
exports.logout = async (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Logged out successfully',
  });
};
