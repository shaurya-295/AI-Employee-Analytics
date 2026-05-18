const express = require('express');
const router = express.Router();
const { generateRecommendations } = require('../controllers/aiController');
const { protect } = require('../middleware/authMiddleware');

// @route   POST /api/ai/recommend
router.post('/recommend', protect, generateRecommendations);

module.exports = router;
