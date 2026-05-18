require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Employee = require('../models/Employee');
const User = require('../models/User');

const SAMPLE_EMPLOYEES = [
  { name: 'Aman Verma', email: 'aman@company.com', department: 'Development', skills: ['React', 'Node.js', 'MongoDB', 'TypeScript'], performanceScore: 90, experience: 3 },
  { name: 'Priya Sharma', email: 'priya@company.com', department: 'Design', skills: ['Figma', 'Adobe XD', 'UI/UX', 'CSS', 'Prototyping'], performanceScore: 88, experience: 4 },
  { name: 'Rahul Gupta', email: 'rahul@company.com', department: 'Testing', skills: ['Selenium', 'Java', 'Postman', 'Jest'], performanceScore: 72, experience: 2 },
  { name: 'Neha Singh', email: 'neha@company.com', department: 'HR', skills: ['Recruitment', 'Talent Management', 'Communication', 'Excel'], performanceScore: 80, experience: 5 },
  { name: 'Arjun Patel', email: 'arjun@company.com', department: 'Development', skills: ['Python', 'Django', 'PostgreSQL', 'Docker'], performanceScore: 45, experience: 1 },
  { name: 'Sneha Reddy', email: 'sneha@company.com', department: 'Marketing', skills: ['SEO', 'Google Analytics', 'Content Writing', 'Social Media'], performanceScore: 65, experience: 2 },
  { name: 'Vikram Joshi', email: 'vikram@company.com', department: 'Finance', skills: ['Excel', 'Accounting', 'Financial Modeling', 'Power BI'], performanceScore: 92, experience: 7 },
  { name: 'Meera Nair', email: 'meera@company.com', department: 'Operations', skills: ['Project Management', 'Agile', 'Scrum', 'Excel'], performanceScore: 75, experience: 3 },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing data
    await Employee.deleteMany({});
    await User.deleteMany({});

    // Seed employees
    await Employee.insertMany(SAMPLE_EMPLOYEES);
    console.log(`✅ ${SAMPLE_EMPLOYEES.length} employees seeded`);

    // Seed admin user
    const hashedPwd = await bcrypt.hash('admin123', 10);
    await User.create({ name: 'HR Admin', email: 'admin@company.com', password: hashedPwd, role: 'admin' });
    console.log('✅ Admin user seeded: admin@company.com / admin123');

    console.log('\n🎉 Database seeded successfully!\n');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed error:', err.message);
    process.exit(1);
  }
};

seedDB();
