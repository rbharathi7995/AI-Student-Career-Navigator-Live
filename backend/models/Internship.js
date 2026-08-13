const mongoose = require('mongoose');

const internshipSchema = new mongoose.Schema({
  company: { type: String, required: true },
  role: { type: String, required: true },
  location: { type: String, default: 'Remote / Hybrid' },
  type: { type: String, enum: ['Remote', 'On-site', 'Hybrid'], default: 'Remote' },
  stipend: { type: String, default: 'Paid' },
  requiredSkills: [{ type: String }],
  eligibility: { type: String, default: 'Pre-final & Final Year Students' },
  deadline: { type: String, default: 'Rolling Applications' },
  applicationLink: { type: String, default: 'https://linkedin.com/jobs' },
  description: { type: String, default: '' },
  savedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  appliedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Internship', internshipSchema);
