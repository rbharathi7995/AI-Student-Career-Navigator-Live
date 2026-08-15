const express = require('express');
const router = express.Router();
const Resource = require('../models/Resource');
const Quiz = require('../models/Quiz');

// @route   GET /api/gate
router.get('/', async (req, res) => {
  try {
    const subjects = [
      {
        name: 'DBMS',
        weightage: '6 - 8 Marks',
        topicsCount: 12,
        syllabus: ['Normalization (1NF-BCNF)', 'SQL Queries & Optimization', 'Transactions & ACID', 'Indexing (B-Tree/Hash)', 'Concurrency Control & Locks'],
        practiceQuestions: [
          {
            q: 'Given a relation R(A, B, C, D) with FDs { A -> B, B -> C, C -> D }. What is the highest normal form of R?',
            options: ['1NF', '2NF', '3NF', 'BCNF'],
            ans: 1,
            solution: 'Candidate Key is A. In FD B -> C, B is not a superkey and C is not a prime attribute, violating 3NF. But there are no partial dependencies (A is a single attribute candidate key), so R is in 2NF.'
          },
          {
            q: 'Which lock protocol ensures Conflict Serializability and prevents Cascading Aborts?',
            options: ['Basic 2PL', 'Strict 2PL', 'Conservative 2PL', 'Rigorous 2PL'],
            ans: 1,
            solution: 'Strict 2-Phase Locking (Strict 2PL) holds all exclusive (write) locks until the transaction commits or aborts, which completely prevents cascading aborts.'
          }
        ]
      },
      {
        name: 'Operating Systems',
        weightage: '6 - 8 Marks',
        topicsCount: 14,
        syllabus: ['Processes & Threads', 'CPU Scheduling (FCFS, SJF, RR)', 'Memory Management & Paging', 'Virtual Memory & Page Replacement', 'Deadlocks & Semaphores'],
        practiceQuestions: [
          {
            q: 'In a paging system with 32-bit logical address, 4 KB page size, and 4-byte page table entry size, how many levels of page table are needed if each page table must fit into a single page frame?',
            options: ['1 Level', '2 Levels', '3 Levels', '4 Levels'],
            ans: 1,
            solution: 'Page size = 4 KB = 2^12 bytes => 12-bit offset. Number of pages = 2^32 / 2^12 = 2^20. Page frame holds 4 KB / 4 B = 1024 = 2^10 entries. 2^20 / 2^10 = 2^10 entries at outer level => 2 levels.'
          },
          {
            q: 'Which scheduling algorithm is provably optimal in terms of minimizing average waiting time for a given set of processes arriving at the same time?',
            options: ['Round Robin', 'Shortest Job First (SJF)', 'Priority Scheduling', 'FCFS'],
            ans: 1,
            solution: 'Shortest Job First (SJF / SRTF) is mathematically proven to give the minimum average waiting time.'
          }
        ]
      },
      {
        name: 'Computer Networks',
        weightage: '6 - 8 Marks',
        topicsCount: 15,
        syllabus: ['OSI 7-Layer & TCP/IP Model', 'Sliding Window Protocols (Go-Back-N, SR)', 'IP Addressing & Subnetting (CIDR)', 'Routing Algorithms (Distance Vector, Link State)', 'Application Layer (DNS, HTTP, SMTP)'],
        practiceQuestions: [
          {
            q: 'An IP subnet mask of 255.255.255.224 allows how many usable host addresses per subnet?',
            options: ['32', '30', '16', '14'],
            ans: 1,
            solution: '256 - 224 = 32 total addresses. 2 addresses are reserved (Network ID and Broadcast Address), so 32 - 2 = 30 usable host addresses.'
          },
          {
            q: 'In the Go-Back-N protocol with an m-bit sequence number, what is the maximum sender window size?',
            options: ['2^m', '2^m - 1', '2^(m-1)', '2^(m-1) - 1'],
            ans: 1,
            solution: 'In Go-Back-N, the sender window size must be at most 2^m - 1 to avoid sequence ambiguity.'
          }
        ]
      },
      {
        name: 'Data Structures & Algorithms',
        weightage: '10 - 13 Marks',
        topicsCount: 18,
        syllabus: ['Asymptotic Analysis & Recurrences', 'Trees, BST & AVL Balance', 'Graph Traversals (BFS, DFS, Dijkstra)', 'Dynamic Programming & Greedy', 'Sorting & Lower Bounds'],
        practiceQuestions: [
          {
            q: 'What is the solution to the recurrence T(n) = 2T(n/2) + n log n?',
            options: ['O(n log n)', 'O(n log^2 n)', 'O(n^2)', 'O(n)'],
            ans: 1,
            solution: 'By Master Theorem Case 2 extended (a = 2, b = 2, f(n) = n log n => n^(log_b a) = n^1 = n): T(n) = O(n log^2 n).'
          },
          {
            q: 'What is the worst-case number of comparisons required to find both the minimum and maximum elements in an unsorted array of size n?',
            options: ['2n - 2', '3n/2 - 2 (for even n)', 'n log n', 'n - 1'],
            ans: 1,
            solution: 'By comparing in pairs, we make n/2 comparisons for pairs, then n/2 - 1 for max and n/2 - 1 for min => 3n/2 - 2 comparisons.'
          }
        ]
      },
      {
        name: 'Theory of Computation',
        weightage: '8 - 10 Marks',
        topicsCount: 10,
        syllabus: ['DFA / NFA & Regular Expressions', 'Pumping Lemma for Regular Languages', 'Context-Free Grammars & Pushdown Automata', 'Turing Machines & Decidability', 'Chomsky Hierarchy'],
        practiceQuestions: [
          {
            q: 'Which of the following problems is DECIDABLE for Context-Free Languages (CFLs)?',
            options: ['Is L = Sigma*?', 'Is L1 intersection L2 empty?', 'Is L empty (Emptiness problem)?', 'Is L regular?'],
            ans: 2,
            solution: 'The Emptiness and Finiteness problems are decidable for CFLs. Universality, Equivalence, and Intersection-Emptiness are undecidable.'
          }
        ]
      },
      {
        name: 'Digital Logic & Computer Organization',
        weightage: '7 - 9 Marks',
        topicsCount: 12,
        syllabus: ['Boolean Algebra & K-Maps', 'Combinational Circuits (Multiplexers, Decoders)', 'Sequential Circuits & Flip-Flops', 'Instruction Pipelining & Hazards', 'Cache Memory Mapping'],
        practiceQuestions: [
          {
            q: 'A 5-stage pipeline has execution times of 10ns, 12ns, 14ns, 11ns, and 10ns. If the pipeline register delay is 1ns, what is the clock cycle time?',
            options: ['14 ns', '15 ns', '57 ns', '11.4 ns'],
            ans: 1,
            solution: 'Clock cycle time = Max stage delay + Register delay = 14 ns + 1 ns = 15 ns.'
          }
        ]
      },
      {
        name: 'Engineering Mathematics',
        weightage: '13 - 15 Marks',
        topicsCount: 12,
        syllabus: ['Linear Algebra (Eigenvalues, Rank)', 'Probability & Bayes Theorem', 'Calculus (Maxima, Minima, Integrals)', 'Discrete Mathematics (Graphs, Propositional Logic)'],
        practiceQuestions: [
          {
            q: 'If the eigenvalues of a 2x2 matrix are 3 and 5, what is the determinant of the matrix?',
            options: ['8', '15', '2', '1/15'],
            ans: 1,
            solution: 'The determinant of a matrix equals the product of its eigenvalues: 3 * 5 = 15.'
          }
        ]
      },
      {
        name: 'General Aptitude',
        weightage: '15 Marks',
        topicsCount: 10,
        syllabus: ['Numerical Computation & Estimation', 'Verbal Reasoning & English Grammar', 'Data Interpretation & Graphs', 'Spatial Aptitude (Paper Folding, Reflections)'],
        practiceQuestions: [
          {
            q: 'A sum of money doubles itself in 5 years at simple interest. In how many years will it become 4 times itself?',
            options: ['10 years', '15 years', '20 years', '25 years'],
            ans: 1,
            solution: 'SI for 5 years = Principal (P) => Rate = 20% per year. To become 4P, total interest needed = 3P => Time = 3P / (P * 0.20) = 15 years.'
          }
        ]
      }
    ];

    const pyqPortals = [
      { name: 'JNTUH B.Tech Official Question Papers', url: 'https://studentservices.jntuh.ac.in/oss/syllabus_action.html?level=1.B.Tech&l123=0&type=previousQPapers' },
      { name: 'ManaResults JNTUH Old Papers (All Branches)', url: 'https://www.manaresults.co.in/jntuh/jntuh-b-tech-old-previous-question-papers.php' },
      { name: 'ManaResults JNTUK Previous Question Papers', url: 'https://www.manaresults.co.in/b-tech-jntuk-old-previous-question-papers.php' },
      { name: 'JNTU Materials & R23 Question Banks', url: 'https://www.jntumaterials.co.in/2024/06/jntuk-btech-r23-1-1-previous-year.html' },
      { name: 'JNTU Fast Updates PYQ Collection', url: 'https://www.jntufastupdates.com/question-papers/' }
    ];

    const gateQuizzes = await Quiz.find({ category: { $in: ['GATE', 'DBMS', 'OS', 'CN', 'DSA'] } });
    const gateResources = await Resource.find({ category: { $in: ['Core CS', 'Aptitude', 'DSA'] } });

    res.json({
      subjects,
      pyqPortals,
      quizzes: gateQuizzes,
      resources: gateResources
    });
  } catch (error) {
    res.status(500).json({ message: 'Error fetching GATE prep content', error: error.message });
  }
});

module.exports = router;

