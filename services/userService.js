const User = require('../models/User');

class UserService {
  static async findByEmail(email) {
    return User.findOne({ email });
  }

  static async createUser(data) {
    return User.create(data);
  }

  static async getUserById(id) {
    return User.findById(id).select('-password');
  }

  static async updateUser(id, data) {
    return User.findByIdAndUpdate(id, data, { new: true }).select('-password');
  }
}

module.exports = UserService;
