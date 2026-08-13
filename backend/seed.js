const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Resource = require('./models/Resource');
const Internship = require('./models/Internship');
const Hackathon = require('./models/Hackathon');
const Quiz = require('./models/Quiz');

dotenv.config();

const mongoURI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/career_navigator';

const seedData = async () => {
  try {
    await mongoose.connect(mongoURI);
    console.log('🌱 Connected to MongoDB for seeding...');

    await Resource.deleteMany({});
    await Internship.deleteMany({});
    await Hackathon.deleteMany({});
    await Quiz.deleteMany({});

    // 1. EXTRACTED RESOURCES FROM ALL 5 PDFs
    const resources = [
      // PDF 1: APTITUDE
      {
        title: 'Quantitative Aptitude Master Guide',
        category: 'Aptitude',
        subcategory: 'Numerical Aptitude',
        description: 'Comprehensive coverage of Percentages, Profit & Loss, Ratios, Speed-Distance-Time, and Work-Time formulas.',
        content: 'Key Topics:\n1. Percentages (% change, successive discount)\n2. Profit & Loss (CP, SP, Mark Price formulas)\n3. Time & Work (Efficiency method)\n4. Speed, Distance & Time (Train & Boat/Stream problems)\n5. Permutation, Combination & Probability.',
        sourceGuide: 'All About Aptitude PDF',
        difficulty: 'Intermediate',
        tags: ['Quant', 'Placement', 'Formula', 'TCS', 'Infosys']
      },
      {
        title: 'Logical Reasoning Question Patterns',
        category: 'Aptitude',
        subcategory: 'Logical Reasoning',
        description: 'Puzzles, Blood Relations, Syllogisms, Direction Sense, Coding-Decoding, and Seating Arrangements.',
        content: 'Logical Reasoning Breakdown:\n- Syllogisms: Use Venn diagram approach.\n- Blood Relations: Family tree mapping.\n- Coding-Decoding: Alphabet positional values (A=1...Z=26).\n- Seating Arrangement: Linear and Circular strategies.',
        sourceGuide: 'All About Aptitude PDF',
        difficulty: 'Intermediate',
        tags: ['Logical', 'Reasoning', 'Puzzles', 'Placement']
      },
      {
        title: 'Verbal Ability & Grammar Revision',
        category: 'Aptitude',
        subcategory: 'Verbal Ability',
        description: 'Articles, Prepositions, Sentence Rearrangement, Reading Comprehension, and Spotting Errors.',
        content: 'Focus Areas:\n- Spotting Errors in Subject-Verb agreement.\n- Preposition placement in formal sentences.\n- Rapid paragraph comprehension techniques.',
        sourceGuide: 'All About Aptitude PDF',
        difficulty: 'Beginner',
        tags: ['Verbal', 'English', 'Grammar']
      },

      // PDF 2 & PDF 3: OFF CAMPUS JOBS & 4CR JOB GUIDE
      {
        title: 'ATS Resume Building & Referral Cold Emails',
        category: 'Resume',
        subcategory: 'Off-Campus Strategy',
        description: 'Customizing resumes per JD using AI prompts, email templates for job inquiries, referrals, and LinkedIn 1-hour job hack.',
        content: 'Key Guidelines:\n1. Customize resume for each JD with relevant keywords.\n2. Quantifiable achievements (Metrics > Buzzwords).\n3. LinkedIn Hack: Use date filter and change `f_TPR=r86400` to `f_TPR=r3600` to find jobs posted in last 1 hour.\n4. Referral Request Template included in Interview section.',
        sourceGuide: 'How to Crack Off Campus Jobs PDF',
        difficulty: 'Intermediate',
        tags: ['Resume', 'LinkedIn', 'Referral', 'Cold Email']
      },
      {
        title: 'High-Impact Full-Stack Project Ideas (RentMate, FluxPay)',
        category: 'DSA',
        subcategory: 'Full-Stack Projects',
        description: 'Real-world project ideas that recruiters value: Car Rental App, RentMate, FluxPay Blockchain app, and AI Chatbots.',
        content: 'Project Blueprints:\n- RentMate (MERN Stack): Tenant rental management, online rent payments, maintenance tickets, map location.\n- FluxPay (React Native + Node.js): Cross-country payment simulator.\n- Car Rental Booking App: ImageKit + React + Node + MongoDB.',
        sourceGuide: 'How to get 4cr Job PDF',
        difficulty: 'Advanced',
        tags: ['MERN', 'Projects', 'React', 'Node.js', 'GitHub']
      },
      {
        title: 'HFT & Quant Preparation Guide',
        category: 'Quant/HFT',
        subcategory: 'Quantitative Finance',
        description: 'Math, Probability, Linear Algebra, Stochastic Processes, C++ low latency coding, and market order book simulation.',
        content: 'Quant Pillars:\n1. Math: Probability, Bayes Theorem, Linear Algebra, Calculus.\n2. C++: Low-latency memory optimization, pointers, multithreading.\n3. Projects: Backtesting engine, limit order book simulator.',
        sourceGuide: 'How to get 4cr Job PDF',
        difficulty: 'Advanced',
        tags: ['Quant', 'HFT', 'C++', 'Probability', 'Finance']
      },

      // PDF 4: FREE COURSES & CERTIFICATIONS
      {
        title: 'Google Generative AI & Cloud Courses',
        category: 'Free Course',
        subcategory: 'AI / Cloud',
        description: 'Free courses on GenAI, Large Language Models, and building AI agents on Google Cloud Skills Boost.',
        content: 'Includes free training badges for Introduction to Generative AI, LLMs, and prompt engineering.',
        sourceGuide: 'Free Courses PDF',
        difficulty: 'Beginner',
        tags: ['Google', 'GenAI', 'Free Certification']
      },
      {
        title: 'Oracle Free Cloud & AI Certifications',
        category: 'Free Course',
        subcategory: 'Cloud Infrastructure',
        description: 'Free training and exam attempt in AI, Data Science, and Oracle Cloud Infrastructure (OCI).',
        content: 'Official Oracle certification path for cloud architecture and AI foundation.',
        sourceGuide: 'Free Courses PDF',
        difficulty: 'Intermediate',
        tags: ['Oracle', 'OCI', 'Certification']
      },
      {
        title: 'IBM SkillsBuild & Deloitte Virtual Internships',
        category: 'Free Course',
        subcategory: 'Cybersecurity & Engineering',
        description: 'Self-paced virtual internships on Deloitte Forage and IBM SkillsBuild cybersecurity analyst badge.',
        content: 'Practical hands-on virtual experience for resume enhancement.',
        sourceGuide: 'Free Courses PDF',
        difficulty: 'Intermediate',
        tags: ['IBM', 'Deloitte', 'Virtual Internship']
      },

      // PDF 5: HR INTERVIEW & STAR METHOD
      {
        title: 'HR Interview Questions & STAR Personal Story Bank',
        category: 'HR Interview',
        subcategory: 'Behavioral Interviews',
        description: '15+ top HR interview questions, STAR method response structures, and personal story bank creation.',
        content: 'STAR Framework:\n- Situation: Context & challenge\n- Task: Your responsibility\n- Action: Steps taken & skills used\n- Result: Quantifiable impact & learning.\n\nQuestions Covered: Tell me about yourself, Strengths & Weaknesses, Conflict resolution, Handling failure.',
        sourceGuide: 'Placement Series Day 5 HR Guide',
        difficulty: 'Beginner',
        tags: ['HR', 'STAR Method', 'Behavioral', 'Soft Skills']
      }
    ];

    await Resource.insertMany(resources);
    console.log('✅ Seeded Extracted Learning Resources.');

    // 2. SAMPLE INTERNSHIPS WITH SKILL MATCHING
    const internships = [
      {
        company: 'Adobe',
        role: 'Frontend Developer Intern',
        location: 'Noida / Remote',
        type: 'Hybrid',
        stipend: '₹80,000 / month',
        requiredSkills: ['JavaScript', 'React', 'HTML/CSS', 'Git/GitHub'],
        eligibility: '3rd & 4th Year B.Tech / BE',
        deadline: '30 Aug 2026',
        description: 'Build user-facing web applications using modern React.js and CSS frameworks.'
      },
      {
        company: 'Goldman Sachs',
        role: 'Engineering Summer Analyst',
        location: 'Bengaluru',
        type: 'On-site',
        stipend: '₹1,000,000 stipend total',
        requiredSkills: ['C++', 'DSA', 'Algorithms', 'SQL', 'Operating Systems'],
        eligibility: 'Pre-final Year CSE/IT',
        deadline: '15 Sep 2026',
        description: 'Develop high-performance financial algorithms and database backend services.'
      },
      {
        company: 'IMC Trading',
        role: 'Quantitative Developer Intern',
        location: 'Amsterdam / Remote',
        type: 'Hybrid',
        stipend: '₹1,500,000 / month equivalent',
        requiredSkills: ['C++', 'Python', 'Probability', 'DSA', 'Linear Algebra'],
        eligibility: 'Final Year CSE / Math',
        deadline: 'Rolling',
        description: 'Design low-latency trading engines and statistical arbitrage models.'
      },
      {
        company: 'TechCorp Startup',
        role: 'Full Stack MERN Developer Intern',
        location: 'Remote',
        type: 'Remote',
        stipend: '₹25,000 / month',
        requiredSkills: ['JavaScript', 'React', 'Node.js', 'Express.js', 'MongoDB'],
        eligibility: 'All college years eligible',
        deadline: 'Rolling',
        description: 'Build REST APIs and scalable React frontend dashboards.'
      }
    ];

    await Internship.insertMany(internships);
    console.log('✅ Seeded Sample Internships.');

    // 3. HACKATHONS
    const hackathons = [
      {
        title: 'National College Tech Innovators Hackathon 2026',
        organizer: 'AICTE / Industry Partners',
        mode: 'Hybrid',
        prizePool: '₹5,00,000 + Internship Opportunities',
        startDate: '25 Sep 2026',
        duration: '36 Hours',
        registrationLink: 'https://unstop.com',
        problemStatements: [
          {
            title: 'AI Student Career & Skill Navigator',
            category: 'Education & EdTech',
            description: 'Centralized platform providing personalized skill gap analysis, next action guidance, and AI career coaching.',
            recommendedStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Gemini AI']
          },
          {
            title: 'Automated Rental & Tenant Portal',
            category: 'Fintech & Proptech',
            description: 'Streamline property rental, ticket resolution, and lease payments.',
            recommendedStack: ['React Native', 'Node.js', 'MongoDB']
          }
        ],
        executionGuide: [
          { stepNumber: 1, title: 'Understand Problem Statement', description: 'Identify target users and exact pain points.' },
          { stepNumber: 2, title: 'Scope MVP Features', description: 'Select 3 core working features for demo.' },
          { stepNumber: 3, title: 'Assign Team Roles', description: 'Frontend lead, Backend/DB lead, AI/Pitch lead.' },
          { stepNumber: 4, title: 'Build & Deploy MVP', description: 'Use Vite + Vercel / Render for instant live link.' },
          { stepNumber: 5, title: 'Prepare Demo PPT', description: 'Focus on Problem -> Solution -> Demo -> Impact.' }
        ]
      }
    ];

    await Hackathon.insertMany(hackathons);
    console.log('✅ Seeded Hackathon Guidance.');

    // 4. QUIZZES
    const quizzes = [
      {
        title: 'Quantitative Aptitude Quick Diagnostic',
        category: 'Aptitude',
        difficulty: 'Medium',
        questions: [
          {
            questionText: 'If A can complete a work in 10 days and B in 15 days, how many days will they take working together?',
            options: ['5 days', '6 days', '7.5 days', '8 days'],
            correctOptionIndex: 1,
            explanation: 'Combined rate = (1/10 + 1/15) = 5/30 = 1/6. Total time = 6 days.'
          },
          {
            questionText: 'A item marked at ₹100 is sold at a 20% discount with 10% tax added. What is the final price?',
            options: ['₹80', '₹88', '₹90', '₹92'],
            correctOptionIndex: 1,
            explanation: 'Discounted price = 100 * 0.8 = ₹80. Tax = 80 * 0.10 = ₹8. Total = ₹88.'
          }
        ]
      },
      {
        title: 'DBMS Fundamentals Quiz',
        category: 'DBMS',
        difficulty: 'Medium',
        questions: [
          {
            questionText: 'Which normal form eliminates partial dependencies on a composite candidate key?',
            options: ['1NF', '2NF', '3NF', 'BCNF'],
            correctOptionIndex: 1,
            explanation: '2NF removes partial functional dependencies.'
          },
          {
            questionText: 'What does ACID stand for in DBMS transactions?',
            options: ['Atomicity, Consistency, Isolation, Durability', 'Access, Control, Index, Data', 'Algorithm, Capacity, Input, Disk', 'None of the above'],
            correctOptionIndex: 0,
            explanation: 'ACID guarantees transaction reliability.'
          }
        ]
      }
    ];

    await Quiz.insertMany(quizzes);
    console.log('✅ Seeded Practice Quizzes.');

    console.log('🎉 Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedData();
