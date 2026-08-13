const express = require('express');
const router = express.Router();
const Bookmark = require('../models/Bookmark');
const { protect } = require('../middleware/authMiddleware');

// @route   GET /api/bookmarks
router.get('/', protect, async (req, res) => {
  try {
    const bookmarks = await Bookmark.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(bookmarks);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching bookmarks', error: error.message });
  }
});

// @route   POST /api/bookmarks
router.post('/', protect, async (req, res) => {
  try {
    const { resourceId, title, category, url, description } = req.body;
    const existing = await Bookmark.findOne({ user: req.user._id, resourceId });
    if (existing) {
      await Bookmark.findByIdAndDelete(existing._id);
      return res.json({ bookmarked: false, message: 'Bookmark removed' });
    }

    const bookmark = await Bookmark.create({
      user: req.user._id,
      resourceId,
      title,
      category,
      url,
      description
    });
    res.status(201).json({ bookmarked: true, bookmark });
  } catch (error) {
    res.status(500).json({ message: 'Error saving bookmark', error: error.message });
  }
});

module.exports = router;
