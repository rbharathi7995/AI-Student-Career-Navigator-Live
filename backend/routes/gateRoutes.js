const express = require('express');
const router = express.Router();
const Resource = require('../models/Resource');
const Quiz = require('../models/Quiz');

// @route   GET /api/gate
router.get('/', async (req, res) => {
  try {
    const subjects = [
      { name: 'DBMS', topicsCount: 12, syllabus: ['Normalization', 'SQL Queries', 'Transactions', 'Indexing', 'ACID'] },
      { name: 'Operating Systems', topicsCount: 14, syllabus: ['Processes & Threads', 'CPU Scheduling', 'Memory Management', 'Virtual Memory', 'Deadlocks'] },
      { name: 'Computer Networks', topicsCount: 15, syllabus: ['OSI & TCP/IP', 'Routing Algorithms', 'HTTP/HTTPS', 'Network Security', 'Sockets'] },
      { name: 'Data Structures & Algorithms', topicsCount: 18, syllabus: ['Arrays & Strings', 'Trees & BST', 'Graphs (DFS/BFS)', 'Dynamic Programming', 'Sorting'] },
      { name: 'Theory of Computation', topicsCount: 10, syllabus: ['DFA/NFA', 'Context Free Grammars', 'Turing Machines', 'P vs NP'] },
      { name: 'Compiler Design', topicsCount: 8, syllabus: ['Lexical Analysis', 'Parsing (LL/LR)', 'Intermediate Code', 'Code Optimization'] },
      { name: 'Digital Logic', topicsCount: 10, syllabus: ['Boolean Algebra', 'K-Maps', 'Combinational Circuits', 'Sequential Circuits'] },
      { name: 'Engineering Mathematics', topicsCount: 12, syllabus: ['Linear Algebra', 'Calculus', 'Probability & Statistics', 'Discrete Math'] },
      { name: 'General Aptitude', topicsCount: 10, syllabus: ['Numerical Ability', 'Verbal Reasoning', 'Spatial Aptitude'] }
    ];

    const gateResources = await Resource.find({ category: 'GATE' });
    const gateQuizzes = await Quiz.find({ category: { $in: ['GATE', 'DBMS', 'OS', 'CN', 'DSA'] } });

    res.json({
      subjects,
      resources: gateResources,
      quizzes: gateQuizzes
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching GATE prep content', error: error.message });
  }
});

module.exports = router;
