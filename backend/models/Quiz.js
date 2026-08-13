const mongoose = require('mongoose');

const quizSchema = new mongoose.Schema({
  title: { type: String, required: true },
  category: { type: String, enum: ['Aptitude', 'DSA', 'DBMS', 'OS', 'CN', 'GATE', 'Interview'], required: true },
  difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], default: 'Medium' },
  questions: [{
    questionText: String,
    options: [String],
    correctOptionIndex: Number,
    explanation: String
  }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Quiz', quizSchema);
