/**
 * Rule-Based Recommendation Engine for AI Student Career Navigator
 * Evaluates profile state: goals, current skills, weak subjects, target role gaps, available study time.
 */

const generateRecommendations = (profile) => {
  const targetRole = profile?.targetRole || 'Full Stack Developer';
  const studyHours = profile?.dailyStudyTimeHours || 4;
  const weakSubjects = profile?.weakSubjects || ['DBMS', 'Computer Networks'];
  const goals = profile?.goals || ['Placements', 'Hackathons'];

  // Role Skill Matrix Definition
  const roleRequiredSkills = {
    'Full Stack Developer': ['JavaScript', 'React', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'DSA', 'SQL'],
    'Frontend Developer': ['HTML5', 'CSS3', 'JavaScript', 'React', 'TypeScript', 'Responsive Design', 'Git'],
    'Backend Developer': ['Node.js', 'Express.js', 'MongoDB', 'SQL', 'REST APIs', 'System Design', 'DSA'],
    'AI/ML Engineer': ['Python', 'PyTorch/TensorFlow', 'Linear Algebra', 'Probability', 'NumPy', 'DSA'],
    'Data Analyst': ['Python', 'SQL', 'Pandas', 'Data Visualization', 'Aptitude', 'Statistics'],
    'Software Developer': ['C++', 'DSA', 'DBMS', 'Operating Systems', 'Computer Networks', 'OOP'],
    'Quant Engineer': ['C++', 'Python', 'Probability', 'Linear Algebra', 'Stochastic Processes', 'DSA']
  };

  const studentSkills = new Set([
    ...(profile?.programmingLanguages || []),
    ...(profile?.technicalSkills || [])
  ]);

  const targetSkills = roleRequiredSkills[targetRole] || roleRequiredSkills['Full Stack Developer'];

  const missingSkills = targetSkills.filter((skill) => !studentSkills.has(skill));
  const matchedSkills = targetSkills.filter((skill) => studentSkills.has(skill));

  // Determine top priority next action
  let primaryWeakness = weakSubjects[0] || missingSkills[0] || 'DBMS';

  const nextAction = {
    title: `Targeted Boost: ${primaryWeakness} & ${targetRole} Core Competencies`,
    summary: `Your progress in ${primaryWeakness} is currently identified as a primary gap for ${targetRole} applications.`,
    timeEstimate: `${Math.ceil(12 / studyHours)} Days Plan (${studyHours} hrs/day)`,
    highPrioritySteps: [
      `Spend ${Math.min(studyHours, 3)} hours today reviewing ${primaryWeakness} core concepts.`,
      `Practice 3 LeetCode or GATE questions on ${primaryWeakness}.`,
      missingSkills.length > 0 ? `Build a mini-project incorporating ${missingSkills[0]}.` : 'Refactor existing project code.'
    ],
    recommendedResources: [
      { title: `${primaryWeakness} Revision Guide`, category: 'Core CS' },
      { title: `STAR HR Method for Technical Profiles`, category: 'HR Interview' }
    ]
  };

  return {
    targetRole,
    matchedSkills,
    missingSkills,
    matchRatePercentage: Math.round((matchedSkills.length / targetSkills.length) * 100),
    nextAction
  };
};

module.exports = { generateRecommendations };
