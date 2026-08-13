const express = require('express');
const router = express.Router();
const StudentProfile = require('../models/StudentProfile');
const User = require('../models/User');
const { protect } = require('../middleware/authMiddleware');

// @route   GET /api/profile
router.get('/', protect, async (req, res) => {
  try {
    const profile = await StudentProfile.findOne({ user: req.user._id });
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found. Please complete onboarding.' });
    }
    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: 'Server error fetching profile', error: error.message });
  }
});

// @route   POST /api/profile/onboarding
router.post('/onboarding', protect, async (req, res) => {
  try {
    const {
      name, college, department, year, goals,
      programmingLanguages, technicalSkills, areasOfInterest,
      careerGoal, targetRole, targetCompanies,
      currentPrepLevel, strongSubjects, weakSubjects,
      projects, internships, certifications, dailyStudyTimeHours
    } = req.body;

    // Build skill proficiency from the selected skill lists (default 60% for known, 40% for weak)
    const weakSet = new Set(weakSubjects || []);
    const buildProficiency = (skills) => {
      const prof = {};
      (skills || []).forEach((s) => {
        prof[s] = weakSet.has(s) ? 35 : 65;
      });
      return prof;
    };

    const allSkills = [
      ...(programmingLanguages || []),
      ...(technicalSkills || [])
    ];
    const skillProficiency = buildProficiency(allSkills);

    // Add core academic subjects from weak/strong lists
    (weakSubjects || []).forEach((s) => { skillProficiency[s] = 35; });
    (strongSubjects || []).forEach((s) => { if (!skillProficiency[s]) skillProficiency[s] = 75; });

    const profileData = {
      user: req.user._id,
      name: name || req.user.name,
      college: college || '',
      department: department || '',
      year: year || '3rd Year',
      goals: goals || ['Placements', 'Hackathons'],
      programmingLanguages: programmingLanguages || ['JavaScript', 'C++'],
      technicalSkills: technicalSkills || ['React', 'Node.js', 'DSA'],
      areasOfInterest: areasOfInterest || ['Web Development'],
      skillProficiency,
      careerGoal: careerGoal || targetRole || 'Full Stack Developer',
      targetRole: targetRole || 'Full Stack Developer',
      targetCompanies: targetCompanies || ['Google', 'TCS', 'Adobe'],
      currentPrepLevel: currentPrepLevel || 'Intermediate',
      strongSubjects: strongSubjects || ['JavaScript', 'HTML/CSS'],
      weakSubjects: weakSubjects || ['DBMS', 'Computer Networks'],
      projects: projects || [],
      internships: internships || [],
      certifications: certifications || [],
      dailyStudyTimeHours: Number(dailyStudyTimeHours) || 4,
      updatedAt: Date.now()
    };

    let profile = await StudentProfile.findOne({ user: req.user._id });

    if (profile) {
      // Merge rather than replace skillProficiency so existing scores aren't lost
      profile = await StudentProfile.findOneAndUpdate(
        { user: req.user._id },
        { $set: { ...profileData } },
        { new: true, runValidators: false }
      );
    } else {
      profile = new StudentProfile(profileData);
      await profile.save({ validateBeforeSave: false });
    }

    // Mark user as onboarded
    await User.findByIdAndUpdate(req.user._id, { isOnboarded: true });

    res.status(200).json({
      message: 'Onboarding completed successfully',
      profile
    });
  } catch (error) {
    console.error('Onboarding Error:', error);
    res.status(500).json({ message: 'Server error saving onboarding profile', error: error.message });
  }
});

// @route   PUT /api/profile
router.put('/', protect, async (req, res) => {
  try {
    const profile = await StudentProfile.findOne({ user: req.user._id });
    if (!profile) {
      return res.status(404).json({ message: 'Profile not found' });
    }

    const updatedProfile = await StudentProfile.findOneAndUpdate(
      { user: req.user._id },
      { $set: { ...req.body, updatedAt: Date.now() } },
      { new: true, runValidators: false }
    );

    res.json(updatedProfile);
  } catch (error) {
    res.status(500).json({ message: 'Error updating profile', error: error.message });
  }
});

module.exports = router;
