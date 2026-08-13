/**
 * AI Career Assistant Service Abstraction
 * Connects to Google Gemini API if GEMINI_API_KEY is set, otherwise uses
 * an intelligent profile-aware fallback that gives specific, personalized answers.
 */

let GoogleGenerativeAI = null;
try {
  GoogleGenerativeAI = require('@google/generative-ai').GoogleGenerativeAI;
} catch (_) {
  // Package not installed — fallback engine will be used automatically
}

const processAIChat = async (userMessage, studentProfile = {}) => {
  const apiKey = process.env.GEMINI_API_KEY;

  const name = studentProfile.name || 'Student';
  const targetRole = studentProfile.targetRole || 'Full Stack Developer';
  const goals = (studentProfile.goals || ['Placements', 'Hackathons']).join(', ');
  const studyHours = studentProfile.dailyStudyTimeHours || 4;
  const weakSubjects = (studentProfile.weakSubjects || ['DBMS', 'Computer Networks']).join(', ');
  const progLangs = (studentProfile.programmingLanguages || ['JavaScript', 'C++']).join(', ');
  const techSkills = (studentProfile.technicalSkills || ['React', 'Node.js', 'MongoDB', 'DSA']).join(', ');

  // ── GEMINI API PATH ──────────────────────────────────────────────────────────
  if (apiKey && GoogleGenerativeAI) {
    try {
      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

      const prompt = `You are the AI Student Career Navigator assistant for ${name}.

STUDENT PROFILE:
- Target Role: ${targetRole}
- Active Goals: ${goals}
- Daily Study Budget: ${studyHours} hours/day
- Known Languages: ${progLangs}
- Technical Skills: ${techSkills}
- Identified Weak Subjects: ${weakSubjects}

RULES:
1. Give highly specific, actionable career advice using the student's exact profile data above.
2. Always reference their target role "${targetRole}" and weak subjects "${weakSubjects}".
3. Format responses clearly with bullet points or numbered steps.
4. Keep tone encouraging, professional, and college-student-friendly.

Student Question: ${userMessage}`;

      const result = await model.generateContent(prompt);
      return result.response.text();
    } catch (err) {
      console.warn('⚠️ Gemini API error — switching to profile-aware fallback:', err.message);
    }
  }

  // ── PROFILE-AWARE FALLBACK ENGINE ────────────────────────────────────────────
  const q = userMessage.toLowerCase();

  if (q.includes('learn next') || q.includes('what should i') || q.includes('study next')) {
    return `Hello ${name}! Here is your personalized guidance for **${targetRole}**:

**Current Strengths 💪**
You already know ${progLangs} — solid foundations!

**Top Priority Gap 🎯**
Your biggest gaps are **${weakSubjects}**. These are critical for ${targetRole} roles at top companies.

**Your Personalised 3-Day Plan (${studyHours} hrs/day)**
1. Spend ${Math.min(studyHours, 2)} hrs on **${weakSubjects.split(',')[0].trim()}** fundamentals (SQL queries, normalization, transactions).
2. Solve 3–5 LeetCode problems on Arrays & Strings to build DSA consistency.
3. Build a small REST API project using Node.js + Express + MongoDB and push it to GitHub.

Start with Day 1 today! 🚀`;
  }

  if (q.includes('dsa') || q.includes('30-day') || q.includes('30 day') || q.includes('weak in dsa')) {
    return `Here is your **30-Day DSA Battle Plan** for ${targetRole} interviews:

**Week 1 — Foundations**
- Days 1–3: Arrays (Two Pointer, Sliding Window)
- Days 4–5: Strings (Anagram, Palindrome)
- Days 6–7: Hashing (HashMap, HashSet)

**Week 2 — Linear Data Structures**
- Days 8–10: Linked Lists (Reversal, Cycle Detection)
- Days 11–12: Stacks & Queues (Monotonic Stack, BFS)
- Days 13–14: Recursion & Backtracking

**Week 3 — Trees & Graphs**
- Days 15–18: Binary Trees & BSTs
- Days 19–21: Graphs (BFS, DFS, Dijkstra)

**Week 4 — Dynamic Programming**
- Days 22–27: DP (Knapsack, LCS, Matrix Chain)
- Days 28–30: Mock assessments + review weakest topics

📌 Tip: Dedicate at least 1.5 hrs of your ${studyHours} daily hours to consistent DSA practice.`;
  }

  if (q.includes('hackathon') || q.includes('problem statement') || q.includes('mvp')) {
    return `Great choice, ${name}! Here's the **6-Hour Hackathon Rapid Playbook** for ${targetRole}:

**Hour 1** → Finalize problem statement + define 2 core MVP screens.
**Hour 2** → Set up Vite React frontend + Express/Node API skeleton.
**Hour 3–4** → Implement core user flow + connect to MongoDB.
**Hour 5** → Deploy live link (Vercel + Render) and test end-to-end.
**Hour 6** → Create 5-slide pitch deck: Problem → Tech Stack → Live Demo → Impact → Team.

💡 **Winning Project Ideas** (from our 4Cr Job Guide):
- 🏘️ **RentMate** — Tenant rental management (MERN Stack)
- 💳 **FluxPay** — Cross-border payments (React Native + Firebase)
- 🤖 **AI Career Navigator** — Student skill & career tracking (React + Gemini AI + Node)`;
  }

  if (q.includes('gate') || q.includes('subject')) {
    return `For **GATE CSE** preparation, ${name}:

Your recorded weak subjects are: **${weakSubjects}**

**Subject Priority Order (highest to lowest GATE weightage):**
1. 🔴 **${weakSubjects.split(',')[0]?.trim() || 'DBMS'}** — Highest priority. Cover in next 3 days.
2. 🟠 Operating Systems — CPU scheduling, memory management, deadlocks.
3. 🟡 Computer Networks — OSI layers, routing algorithms, TCP/IP.
4. 🟢 Algorithms & DSA — Graph algorithms, sorting, DP.
5. 🔵 Engineering Mathematics — Linear algebra, probability.

📌 Spend ${Math.round(studyHours * 0.6)} hrs/day on weak subjects and 1 hr on daily practice MCQs.`;
  }

  if (q.includes('internship') || q.includes('suitable') || q.includes('apply')) {
    return `For internship readiness, ${name}:

**Your Current Skill Profile:** ${progLangs}, ${techSkills}

**Best Matched Internship Roles:**
- ✅ **Full Stack Developer Intern** (Startups / TechCorp) — 85% match with your React + Node.js stack.
- ✅ **Frontend Developer Intern** (Adobe, Flipkart) — Strong React proficiency needed.
- ⚠️ **Backend Engineer Intern** (Goldman Sachs, Flipkart) — Strengthen SQL/DBMS and system design.

**Off-Campus Application Strategy (from our Job Hacking Guide):**
1. Use LinkedIn with the 1-hour job filter hack: change \`f_TPR=r86400\` → \`f_TPR=r3600\`.
2. Write a personalized cold-email referral request to a LinkedIn employee at your target company.
3. Apply on Unstop, Internshala, AngelList, and company career pages directly.`;
  }

  if (q.includes('interview') || q.includes('ready') || q.includes('technical')) {
    return `**Technical Interview Readiness Check** for ${name} targeting **${targetRole}**:

**✅ Strengths (Based on Your Profile):**
- Languages: ${progLangs} — solid communication in interviews.
- Frontend skills: React experience is a major positive.

**⚠️ Areas to Strengthen Before Interviews:**
- **${weakSubjects}** — frequently tested in software engineer interviews.
- **System Design basics** — explain how Twitter/Instagram stores posts.
- **DSA** — aim for 75+ LeetCode easy/medium problems solved.

**HR Round — STAR Method:**
Use our STAR Story Bank to prepare 4 personal incidents covering:
- Leadership, Conflict Resolution, Failure & Recovery, Teamwork.

You're on track! Keep at it 💪`;
  }

  // Default personalized response
  return `Great question, ${name}! As a **${targetRole}** aspirant with **${studyHours} hrs/day** available:

**Immediate Focus Areas:**
• Address your recorded weak subjects: **${weakSubjects}**
• Build 2 deployed full-stack projects (e.g., RentMate or AI Career Navigator)
• Solve 3 DSA problems daily and track progress in our platform

**Today's Suggested Plan:**
1. ${Math.min(studyHours, 2)} hrs → **${weakSubjects.split(',')[0]?.trim() || 'Core CS'}** revision
2. 1 hr → DSA practice (Arrays/Strings)
3. Remaining → Project building or resource reading

What specific area would you like to explore further today? 🎯`;
};

module.exports = { processAIChat };
