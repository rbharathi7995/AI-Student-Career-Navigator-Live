const express = require('express');
const router = express.Router();
const StudentProfile = require('../models/StudentProfile');
const { generateRecommendations } = require('../services/recommendationEngine');
const { protect } = require('../middleware/authMiddleware');

// @route   POST /api/skill-analysis/analyze
// @desc    Perform AI Skill Gap Analysis for selected career role
router.post('/analyze', protect, async (req, res) => {
  try {
    const { targetRole } = req.body;
    const profile = await StudentProfile.findOne({ user: req.user._id });

    const tempProfile = profile ? profile.toObject() : {};
    if (targetRole) {
      tempProfile.targetRole = targetRole;
    }

    const analysis = generateRecommendations(tempProfile);
    res.json(analysis);
  } catch (error) {
    res.status(500).json({ message: 'Error analyzing skill gap', error: error.message });
  }
});

module.exports = router;
