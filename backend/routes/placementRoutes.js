const express = require('express');
const router = express.Router();
const Resource = require('../models/Resource');
const Quiz = require('../models/Quiz');

// @route   GET /api/placements/aptitude
router.get('/aptitude', async (req, res) => {
  try {
    const aptitudeResources = await Resource.find({ category: 'Aptitude' });
    const aptitudeQuizzes = await Quiz.find({ category: 'Aptitude' });
    res.json({
      topics: aptitudeResources,
      quizzes: aptitudeQuizzes
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching aptitude materials', error: error.message });
  }
});

// @route   GET /api/placements/interviews
router.get('/interviews', async (req, res) => {
  try {
    const techResources = await Resource.find({ category: { $in: ['Technical Interview', 'Core CS', 'DSA'] } });
    const hrResources = await Resource.find({ category: 'HR Interview' });
    res.json({
      technical: techResources,
      hr: hrResources
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching interview materials', error: error.message });
  }
});

module.exports = router;
