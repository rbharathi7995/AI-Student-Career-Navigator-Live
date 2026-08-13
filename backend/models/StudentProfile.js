const mongoose = require('mongoose');

const studentProfileSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  name: { type: String, required: true },
  college: { type: String, default: '' },
  department: { type: String, default: '' },
  year: { type: String, default: '3rd Year' },
  
  // Selected Goals
  goals: [{ type: String }],
  
  // Skills breakdown
  programmingLanguages: [{ type: String }],
  technicalSkills: [{ type: String }],
  areasOfInterest: [{ type: String }],
  
  // Skill proficiency levels — stored as plain Mixed object so keys with dots (e.g. "Node.js") work fine
  skillProficiency: {
    type: mongoose.Schema.Types.Mixed,
    default: () => ({})
  },
  
  // Career targets
  careerGoal: { type: String, default: 'Full Stack Developer' },
  targetRole: { type: String, default: 'Full Stack Developer' },
  targetCompanies: [{ type: String }],
  
  // Preparation status & subjects
  currentPrepLevel: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], default: 'Intermediate' },
  strongSubjects: [{ type: String }],
  weakSubjects: [{ type: String }],
  
  // Experience & Portfolio
  projects: [{
    title: String,
    description: String,
    techStack: [String],
    liveUrl: String,
    githubUrl: String
  }],
  internships: [{
    company: String,
    role: String,
    duration: String,
    description: String
  }],
  certifications: [{ type: String }],
  
  // Time availability & metrics
  dailyStudyTimeHours: { type: Number, default: 4 },
  
  // Module specific progress metrics (0-100)
  placementProgress: {
    aptitude: { type: Number, default: 40 },
    dsa: { type: Number, default: 45 },
    technicalInterview: { type: Number, default: 30 },
    hrInterview: { type: Number, default: 50 },
    resume: { type: Number, default: 60 }
  },
  gateProgress: {
    dbms: { type: Number, default: 40 },
    os: { type: Number, default: 35 },
    cn: { type: Number, default: 30 },
    dsa: { type: Number, default: 50 },
    toc: { type: Number, default: 20 },
    compiler: { type: Number, default: 15 },
    digitalLogic: { type: Number, default: 25 },
    enggMath: { type: Number, default: 45 },
    aptitude: { type: Number, default: 60 }
  },
  hackathonProgress: {
    participatedCount: { type: Number, default: 1 },
    wonCount: { type: Number, default: 0 },
    currentStatus: { type: String, default: 'Planning MVP' },
    projects: [{ type: String }]
  },
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('StudentProfile', studentProfileSchema);
