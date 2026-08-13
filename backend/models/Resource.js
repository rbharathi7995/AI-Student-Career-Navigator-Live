const mongoose = require('mongoose');

const resourceSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: {
    type: String,
    enum: ['Aptitude', 'DSA', 'Core CS', 'Technical Interview', 'HR Interview', 'Resume', 'GATE', 'Hackathon', 'Free Course', 'Quant/HFT'],
    required: true
  },
  subcategory: { type: String, default: '' },
  description: { type: String, default: '' },
  content: { type: String, default: '' },
  url: { type: String, default: '' },
  sourceGuide: { type: String, default: 'Curated' }, // e.g. 'Aptitude Guide', 'Off-Campus Job Guide', '4Cr Job Guide', 'Free Courses Guide', 'HR Interview Guide'
  difficulty: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], default: 'Intermediate' },
  tags: [{ type: String }],
  isBookmarked: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Resource', resourceSchema);
