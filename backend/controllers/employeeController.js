const Employee = require('../models/Employee');
const { analyzeEmployee, rankEmployees, getPerformanceCategory } = require('../utils/performanceUtils');

/**
 * @route   POST /api/employees
 * @desc    Add a new employee
 * @access  Protected
 */
const addEmployee = async (req, res, next) => {
  try {
    const { name, email, department, skills, performanceScore, experience } = req.body;

    if (!name || !email || !department || performanceScore === undefined) {
      return res.status(400).json({ success: false, message: 'Name, email, department, and performance score are required' });
    }

    // Parse skills: accept both array and comma-separated string
    const parsedSkills = Array.isArray(skills)
      ? skills
      : typeof skills === 'string'
      ? skills.split(',').map((s) => s.trim()).filter(Boolean)
      : [];

    const employee = await Employee.create({
      name,
      email,
      department,
      skills: parsedSkills,
      performanceScore: Number(performanceScore),
      experience: Number(experience) || 0,
    });

    const analysis = analyzeEmployee(employee);

    res.status(201).json({
      success: true,
      message: 'Employee added successfully',
      employee: { ...employee.toObject(), ...analysis },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/employees
 * @desc    Get all employees with analysis
 * @access  Protected
 */
const getAllEmployees = async (req, res, next) => {
  try {
    const employees = await Employee.find().sort({ performanceScore: -1 });

    const rankedEmployees = rankEmployees(employees);

    res.json({
      success: true,
      count: employees.length,
      employees: rankedEmployees,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/employees/search
 * @desc    Search employees by department, score, skills
 * @access  Protected
 */
const searchEmployees = async (req, res, next) => {
  try {
    const { department, minScore, maxScore, skill, sort } = req.query;

    // Build dynamic query
    const query = {};
    if (department) query.department = { $regex: department, $options: 'i' };
    if (minScore || maxScore) {
      query.performanceScore = {};
      if (minScore) query.performanceScore.$gte = Number(minScore);
      if (maxScore) query.performanceScore.$lte = Number(maxScore);
    }
    if (skill) query.skills = { $elemMatch: { $regex: skill, $options: 'i' } };

    // Determine sort order
    const sortOption = sort === 'asc' ? { performanceScore: 1 } : { performanceScore: -1 };

    const employees = await Employee.find(query).sort(sortOption);
    const analyzed = rankEmployees(employees);

    res.json({
      success: true,
      count: employees.length,
      employees: analyzed,
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/employees/:id
 * @desc    Get single employee by ID
 * @access  Protected
 */
const getEmployeeById = async (req, res, next) => {
  try {
    const employee = await Employee.findById(req.params.id);
    if (!employee) {
      return res.status(404).json({ success: false, message: 'Employee not found' });
    }

    const analysis = analyzeEmployee(employee);
    res.json({ success: true, employee: { ...employee.toObject(), ...analysis } });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   PUT /api/employees/:id
 * @desc    Update an employee
 * @access  Protected
 */
const updateEmployee = async (req, res, next) => {
  try {
    const { name, email, department, skills, performanceScore, experience } = req.body;

    const parsedSkills = Array.isArray(skills)
      ? skills
      : typeof skills === 'string'
      ? skills.split(',').map((s) => s.trim()).filter(Boolean)
      : undefined;

    const updateData = {};
    if (name) updateData.name = name;
    if (email) updateData.email = email;
    if (department) updateData.department = department;
    if (parsedSkills) updateData.skills = parsedSkills;
    if (performanceScore !== undefined) updateData.performanceScore = Number(performanceScore);
    if (experience !== undefined) updateData.experience = Number(experience);

    const employee = await Employee.findByIdAndUpdate(req.params.id, updateData, {
      new: true,
      runValidators: true,
    });

    if (!employee) {
      return res.status(404).json({ success: false, message: 'Employee not found' });
    }

    const analysis = analyzeEmployee(employee);
    res.json({
      success: true,
      message: 'Employee updated successfully',
      employee: { ...employee.toObject(), ...analysis },
    });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   DELETE /api/employees/:id
 * @desc    Delete an employee
 * @access  Protected
 */
const deleteEmployee = async (req, res, next) => {
  try {
    const employee = await Employee.findByIdAndDelete(req.params.id);
    if (!employee) {
      return res.status(404).json({ success: false, message: 'Employee not found' });
    }

    res.json({ success: true, message: 'Employee deleted successfully' });
  } catch (error) {
    next(error);
  }
};

/**
 * @route   GET /api/employees/analytics/stats
 * @desc    Get aggregate analytics for the dashboard
 * @access  Protected
 */
const getAnalytics = async (req, res, next) => {
  try {
    const employees = await Employee.find();

    // Department-wise count
    const deptMap = {};
    employees.forEach((emp) => {
      deptMap[emp.department] = (deptMap[emp.department] || 0) + 1;
    });

    // Performance distribution
    const distribution = { Excellent: 0, Good: 0, Average: 0, 'Needs Improvement': 0 };
    employees.forEach((emp) => {
      const cat = getPerformanceCategory(emp.performanceScore);
      distribution[cat]++;
    });

    // Skills frequency
    const skillsMap = {};
    employees.forEach((emp) => {
      (emp.skills || []).forEach((skill) => {
        skillsMap[skill] = (skillsMap[skill] || 0) + 1;
      });
    });

    const topSkills = Object.entries(skillsMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([skill, count]) => ({ skill, count }));

    // Top performers
    const topPerformers = employees
      .sort((a, b) => b.performanceScore - a.performanceScore)
      .slice(0, 5)
      .map((emp) => ({ name: emp.name, department: emp.department, performanceScore: emp.performanceScore }));

    const avgScore = employees.length
      ? Math.round(employees.reduce((sum, e) => sum + e.performanceScore, 0) / employees.length)
      : 0;

    res.json({
      success: true,
      analytics: {
        totalEmployees: employees.length,
        avgPerformanceScore: avgScore,
        departmentWise: Object.entries(deptMap).map(([dept, count]) => ({ department: dept, count })),
        performanceDistribution: Object.entries(distribution).map(([category, count]) => ({ category, count })),
        topSkills,
        topPerformers,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  addEmployee,
  getAllEmployees,
  searchEmployees,
  getEmployeeById,
  updateEmployee,
  deleteEmployee,
  getAnalytics,
};
