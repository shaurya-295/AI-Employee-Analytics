/**
 * Performance utility functions
 * Handles employee ranking, categorization, and skill analysis
 */

// Department-specific expected skills
const DEPARTMENT_SKILLS = {
  Development: ['React', 'Node.js', 'MongoDB', 'TypeScript', 'Docker', 'AWS', 'Git', 'REST API'],
  Testing: ['Selenium', 'Jest', 'Cypress', 'Postman', 'JUnit', 'TestNG', 'Jira', 'Automation'],
  Design: ['Figma', 'Adobe XD', 'Sketch', 'UI/UX', 'CSS', 'Prototyping', 'Illustrator', 'Photoshop'],
  Marketing: ['SEO', 'Google Analytics', 'Content Writing', 'Social Media', 'Email Marketing', 'CRM', 'Data Analysis'],
  HR: ['Recruitment', 'Talent Management', 'HRIS', 'Communication', 'Excel', 'Leadership', 'Payroll'],
  Finance: ['Excel', 'Accounting', 'Financial Modeling', 'SAP', 'Power BI', 'Tax', 'Auditing'],
  Operations: ['Project Management', 'Agile', 'Scrum', 'Excel', 'Communication', 'Process Improvement', 'ERP'],
  Sales: ['CRM', 'Negotiation', 'Lead Generation', 'Salesforce', 'Communication', 'Networking', 'Product Knowledge'],
};

/**
 * Determine performance category based on score
 */
const getPerformanceCategory = (score) => {
  if (score >= 85) return 'Excellent';
  if (score >= 70) return 'Good';
  if (score >= 50) return 'Average';
  return 'Needs Improvement';
};

/**
 * Get badge color class for performance category
 */
const getCategoryColor = (category) => {
  const colors = {
    Excellent: 'green',
    Good: 'blue',
    Average: 'yellow',
    'Needs Improvement': 'red',
  };
  return colors[category] || 'gray';
};

/**
 * Analyze an employee's strengths based on skills and score
 */
const analyzeStrengths = (employee) => {
  const strengths = [];
  const { performanceScore, experience, skills } = employee;

  if (performanceScore >= 85) strengths.push('High Performance Achiever');
  if (experience >= 5) strengths.push('Highly Experienced');
  else if (experience >= 3) strengths.push('Mid-Level Experienced');

  if (skills && skills.length >= 5) strengths.push('Multi-Skilled Professional');
  if (skills && skills.includes('Leadership')) strengths.push('Leadership Capability');
  if (skills && skills.includes('AWS')) strengths.push('Cloud Proficiency');
  if (skills && skills.includes('Docker')) strengths.push('DevOps Knowledge');

  return strengths.length > 0 ? strengths : ['Consistent Performer'];
};

/**
 * Identify missing skills for an employee's department
 */
const identifyMissingSkills = (employee) => {
  const { department, skills = [] } = employee;
  const expectedSkills = DEPARTMENT_SKILLS[department] || [];
  const normalizedSkills = skills.map((s) => s.toLowerCase());

  return expectedSkills
    .filter((skill) => !normalizedSkills.includes(skill.toLowerCase()))
    .slice(0, 4); // Return top 4 missing skills
};

/**
 * Generate a recommendation text based on score and experience
 */
const generateRecommendation = (employee) => {
  const { performanceScore, experience } = employee;

  if (performanceScore >= 85 && experience >= 3) {
    return 'Eligible for immediate promotion. Consider for senior/lead role.';
  }
  if (performanceScore >= 85 && experience < 3) {
    return 'High performer but needs more experience. Fast-track mentorship recommended.';
  }
  if (performanceScore >= 70) {
    return 'Good performer. Targeted skill training will accelerate growth.';
  }
  if (performanceScore >= 50) {
    return 'Average performer. Structured training program and regular feedback sessions recommended.';
  }
  return 'Performance Improvement Plan (PIP) required. Immediate mentoring and support needed.';
};

/**
 * Full analysis for a single employee
 */
const analyzeEmployee = (employee) => {
  const category = getPerformanceCategory(employee.performanceScore);
  const strengths = analyzeStrengths(employee);
  const missingSkills = identifyMissingSkills(employee);
  const recommendation = generateRecommendation(employee);

  return {
    _id: employee._id,
    name: employee.name,
    email: employee.email,
    department: employee.department,
    performanceScore: employee.performanceScore,
    experience: employee.experience,
    skills: employee.skills,
    category,
    strengths,
    missingSkills,
    recommendation,
  };
};

/**
 * Rank a list of employees by performance score (descending)
 */
const rankEmployees = (employees) => {
  return [...employees]
    .sort((a, b) => b.performanceScore - a.performanceScore)
    .map((emp, index) => ({
      ...analyzeEmployee(emp),
      rank: index + 1,
    }));
};

module.exports = {
  getPerformanceCategory,
  getCategoryColor,
  analyzeStrengths,
  identifyMissingSkills,
  generateRecommendation,
  analyzeEmployee,
  rankEmployees,
};
