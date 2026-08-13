const express = require('express');
const router = express.Router();
const Hackathon = require('../models/Hackathon');

// @route   GET /api/hackathons
router.get('/', async (req, res) => {
  try {
    const hackathons = await Hackathon.find({});

    const rapid6HourPlaybook = [
      { hour: 'Hour 1', task: 'Finalize Problem Statement & Define 2 core MVP screens' },
      { hour: 'Hour 2', task: 'Set up React/Vite frontend + Express Node API skeleton' },
      { hour: 'Hour 3-4', task: 'Implement core user flow & mock API responses' },
      { hour: 'Hour 5', task: 'Deploy live link on Vercel/Render & test end-to-end' },
      { hour: 'Hour 6', task: 'Create 5-slide PPT (Problem -> Tech -> Demo -> Impact)' }
    ];

    const projectIdeas = [
      { name: 'RentMate', stack: 'React + Node + MongoDB', desc: 'Centralized tenant rental & ticket management' },
      { name: 'FluxPay', stack: 'React Native + Firebase', desc: 'Cross-border crypto & fintech payment app' },
      { name: 'Car Rental Platform', stack: 'MERN Stack + ImageKit', desc: 'Full-stack vehicle booking portal' },
      { name: 'AI Career Navigator', stack: 'React + Gemini AI + Node', desc: 'Personalized student career & skill recommendation platform' }
    ];

    res.json({
      hackathons,
      rapid6HourPlaybook,
      projectIdeas
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching hackathon guidance', error: error.message });
  }
});

module.exports = router;
