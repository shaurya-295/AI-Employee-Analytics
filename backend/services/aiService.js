const axios = require('axios');

/**
 * Call OpenRouter API with the given prompt
 * @param {string} prompt - The AI prompt
 * @returns {string} - AI response text
 */
const callOpenRouter = async (prompt) => {
  const response = await axios.post(
    'https://openrouter.ai/api/v1/chat/completions',
    {
      model: 'openai/gpt-4o-mini', // Reliable model on OpenRouter
      messages: [
        {
          role: 'system',
          content:
            'You are an expert HR consultant and performance analytics AI. Analyze employee data and provide structured, actionable recommendations. Always respond with valid JSON.',
        },
        {
          role: 'user',
          content: prompt,
        },
      ],
      max_tokens: 2000,
      temperature: 0.7,
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
        'Content-Type': 'application/json',
        'HTTP-Referer': 'http://localhost:5000',
        'X-Title': 'AI Employee Performance Analytics',
      },
    }
  );

  return response.data.choices[0].message.content;
};

/**
 * Build a structured prompt for employee analysis
 * @param {Array} employees - Array of employee objects
 * @returns {string} - Formatted prompt string
 */
const buildEmployeePrompt = (employees) => {
  const employeeList = employees
    .map(
      (emp, i) => `
${i + 1}. ${emp.name}
   Department: ${emp.department}
   Skills: ${emp.skills && emp.skills.length > 0 ? emp.skills.join(', ') : 'None listed'}
   Performance Score: ${emp.performanceScore}/100
   Experience: ${emp.experience} year(s)`
    )
    .join('\n');

  return `
You are an expert HR Performance Analytics consultant. Analyze the following employees and return a comprehensive performance analysis.

Employee Details:
${employeeList}

Analyze all employees and return a JSON response in EXACTLY this format (no extra text, just valid JSON):

{
  "summary": "Brief overall workforce analysis",
  "topPerformer": "Name of the best performer",
  "recommendations": [
    {
      "name": "Employee Name",
      "performanceScore": 90,
      "category": "Excellent|Good|Average|Needs Improvement",
      "promotionEligible": true,
      "promotionReason": "Why they qualify or don't qualify for promotion",
      "trainingPrograms": ["Training 1", "Training 2"],
      "feedback": "Personalized performance feedback",
      "skillGaps": ["Missing Skill 1", "Missing Skill 2"],
      "nextSteps": "Specific actionable next steps",
      "rank": 1
    }
  ],
  "workforceInsights": {
    "avgPerformance": 75,
    "promotionReadyCount": 3,
    "trainingRequiredCount": 2,
    "criticalConcerns": "Any major concerns about the workforce"
  }
}

Rank employees by performance score. Be specific, actionable, and professional.
`;
};

module.exports = { callOpenRouter, buildEmployeePrompt };
