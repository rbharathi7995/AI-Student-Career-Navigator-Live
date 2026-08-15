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

    // ─────────────────────────────────────────────────────────────────────────────
    // 1. EXTRACTED RESOURCES FROM ALL 5 PDFs (WITH DIRECT REAL URLs)
    // ─────────────────────────────────────────────────────────────────────────────
    const resources = [
      // === PDF 1: ALL ABOUT APTITUDE ===
      {
        title: 'Quantitative Aptitude Master Guide & Formulas',
        category: 'Aptitude',
        subcategory: 'Quantitative Aptitude',
        description: 'Comprehensive coverage of Percentages, Profit & Loss, Ratios, Speed-Distance-Time (Boats/Trains), Time & Work, and Probability.',
        content: `KEY QUANTITATIVE TOPICS & FORMULAS (from Aptitude Guide):
1. Percentages: % Change = [(New - Old) / Old] * 100. Successive change: A + B + (AB/100).
2. Profit & Loss: Profit = SP - CP, Profit% = (Profit/CP)*100. Marked Price: SP = MP * (1 - Discount%/100).
3. Ratio & Proportion: A:B = C:D => A*D = B*C. Mixture & Alligation rule of mean price.
4. Time & Work: If A takes X days and B takes Y days, together = (X*Y)/(X+Y) days.
5. Speed, Distance, Time: Speed = Distance/Time. Relative speed (same dir = S1-S2, opposite = S1+S2). Train passing pole = Length/Speed. Boat & Stream: Downstream = u+v, Upstream = u-v.
6. Permutations & Combinations: nPr = n!/(n-r)!, nCr = n!/[r!(n-r)!].
7. Probability: P(E) = Favorable Outcomes / Total Outcomes.
8. Data Interpretation: Line charts, Bar charts, Table charts, Pie charts analysis.`,
        url: 'https://www.geeksforgeeks.org/aptitude-for-placements/',
        sourceGuide: 'All About Aptitude PDF',
        difficulty: 'Intermediate',
        tags: ['Quant', 'Percentages', 'ProfitLoss', 'SpeedTime', 'Placements', 'Formulas']
      },
      {
        title: 'Logical Reasoning Question Patterns & Strategy',
        category: 'Aptitude',
        subcategory: 'Logical Reasoning',
        description: 'Puzzles, Blood Relations, Syllogisms, Direction Sense, Coding-Decoding, and Seating Arrangements.',
        content: `LOGICAL REASONING BREAKDOWN:
• Syllogisms: Use Venn diagram overlap method. All A are B, Some B are C.
• Blood Relations: Map family tree by generation (Grandparents -> Parents -> Self/Siblings).
• Direction Sense: Draw 8-point compass (N, S, E, W, NE, NW, SE, SW). Apply Pythagoras theorem for shortest distance.
• Coding-Decoding: Memorize letter ranks (A=1...Z=26, EJOTY=5,10,15,20,25) and reverse pairs (AZ, BY, CX...).
• Seating Arrangement: Linear (North/South facing) & Circular (Facing center vs outward).
• Data Sufficiency & Logical Deduction: Test statement 1 alone, statement 2 alone, or both combined.`,
        url: 'https://www.naukri.com/code360/guided-paths/top-150-interview-puzzles',
        sourceGuide: 'All About Aptitude PDF',
        difficulty: 'Intermediate',
        tags: ['Logical', 'Puzzles', 'BloodRelations', 'Syllogisms', 'Reasoning']
      },
      {
        title: 'Verbal Ability & Grammar Revision Guide',
        category: 'Aptitude',
        subcategory: 'Verbal Ability',
        description: 'Articles, Prepositions, Spotting Errors, Sentence Rearrangement, Reading Comprehension, Synonyms & Antonyms.',
        content: `VERBAL ABILITY ESSENTIALS:
• Spotting Errors: Check Subject-Verb Agreement, Pronoun Antecedents, Tense Consistency, Parallelism.
• Prepositions: Time (at 5pm, on Monday, in July), Place (in room, at desk, on table), Direction (into, toward).
• Articles: 'A' before consonant sounds, 'An' before vowel sounds, 'The' for specific nouns.
• Sentence Rearrangement (Para Jumbles): Find mandatory pairs, opening sentence (introduces topic), closing sentence.
• Reading Comprehension: Skim first for main idea, read questions, locate keywords in text, eliminate extreme answer choices.`,
        url: 'https://www.naukri.com/code360/guided-paths/aptitude-preparation',
        sourceGuide: 'All About Aptitude PDF',
        difficulty: 'Beginner',
        tags: ['Verbal', 'Grammar', 'SpottingErrors', 'Comprehension', 'English']
      },
      {
        title: 'General Aptitude: Clocks, Calendars & Visual Reasoning',
        category: 'Aptitude',
        subcategory: 'General Aptitude',
        description: 'Clocks angle formulas, Calendar odd days calculation, Water/Mirror image reflections, and Series.',
        content: `GENERAL APTITUDE FORMULAS & TRICKS:
• Clocks: Angle between hands = |(30*H - (11/2)*M)| degrees. Hands coincide 22 times in 24 hours.
• Calendars: Ordinary year has 1 odd day (365%7=1); Leap year has 2 odd days (366%7=2). Century years must divide by 400.
• Reflections: Water image flips vertically (upside down). Mirror image flips horizontally (left-to-right).
• Number & Letter Series: Look for difference patterns, squares/cubes, alternate sequence (+2, *3).
• Decision Making & Critical Reasoning: Base answers strictly on given passage facts without assuming external biases.`,
        url: 'https://github.com/sumitsojha88/Placement-Preparation/tree/main/Aptitude',
        sourceGuide: 'All About Aptitude PDF',
        difficulty: 'Intermediate',
        tags: ['Clocks', 'Calendars', 'Reflections', 'Series', 'GeneralAptitude']
      },

      // === PDF 3: FREE COURSES & VIRTUAL INTERNSHIPS ===
      {
        title: 'Google Generative AI & Cloud Training',
        category: 'Free Course',
        subcategory: 'Artificial Intelligence & Cloud',
        description: 'Learn fundamentals of GenAI, Large Language Models (LLMs), prompt engineering, and building AI agents on Google Cloud.',
        content: `OFFERING DETAILS:
• Provider: Google / Google Cloud Skills Boost
• Key Topics: Introduction to Generative AI, Large Language Models, Attention Mechanism, Transformer Architecture, Responsible AI.
• Benefits: Free hands-on labs, completion badges for LinkedIn resume verification.
• Format: Self-paced online modules.`,
        url: 'https://www.cloudskillsboost.google/course_templates/536',
        sourceGuide: 'Free Courses PDF',
        difficulty: 'Beginner',
        tags: ['Google', 'GenAI', 'LLM', 'Cloud', 'Free Certification']
      },
      {
        title: 'Deloitte Virtual Internships (Forage)',
        category: 'Free Course',
        subcategory: 'Virtual Internship & Experience',
        description: 'Gain practical experience in Cybersecurity, Data Analytics, and Technology Consulting. Open to all students.',
        content: `OFFERING DETAILS:
• Provider: Deloitte Australia & Global on Forage
• Tracks: Cybersecurity Analysis, Technology Consulting, Data Analytics & Strategy.
• Format: Practical scenario-based tasks simulating real employee workflows.
• Output: Free certificate of completion that can be added directly to your resume under Work Experience.`,
        url: 'https://www.theforage.com/simulations/deloitte-au/cyber-au',
        sourceGuide: 'Free Courses PDF',
        difficulty: 'Intermediate',
        tags: ['Deloitte', 'Forage', 'Virtual Internship', 'Cybersecurity', 'Resume Builder']
      },
      {
        title: 'Oracle Free Cloud & AI Training & Certification',
        category: 'Free Course',
        subcategory: 'Cloud Infrastructure & AI',
        description: 'Get free training access and free exam attempt in OCI (Oracle Cloud Infrastructure), AI Foundations, and Data Science.',
        content: `OFFERING DETAILS:
• Provider: Oracle University (Race to Certification)
• Key Paths: OCI Foundations Associate, Oracle Cloud Data Management, Oracle AI Foundations Associate.
• Benefits: High-value industry-recognized certifications completely free of cost during promotional cycles.`,
        url: 'https://mylearn.oracle.com',
        sourceGuide: 'Free Courses PDF',
        difficulty: 'Intermediate',
        tags: ['Oracle', 'OCI', 'Cloud', 'Data Science', 'Free Certification']
      },
      {
        title: 'IBM SkillsBuild & Cybersecurity Analyst Certificate',
        category: 'Free Course',
        subcategory: 'Cybersecurity & Enterprise Skills',
        description: 'Build foundational cybersecurity and IT skills with free courses and digital credentials on IBM SkillsBuild and Coursera.',
        content: `OFFERING DETAILS:
• Provider: IBM SkillsBuild / Coursera
• Key Topics: Threat intelligence, network security, penetration testing basics, compliance, SOC operations.
• Financial aid available on Coursera for the full Professional Certificate.`,
        url: 'https://skillsbuild.org',
        sourceGuide: 'Free Courses PDF',
        difficulty: 'Beginner',
        tags: ['IBM', 'Cybersecurity', 'SkillsBuild', 'Coursera', 'Certificates']
      },
      {
        title: 'Microsoft Learn Interactive Paths',
        category: 'Free Course',
        subcategory: 'Azure, AI & Power BI',
        description: 'Free interactive learning paths for Microsoft Azure, Azure AI Fundamentals, Power BI, and Data Engineering.',
        content: `OFFERING DETAILS:
• Provider: Microsoft Learn
• Key Topics: Azure Fundamentals (AZ-900), AI Fundamentals (AI-900), Power BI Data Analyst (PL-300).
• Sandbox cloud environments included for practical hands-on exercises without credit card requirements.`,
        url: 'https://learn.microsoft.com',
        sourceGuide: 'Free Courses PDF',
        difficulty: 'Beginner',
        tags: ['Microsoft', 'Azure', 'PowerBI', 'Cloud', 'Badges']
      },
      {
        title: 'AWS Skill Builder Cloud Training Library',
        category: 'Free Course',
        subcategory: 'AWS Cloud & Serverless',
        description: 'Over 600 free digital courses on cloud computing, AWS architecture, serverless, and machine learning.',
        content: `OFFERING DETAILS:
• Provider: Amazon Web Services (AWS)
• Key Topics: AWS Cloud Practitioner essentials, Serverless architectures, DynamoDB, S3, EC2 configuration.
• Gamified learning via AWS Cloud Quest.`,
        url: 'https://explore.skillbuilder.aws',
        sourceGuide: 'Free Courses PDF',
        difficulty: 'Intermediate',
        tags: ['AWS', 'Cloud', 'Serverless', 'DevOps', 'Architecture']
      },
      {
        title: 'GitHub Student Developer Pack',
        category: 'Free Course',
        subcategory: 'Developer Tools & Cloud Credits',
        description: 'Free access to developer tools, GitHub Copilot, domain names, cloud credits (DigitalOcean, Azure, AWS), and premium software.',
        content: `OFFERING DETAILS:
• Provider: GitHub Education
• Benefits: Free GitHub Pro, free GitHub Copilot subscription, JetBrains IDE educational licenses, free domain registration on Namecheap, free cloud hosting credits.
• Eligibility: Any enrolled college/university student with a valid student email or college ID card.`,
        url: 'https://education.github.com/pack',
        sourceGuide: 'Free Courses PDF',
        difficulty: 'Beginner',
        tags: ['GitHub', 'Copilot', 'StudentPack', 'FreeTools', 'Hosting']
      },
      {
        title: 'Meta Blueprint & Intel AI Developer Program',
        category: 'Free Course',
        subcategory: 'AR/VR, Marketing & Intel AI',
        description: 'Free training for digital marketing, AR/VR development (Meta Spark), and high-performance deep learning on Intel hardware.',
        content: `OFFERING DETAILS:
• Meta Blueprint: Digital strategy, advertising APIs, Meta Spark AR creation tools.
• Intel AI Developer Program: Intel oneAPI toolkit, OpenVINO for fast model inference, CPU/GPU accelerated deep learning.`,
        url: 'https://www.facebook.com/business/learn',
        sourceGuide: 'Free Courses PDF',
        difficulty: 'Intermediate',
        tags: ['Meta', 'Intel', 'AI', 'AR', 'DeepLearning']
      },

      // === PDF 4: HOW TO GET 4CR JOB & QUANT/HFT ===
      {
        title: 'Quant & HFT Beginner Roadmap (IMC, Optiver, HRT)',
        category: 'Quant/HFT',
        subcategory: 'Quantitative Trading & Low Latency',
        description: 'Comprehensive guide to breaking into High-Frequency Trading and Quant finance: Advanced Math, C++ low latency, and Financial Simulation.',
        content: `THE THREE PILLARS OF QUANT & HFT:
1. Advanced Mathematics: Probability & Bayes Theorem, Linear Algebra (eigenvalues), Calculus (multivariate), Stochastic Processes, Markov Chains.
2. Low-Latency C++: Pointer arithmetic, cache optimization, memory alignment, multithreading, lock-free queues.
3. Proof Projects: Backtesting engine with Yahoo Finance API, Black-Scholes options pricing model, limit order book matching engine simulator.
Top Companies: IMC Trading, Optiver, Jane Street, Hudson River Trading (HRT), Tower Research, Quadeye, WorldQuant.`,
        url: 'https://quantnet.com',
        sourceGuide: 'How to get 4cr Job PDF',
        difficulty: 'Advanced',
        tags: ['Quant', 'HFT', 'C++', 'Probability', 'Finance', 'IMC']
      },
      {
        title: 'High-Impact Full-Stack Project Blueprints (RentMate, FluxPay)',
        category: 'DSA',
        subcategory: 'Full-Stack Projects',
        description: 'Architecture and blueprints for real-world projects that get candidates shortlisted at top product companies.',
        content: `PROJECT BLUEPRINTS (from 4Cr Job Success Story):
• RentMate: Smart Rental Management platform (React/React Native + Node.js + MongoDB + REST APIs). Includes tenant listing, payment gateways, maintenance ticketing, map-based search.
• FluxPay: Cross-Country Payment simulator using React Native, Node.js, and blockchain/crypto wallet features.
• Car Rental Booking App: React.js, Express, MongoDB, and ImageKit for vehicle image management.
Requirements for placement resumes: Must have live deployed link, detailed README with setup, and real problem-solving functionality.`,
        url: 'https://github.com/sumitsojha88/Placement-Preparation',
        sourceGuide: 'How to get 4cr Job PDF',
        difficulty: 'Advanced',
        tags: ['MERN', 'Projects', 'React', 'NodeJS', 'RentMate', 'FluxPay']
      },

      // === PDF 5: SEMESTER EXAM & NOTEBOOKLM PREPARATION ===
      {
        title: 'AI Exam Prep & NotebookLM Study System',
        category: 'Core CS',
        subcategory: 'Semester Preparation',
        description: 'Strategies to score 90%+ in semester exams using AI: PYQ extraction, model answers, differentiator tables, and NotebookLM workflows.',
        content: `NOTEBOOKLM EXAM PREPARATION SYSTEM:
1. Single Source of Truth: Upload official syllabus, last 5 years' PYQs, lecture notes, and textbook chapters into a dedicated subject notebook.
2. High-Frequency Topic Extraction: Ask AI to rank top 5 most frequently tested 10-mark questions.
3. Model Solutions: Generate structured answers with headings, bullet points, LaTeX formulas, and diagrams.
4. Comparison Tables: Create 5-parameter differentiator tables for easily confused concepts (e.g., TCP vs UDP, Paging vs Segmentation).
5. 3-Stage Revision: 1st reading (notes + links) -> 2nd reading (flashcards/mind maps) -> Last-minute review.`,
        url: 'https://studentservices.jntuh.ac.in/oss/syllabus_action.html?level=1.B.Tech&l123=0&type=previousQPapers',
        sourceGuide: 'Get 90% in SEM Exam Using AI PDF',
        difficulty: 'Beginner',
        tags: ['NotebookLM', 'Semester', 'PYQ', 'NPTEL', 'ExamPrep', 'AI']
      },
      {
        title: 'CS Core Subjects: OS, DBMS, CN & OOP Master Notes',
        category: 'Core CS',
        subcategory: 'Computer Science Fundamentals',
        description: 'Key revision notes for Operating Systems, Database Management Systems, Computer Networks, and Object-Oriented Programming.',
        content: `CORE CS TOPICS FOR TECHNICAL INTERVIEWS & EXAMS:
• DBMS: Normalization (1NF to BCNF), ACID properties, Indexing (B-Tree/Hash), SQL joins & query optimization, Concurrency control & locks.
• Operating Systems: Processes vs Threads, CPU scheduling algorithms (FCFS, SJF, Round Robin), Memory management (Paging, Virtual Memory, LRU), Deadlocks (Banker's Algorithm), Semaphores.
• Computer Networks: OSI 7-layer model vs TCP/IP, TCP vs UDP, IP addressing & Subnetting, Routing protocols (OSPF, BGP), HTTP/HTTPS & DNS.
• OOP: Encapsulation, Inheritance, Polymorphism (Runtime/Compile-time), Abstraction, Interfaces & Abstract Classes.`,
        url: 'https://www.geeksforgeeks.org/operating-systems/',
        sourceGuide: 'How to Crack Off Campus Jobs PDF',
        difficulty: 'Intermediate',
        tags: ['DBMS', 'OS', 'CN', 'OOP', 'CoreCS', 'InterviewPrep']
      },

      // === PDF 2: RESUME & OFF-CAMPUS STRATEGY ===
      {
        title: 'ATS Resume Building & Cold Referral Strategy',
        category: 'Resume',
        subcategory: 'Off-Campus Strategy',
        description: 'Step-by-step guide to building ATS-compliant resumes, finding recent jobs via LinkedIn hacks, and requesting referrals.',
        content: `OFF-CAMPUS STRATEGY & ATS RESUME:
1. Resume Tailoring: Customize per JD using relevant keywords. Keep length 1 page for freshers.
2. Section Order: Header -> Summary -> Education -> Technical Skills -> Projects (with live links) -> Experience/Internships -> Achievements.
3. LinkedIn 1-Hour Hack: Search role -> filter by "Past 24 hours" -> in URL change 'f_TPR=r86400' to 'f_TPR=r3600' to see openings posted in the last 1 hour.
4. Application Target: 5-10 daily, 35-50 weekly. Follow up after 1-2 weeks.
5. Email Pattern: <firstName>.<lastName>@<company_domain>.`,
        url: 'https://github.com/sumitsojha88/Placement-Preparation',
        sourceGuide: 'How to Crack Off Campus Jobs PDF',
        difficulty: 'Intermediate',
        tags: ['Resume', 'ATS', 'LinkedIn', 'Referrals', 'ColdEmail', 'Jobs']
      }
    ];

    await Resource.insertMany(resources);
    console.log('✅ Seeded All Extracted Learning Resources with Direct Links.');

    // ─────────────────────────────────────────────────────────────────────────────
    // 2. VERIFIED INTERNSHIPS WITH LEGITIMATE APPLICATION DESTINATIONS
    // ─────────────────────────────────────────────────────────────────────────────
    const internships = [
      {
        company: 'Adobe',
        role: 'Frontend Developer Intern',
        location: 'Noida / Bengaluru / Remote',
        type: 'Hybrid',
        stipend: '₹80,000 / month',
        requiredSkills: ['JavaScript', 'React', 'HTML5', 'CSS3', 'Git'],
        eligibility: '3rd & 4th Year B.Tech / BE Students',
        deadline: 'Rolling Applications',
        applicationLink: 'https://www.adobe.com/careers.html',
        description: 'Build user-facing web applications using modern React.js and CSS frameworks for Adobe Creative Cloud components.'
      },
      {
        company: 'Goldman Sachs',
        role: 'Engineering Summer Analyst',
        location: 'Bengaluru / Hyderabad',
        type: 'On-site',
        stipend: '₹1,00,000 / month',
        requiredSkills: ['C++', 'DSA', 'Algorithms', 'SQL', 'Operating Systems'],
        eligibility: 'Pre-final Year CSE / IT / Circuital Branches',
        deadline: 'Upcoming Cycle',
        applicationLink: 'https://www.goldmansachs.com/careers/students/programs/',
        description: 'Develop high-performance financial systems, database backend services, and algorithmic risk computing pipelines.'
      },
      {
        company: 'IMC Trading',
        role: 'Quantitative Software Developer Intern',
        location: 'Amsterdam / Chicago / Remote',
        type: 'Hybrid',
        stipend: '₹2,50,000 / month equivalent',
        requiredSkills: ['C++', 'Python', 'Probability', 'DSA', 'Linear Algebra'],
        eligibility: 'Final Year CSE / Mathematics / Physics',
        deadline: 'Rolling Cycle',
        applicationLink: 'https://www.imc.com/us/careers/',
        description: 'Design ultra low-latency trading engines, algorithmic market making systems, and statistical models.'
      },
      {
        company: 'Deloitte',
        role: 'Technology & Cyber Virtual Internship',
        location: 'Remote (Forage)',
        type: 'Remote',
        stipend: 'Free Certified Experience',
        requiredSkills: ['Cybersecurity', 'Data Analysis', 'Python', 'Networking'],
        eligibility: 'Open to all college years and disciplines',
        deadline: 'Self-Paced / Always Open',
        applicationLink: 'https://www.theforage.com/simulations/deloitte-au/cyber-au',
        description: 'Complete hands-on cybersecurity forensic tasks, cloud architecture assessments, and earn an official Deloitte credential.'
      },
      {
        company: 'Wellfound (AngelList)',
        role: 'Full Stack Developer Intern (Early Stage Startups)',
        location: 'Remote',
        type: 'Remote',
        stipend: '₹25,000 - ₹50,000 / month',
        requiredSkills: ['React', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
        eligibility: 'Open to all developers with 2+ deployed projects',
        deadline: 'Active Openings',
        applicationLink: 'https://wellfound.com',
        description: 'Join fast-paced VC-funded startups building modern web and mobile applications using the MERN stack.'
      },
      {
        company: 'Cuvette Tech',
        role: 'Software Development Intern (Tech Startups)',
        location: 'Bengaluru / Remote',
        type: 'Remote',
        stipend: '₹20,000 - ₹40,000 / month',
        requiredSkills: ['JavaScript', 'React', 'Node.js', 'SQL', 'Git'],
        eligibility: 'All college years eligible',
        deadline: 'Rolling',
        applicationLink: 'https://cuvette.tech',
        description: 'Direct internship placements at verified high-growth Indian startups with streamlined 1-click applications.'
      },
      {
        company: 'Unstop',
        role: 'Tech Hiring & Coding Challenge Internships',
        location: 'Pan India / Remote',
        type: 'Hybrid',
        stipend: '₹30,000 - ₹75,000 / month',
        requiredSkills: ['DSA', 'Problem Solving', 'Python', 'C++', 'Java'],
        eligibility: 'B.Tech / MCA / Dual Degree Students',
        deadline: 'Ongoing Challenges',
        applicationLink: 'https://unstop.com',
        description: 'Participate in corporate hackathons and coding hiring challenges for direct PPI (Pre-Placement Interview) offers.'
      }
    ];

    await Internship.insertMany(internships);
    console.log('✅ Seeded Verified Internships with Legitimate URLs.');

    // ─────────────────────────────────────────────────────────────────────────────
    // 3. HACKATHONS & COMPREHENSIVE PROJECT BLUEPRINTS
    // ─────────────────────────────────────────────────────────────────────────────
    const hackathons = [
      {
        title: 'National College Tech Innovators Hackathon 2026',
        organizer: 'AICTE & Industry Partners',
        mode: 'Hybrid',
        prizePool: '₹5,00,000 + Internship Opportunities',
        startDate: '25 Sep 2026',
        duration: '36 Hours',
        registrationLink: 'https://unstop.com',
        problemStatements: [
          {
            title: 'RentMate — Smart Rental & Tenant Management App',
            category: 'Fintech & PropTech (from 4Cr Job Success Story)',
            description: 'Centralized dashboard enabling property owners to list rentals, manage tenants, track payments via automated gateways, and handle maintenance tickets.',
            recommendedStack: ['React Native / React', 'Node.js', 'Express', 'MongoDB', 'REST APIs']
          },
          {
            title: 'FluxPay — Cross-Country Blockchain Payment App',
            category: 'Fintech & Web3',
            description: 'Cross-border secure payment simulation platform integrating crypto wallet interfaces and transactional history tracking.',
            recommendedStack: ['React Native / Java', 'Firebase', 'Node.js', 'Web3 / Crypto APIs']
          },
          {
            title: 'Full-Stack Car Rental Booking Platform',
            category: 'E-Commerce & Logistics',
            description: 'End-to-end car rental booking portal with image upload via ImageKit, availability calendar, and booking payment receipts.',
            recommendedStack: ['React.js', 'Node.js', 'Express', 'MongoDB', 'ImageKit API']
          },
          {
            title: 'AI Student Career & Skill Navigator',
            category: 'EdTech & AI',
            description: 'Personalized career roadmap, skill gap diagnostic engine, and AI career coaching platform for engineering students.',
            recommendedStack: ['React', 'Node.js', 'Express', 'MongoDB', 'Google Gemini AI']
          }
        ],
        executionGuide: [
          { stepNumber: 1, title: 'Understand Problem Statement', description: 'Analyze target users and exact pain points.' },
          { stepNumber: 2, title: 'Scope 2 Core MVP Features', description: 'Focus strictly on working end-to-end user flows rather than many half-baked screens.' },
          { stepNumber: 3, title: 'Set Up Boilerplate in Hour 1', description: 'Initialize Vite React frontend and Express Node.js API skeleton.' },
          { stepNumber: 4, title: 'Implement Core Data Flow', description: 'Connect forms to backend APIs and MongoDB database.' },
          { stepNumber: 5, title: 'Deploy Live Link Early (Hour 5)', description: 'Deploy frontend on Vercel/Netlify and backend on Render/Railway.' },
          { stepNumber: 6, title: 'Prepare 5-Slide Pitch Deck', description: 'Problem -> Solution -> Tech Architecture -> Live Demo -> Scalability & Impact.' }
        ]
      }
    ];

    await Hackathon.insertMany(hackathons);
    console.log('✅ Seeded Hackathons & Project Blueprints.');

    // ─────────────────────────────────────────────────────────────────────────────
    // 4. PRACTICE QUIZZES (APTITUDE, DBMS, OS, CN, DSA, GATE)
    // ─────────────────────────────────────────────────────────────────────────────
    const quizzes = [
      {
        title: 'Quantitative Aptitude Diagnostic: Time & Work',
        category: 'Aptitude',
        difficulty: 'Medium',
        questions: [
          {
            questionText: 'If A can complete a work in 10 days and B in 15 days, how many days will they take working together?',
            options: ['5 days', '6 days', '7.5 days', '8 days'],
            correctOptionIndex: 1,
            explanation: 'Combined 1-day work = (1/10 + 1/15) = (3 + 2)/30 = 5/30 = 1/6. Total days = 6 days.'
          },
          {
            questionText: 'An item marked at ₹100 is sold at a 20% discount with 10% tax added on the discounted price. What is the final price?',
            options: ['₹80', '₹88', '₹90', '₹92'],
            correctOptionIndex: 1,
            explanation: 'Discounted price = 100 * (1 - 0.20) = ₹80. Tax = 80 * 0.10 = ₹8. Final price = ₹88.'
          },
          {
            questionText: 'A train 150m long is running at 54 km/h. How long will it take to pass a stationary pole?',
            options: ['8 seconds', '10 seconds', '12 seconds', '15 seconds'],
            correctOptionIndex: 1,
            explanation: 'Speed in m/s = 54 * (5/18) = 15 m/s. Time = Distance / Speed = 150 / 15 = 10 seconds.'
          }
        ]
      },
      {
        title: 'Logical Reasoning: Blood Relations & Coding',
        category: 'Aptitude',
        difficulty: 'Medium',
        questions: [
          {
            questionText: 'Pointing to a photograph, Rahul said, "She is the daughter of my grandfather\'s only son." How is the woman related to Rahul?',
            options: ['Mother', 'Sister', 'Cousin', 'Aunt'],
            correctOptionIndex: 1,
            explanation: 'Grandfather\'s only son = Rahul\'s father. Daughter of Rahul\'s father = Rahul\'s sister.'
          },
          {
            questionText: 'In a certain code language, "APPLE" is written as "EQTPI". What is the code for "GRAPE"?',
            options: ['KVEPI', 'KVETI', 'JVESH', 'KUERI'],
            correctOptionIndex: 1,
            explanation: 'Each letter is shifted forward by 4 positions: G(+4)=K, R(+4)=V, A(+4)=E, P(+4)=T, E(+4)=I => KVETI.'
          }
        ]
      },
      {
        title: 'DBMS Core Fundamentals Quiz',
        category: 'DBMS',
        difficulty: 'Medium',
        questions: [
          {
            questionText: 'Which Normal Form removes partial functional dependency on a composite primary key?',
            options: ['1NF', '2NF', '3NF', 'BCNF'],
            correctOptionIndex: 1,
            explanation: '2NF requires the relation to be in 1NF and no non-prime attribute should be partially dependent on any candidate key.'
          },
          {
            questionText: 'What does the "I" stand for in ACID properties of database transactions?',
            options: ['Integrity', 'Isolation', 'Indexing', 'Iteration'],
            correctOptionIndex: 1,
            explanation: 'Isolation ensures that concurrent execution of transactions leaves the database in the same state as if executed sequentially.'
          },
          {
            questionText: 'Which SQL join returns all rows from the left table and matched rows from the right table?',
            options: ['INNER JOIN', 'LEFT OUTER JOIN', 'RIGHT OUTER JOIN', 'FULL JOIN'],
            correctOptionIndex: 1,
            explanation: 'LEFT OUTER JOIN returns all records from the left table and matched records from the right table (with NULLs for unmatched).'
          }
        ]
      },
      {
        title: 'Operating Systems & Concurrency Quiz',
        category: 'OS',
        difficulty: 'Medium',
        questions: [
          {
            questionText: 'Which CPU scheduling algorithm may lead to starvation of longer processes?',
            options: ['FCFS', 'Round Robin', 'Shortest Job First (SJF)', 'FIFO'],
            correctOptionIndex: 2,
            explanation: 'SJF gives preference to shorter processes, causing longer processes to starve if short processes arrive continuously.'
          },
          {
            questionText: 'Which of the following is NOT one of Coffman\'s four conditions for deadlock?',
            options: ['Mutual Exclusion', 'Hold and Wait', 'Preemption Allowed', 'Circular Wait'],
            correctOptionIndex: 2,
            explanation: 'Deadlock requires "No Preemption". If preemption is allowed, deadlock cannot occur.'
          }
        ]
      },
      {
        title: 'Computer Networks & Protocols Quiz',
        category: 'CN',
        difficulty: 'Medium',
        questions: [
          {
            questionText: 'At which OSI layer does the TCP protocol operate?',
            options: ['Network Layer', 'Transport Layer', 'Data Link Layer', 'Application Layer'],
            correctOptionIndex: 1,
            explanation: 'TCP and UDP operate at Layer 4 (Transport Layer).'
          },
          {
            questionText: 'What is the default port number for secure HTTPS communication?',
            options: ['80', '8080', '443', '22'],
            correctOptionIndex: 2,
            explanation: 'Port 443 is used for HTTPS (HTTP over SSL/TLS), while Port 80 is used for unencrypted HTTP.'
          }
        ]
      },
      {
        title: 'GATE CSE Engineering Mathematics & Algorithms',
        category: 'GATE',
        difficulty: 'Hard',
        questions: [
          {
            questionText: 'What is the time complexity of Dijkstra\'s algorithm using a Min-Heap (Binary Heap)?',
            options: ['O(V^2)', 'O((V + E) log V)', 'O(V * E)', 'O(E log E)'],
            correctOptionIndex: 1,
            explanation: 'With a binary min-heap, inserting and decreasing key takes O(log V) leading to O((V + E) log V).'
          },
          {
            questionText: 'For an n x n square matrix A, if det(A) = 0, which of the following is true?',
            options: ['A is invertible', 'A has rank n', '0 is an eigenvalue of A', 'Columns of A are linearly independent'],
            correctOptionIndex: 2,
            explanation: 'det(A) is the product of eigenvalues. If det(A) = 0, at least one eigenvalue must be 0.'
          }
        ]
      }
    ];

    await Quiz.insertMany(quizzes);
    console.log('✅ Seeded All Practice Quizzes.');

    console.log('🎉 Database seeding completed successfully with all PDF data!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedData();
