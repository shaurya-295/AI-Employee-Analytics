const Employee = require('../models/Employee');
const { callOpenRouter, buildEmployeePrompt } = require('../services/aiService');
const { rankEmployees } = require('../utils/performanceUtils');

/**
 * @route   POST /api/ai/recommend
 * @desc    Generate AI-powered performance recommendations for all employees
 * @access  Protected
 */
const generateRecommendations = async (req, res, next) => {
  try {
    // Fetch all employees from DB
    const employees = await Employee.find();

    if (employees.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'No employees found. Please add employees first.',
      });
    }

    // Check if OpenRouter API key is configured
    if (!process.env.OPENROUTER_API_KEY || process.env.OPENROUTER_API_KEY === 'your_openrouter_api_key_here') {
      // Return mock data if no API key configured
      const ranked = rankEmployees(employees);
      return res.json({
        success: true,
        source: 'local-analysis',
        message: 'AI API key not configured. Showing local performance analysis.',
        data: {
          summary: `Analyzed ${employees.length} employees. Average performance score: ${Math.round(employees.reduce((s, e) => s + e.performanceScore, 0) / employees.length)}/100.`,
          topPerformer: ranked[0]?.name || 'N/A',
          recommendations: ranked.map((emp) => ({
            name: emp.name,
            performanceScore: emp.performanceScore,
            category: emp.category,
            promotionEligible: emp.performanceScore >= 85 && emp.experience >= 3,
            promotionReason: emp.recommendation,
            trainingPrograms: emp.missingSkills.map((s) => `${s} Certification`),
            feedback: emp.recommendation,
            skillGaps: emp.missingSkills,
            nextSteps: emp.recommendation,
            rank: emp.rank,
          })),
          workforceInsights: {
            avgPerformance: Math.round(employees.reduce((s, e) => s + e.performanceScore, 0) / employees.length),
            promotionReadyCount: employees.filter((e) => e.performanceScore >= 85 && e.experience >= 3).length,
            trainingRequiredCount: employees.filter((e) => e.performanceScore < 70).length,
            criticalConcerns: employees.filter((e) => e.performanceScore < 50).length > 0
              ? `${employees.filter((e) => e.performanceScore < 50).length} employee(s) need immediate performance improvement.`
              : 'No critical concerns.',
          },
        },
      });
    }

    // Build dynamic AI prompt
    const prompt = buildEmployeePrompt(employees);

    // Call OpenRouter API
    const aiResponse = await callOpenRouter(prompt);

    // Parse AI JSON response
    let parsedResponse;
    try {
      // Extract JSON from response (in case it has markdown code fences)
      const jsonMatch = aiResponse.match(/```json\n?([\s\S]*?)\n?```/) || aiResponse.match(/\{[\s\S]*\}/);
      const jsonStr = jsonMatch ? (jsonMatch[1] || jsonMatch[0]) : aiResponse;
      parsedResponse = JSON.parse(jsonStr);
    } catch (parseError) {
      // If JSON parse fails, return raw response with local analysis
      const ranked = rankEmployees(employees);
      return res.json({
        success: true,
        source: 'ai-raw',
        rawResponse: aiResponse,
        data: {
          summary: aiResponse.substring(0, 300),
          recommendations: ranked,
        },
      });
    }

    res.json({
      success: true,
      source: 'openrouter-ai',
      data: parsedResponse,
    });
  } catch (error) {
    // Handle OpenRouter-specific errors
    if (error.response) {
      const status = error.response.status;
      const errMsg = error.response.data?.error?.message || 'OpenRouter API error';

      if (status === 401) {
        return res.status(401).json({ success: false, message: 'Invalid OpenRouter API key. Check your .env file.' });
      }
      if (status === 429) {
        return res.status(429).json({ success: false, message: 'OpenRouter rate limit exceeded. Try again in a moment.' });
      }

      return res.status(status).json({ success: false, message: errMsg });
    }
    next(error);
  }
};

module.exports = { generateRecommendations };
