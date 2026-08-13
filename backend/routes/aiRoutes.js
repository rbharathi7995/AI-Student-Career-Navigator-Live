const express = require('express');
const router = express.Router();
const StudentProfile = require('../models/StudentProfile');
const ChatMessage = require('../models/ChatMessage');
const { processAIChat } = require('../services/aiService');
const { protect } = require('../middleware/authMiddleware');

// @route   POST /api/ai/chat
// @desc    Send a message to AI Assistant and get profile-aware personalized answer
router.post('/chat', protect, async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) return res.status(400).json({ message: 'Message text is required' });

    const profile = await StudentProfile.findOne({ user: req.user._id });

    // Save user message to database
    await ChatMessage.create({
      user: req.user._id,
      sender: 'user',
      message
    });

    // Process AI response using student context
    const aiAnswer = await processAIChat(message, profile ? profile.toObject() : {});

    // Save AI response to database
    const aiMessageDoc = await ChatMessage.create({
      user: req.user._id,
      sender: 'ai',
      message: aiAnswer
    });

    res.json({
      sender: 'ai',
      message: aiAnswer,
      timestamp: aiMessageDoc.timestamp
    });
  } catch (error) {
    console.error('AI Chat Error:', error);
    res.status(500).json({ message: 'Error processing AI response', error: error.message });
  }
});

// @route   GET /api/ai/history
router.get('/history', protect, async (req, res) => {
  try {
    const history = await ChatMessage.find({ user: req.user._id }).sort({ timestamp: 1 });
    res.json(history);
  } catch (error) {
    res.status(500).json({ message: 'Error fetching chat history', error: error.message });
  }
});

// @route   DELETE /api/ai/clear
router.delete('/clear', protect, async (req, res) => {
  try {
    await ChatMessage.deleteMany({ user: req.user._id });
    res.json({ message: 'Chat history cleared successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Error clearing chat history', error: error.message });
  }
});

module.exports = router;
