const mongoose = require('mongoose');

const hackathonSchema = new mongoose.Schema({
  title: { type: String, required: true },
  organizer: { type: String, required: true },
  mode: { type: String, enum: ['Online', 'Offline', 'Hybrid'], default: 'Online' },
  prizePool: { type: String, default: 'Cash Prizes & Swag' },
  startDate: { type: String, default: 'Upcoming' },
  duration: { type: String, default: '48 Hours' },
  registrationLink: { type: String, default: 'https://unstop.com' },
  problemStatements: [{
    title: String,
    category: String,
    description: String,
    recommendedStack: [String]
  }],
  executionGuide: [{
    stepNumber: Number,
    title: String,
    description: String
  }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Hackathon', hackathonSchema);
