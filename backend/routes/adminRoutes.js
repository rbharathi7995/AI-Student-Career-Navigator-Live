const express = require('express');
const router = express.Router();
const Resource = require('../models/Resource');
const Internship = require('../models/Internship');
const Hackathon = require('../models/Hackathon');
const { protect, adminOnly } = require('../middleware/authMiddleware');

// @route   POST /api/admin/resources
router.post('/resources', protect, adminOnly, async (req, res) => {
  try {
    const resource = await Resource.create(req.body);
    res.status(201).json({ message: 'Resource created successfully', resource });
  } catch (error) {
    res.status(500).json({ message: 'Error creating resource', error: error.message });
  }
});

// @route   DELETE /api/admin/resources/:id
router.delete('/resources/:id', protect, adminOnly, async (req, res) => {
  try {
    await Resource.findByIdAndDelete(req.params.id);
    res.json({ message: 'Resource deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error deleting resource', error: error.message });
  }
});

// @route   POST /api/admin/internships
router.post('/internships', protect, adminOnly, async (req, res) => {
  try {
    const internship = await Internship.create(req.body);
    res.status(201).json({ message: 'Internship added successfully', internship });
  } catch (error) {
    res.status(500).json({ message: 'Error adding internship', error: error.message });
  }
});

module.exports = router;
