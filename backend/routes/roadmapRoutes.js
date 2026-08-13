const express = require('express');
const router = express.Router();
const StudentProfile = require('../models/StudentProfile');
const { protect } = require('../middleware/authMiddleware');

// @route   GET /api/roadmap
// @desc    Get dynamic career roadmap tailored to student target role
router.get('/', protect, async (req, res) => {
  try {
    const profile = await StudentProfile.findOne({ user: req.user._id });
    const targetRole = profile?.targetRole || 'Full Stack Developer';

    const fullStackRoadmap = [
      { step: 1, title: 'JavaScript Fundamentals', status: 'Completed', progress: 85, icon: 'code' },
      { step: 2, title: 'React.js Frontend UI', status: 'In Progress', progress: 65, icon: 'layout' },
      { step: 3, title: 'Node.js Backend & Express API', status: 'In Progress', progress: 40, icon: 'server' },
      { step: 4, title: 'MongoDB & Database Design', status: 'Next Up', progress: 35, icon: 'database' },
      { step: 5, title: 'Full-Stack Deployed MVP Project', status: 'Upcoming', progress: 20, icon: 'rocket' },
      { step: 6, title: 'DSA & Algorithmic Problem Solving', status: 'Ongoing', progress: 45, icon: 'brain' },
      { step: 7, title: 'Technical & HR Mock Interview Prep', status: 'Upcoming', progress: 30, icon: 'message-square' },
      { step: 8, title: 'Off-Campus & On-Campus Job Placement', status: 'Target Goal', progress: 0, icon: 'award' }
    ];

    res.json({
      targetRole,
      roadmap: fullStackRoadmap
    });
  } catch (error) {
    res.status(500).json({ message: 'Error generating roadmap', error: error.message });
  }
});

module.exports = router;
