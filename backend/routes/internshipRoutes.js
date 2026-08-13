const express = require('express');
const router = express.Router();
const Internship = require('../models/Internship');
const StudentProfile = require('../models/StudentProfile');
const { protect } = require('../middleware/authMiddleware');

// @route   GET /api/internships
// @desc    Get all internships with calculated skill match % for logged in student
router.get('/', protect, async (req, res) => {
  try {
    const internships = await Internship.find({}).sort({ createdAt: -1 });
    const profile = await StudentProfile.findOne({ user: req.user._id });

    const studentSkills = new Set([
      ...(profile?.programmingLanguages || []),
      ...(profile?.technicalSkills || [])
    ]);

    // Calculate match percentage for each internship
    const results = internships.map((internship) => {
      const required = internship.requiredSkills || [];
      if (required.length === 0) {
        return { ...internship.toObject(), matchPercentage: 100, matchingSkills: [], missingSkills: [] };
      }

      const matchingSkills = required.filter((s) => studentSkills.has(s));
      const missingSkills = required.filter((s) => !studentSkills.has(s));
      const matchPercentage = Math.round((matchingSkills.length / required.length) * 100);

      const isSaved = internship.savedBy?.includes(req.user._id);
      const isApplied = internship.appliedBy?.includes(req.user._id);

      return {
        ...internship.toObject(),
        matchPercentage,
        matchingSkills,
        missingSkills,
        isSaved,
        isApplied
      };
    });

    res.json(results);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching internships', error: error.message });
  }
});

// @route   POST /api/internships/:id/toggle-save
router.post('/:id/toggle-save', protect, async (req, res) => {
  try {
    const internship = await Internship.findById(req.params.id);
    if (!internship) return res.status(404).json({ message: 'Internship not found' });

    const isSaved = internship.savedBy.includes(req.user._id);
    if (isSaved) {
      internship.savedBy = internship.savedBy.filter((id) => id.toString() !== req.user._id.toString());
    } else {
      internship.savedBy.push(req.user._id);
    }
    await internship.save();
    res.json({ isSaved: !isSaved, message: !isSaved ? 'Internship saved' : 'Internship unsaved' });
  } catch (error) {
    res.status(500).json({ message: 'Error toggling save status', error: error.message });
  }
});

module.exports = router;
