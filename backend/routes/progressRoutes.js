const express = require('express');
const router = express.Router();
const StudentProfile = require('../models/StudentProfile');
const { protect } = require('../middleware/authMiddleware');

// @route   GET /api/progress
router.get('/', protect, async (req, res) => {
  try {
    const profile = await StudentProfile.findOne({ user: req.user._id });

    const stats = {
      resourcesCompleted: 14,
      quizzesAttempted: 5,
      dsaQuestionsSolved: 48,
      internshipsApplied: 3,
      hackathonsParticipated: 1,
      placementOverallPercent: 52,
      gateOverallPercent: 44
    };

    res.json({
      profile,
      stats
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching progress', error: error.message });
  }
});

module.exports = router;
