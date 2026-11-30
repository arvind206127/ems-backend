require('dotenv').config({ path: require('path').resolve(__dirname, '../.env') });
const mongoose = require('mongoose');
const User = require('../models/User');
const Employee = require('../models/Employee');

const MONGODB_URI = process.env.MONGODB_URI;

console.log('🔗 Connecting to MongoDB Atlas...');
console.log('📌 URI (masked):', MONGODB_URI ? MONGODB_URI.replace(/:([^:@]+)@/, ':****@') : 'NOT SET');

const seedDatabase = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log(`✅ MongoDB Atlas Connected: ${mongoose.connection.host}`);
    console.log(`📦 Database: ${mongoose.connection.name}`);

    // Clear existing data
    await User.deleteMany({});
    await Employee.deleteMany({});
    console.log('🗑️  Cleared existing data');

    // Create Admin User
    const adminUser = await User.create({
      name: 'Admin User',
      email: 'admin@ems.com',
      password: 'admin123',
      role: 'admin'
    });
    console.log(`👑 Admin created: ${adminUser.email}`);

    // Create Sample Employees with User accounts
    const employeesData = [
      {
        name: 'Rahul Sharma',
        email: 'rahul@ems.com',
        phone: '9876543210',
        department: 'Engineering',
        designation: 'Software Engineer',
        joiningDate: new Date('2023-01-15'),
        status: 'Active',
        salary: 75000,
        address: 'Delhi, India',
        loginPassword: 'emp123'
      },
      {
        name: 'Priya Patel',
        email: 'priya@ems.com',
        phone: '9876543211',
        department: 'Marketing',
        designation: 'Marketing Manager',
        joiningDate: new Date('2022-06-10'),
        status: 'Active',
        salary: 65000,
        address: 'Mumbai, India',
        loginPassword: 'emp123'
      },
      {
        name: 'Amit Singh',
        email: 'amit@ems.com',
        phone: '9876543212',
        department: 'Finance',
        designation: 'Financial Analyst',
        joiningDate: new Date('2023-03-20'),
        status: 'Active',
        salary: 70000,
        address: 'Bangalore, India',
        loginPassword: 'emp123'
      },
      {
        name: 'Sneha Verma',
        email: 'sneha@ems.com',
        phone: '9876543213',
        department: 'HR',
        designation: 'HR Executive',
        joiningDate: new Date('2022-09-01'),
        status: 'Active',
        salary: 55000,
        address: 'Hyderabad, India',
        loginPassword: 'emp123'
      },
      {
        name: 'Ravi Kumar',
        email: 'ravi@ems.com',
        phone: '9876543214',
        department: 'Engineering',
        designation: 'Senior Developer',
        joiningDate: new Date('2021-11-05'),
        status: 'Inactive',
        salary: 90000,
        address: 'Chennai, India',
        loginPassword: 'emp123'
      }
    ];

    for (const empData of employeesData) {
      const { loginPassword, ...employeeFields } = empData;

      // Create employee record
      const employee = await Employee.create({
        ...employeeFields,
        createdBy: adminUser._id
      });

      // Create user login account for employee
      const empUser = await User.create({
        name: empData.name,
        email: empData.email,
        password: loginPassword,
        role: 'employee',
        employeeProfile: employee._id
      });

      // Link user to employee
      employee.userId = empUser._id;
      await employee.save();

      console.log(`👤 Employee created: ${empData.name} (${empData.email}) - ${employee.employeeId}`);
    }

    console.log('\n🎉 Database seeded successfully!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('🔑 Admin Login:    admin@ems.com   / admin123');
    console.log('👤 Employee Login: rahul@ems.com   / emp123');
    console.log('👤 Employee Login: priya@ems.com   / emp123');
    console.log('👤 Employee Login: amit@ems.com    / emp123');
    console.log('👤 Employee Login: sneha@ems.com   / emp123');
    console.log('👤 Employee Login: ravi@ems.com    / emp123');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    process.exit(0);
  } catch (error) {
    console.error('❌ Seed Error:', error.message);
    if (error.code === 11000) {
      console.error('Duplicate key error:', error.keyValue);
    }
    process.exit(1);
  }
};

seedDatabase();
