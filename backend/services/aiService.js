/**
 * AI Career Assistant Service Abstraction
 * Supports only the intended student-career questions.
 */

let GoogleGenerativeAI = null;

try {
  GoogleGenerativeAI =
    require('@google/generative-ai').GoogleGenerativeAI;
} catch (_) {
  // Fallback engine will be used automatically
}

const processAIChat = async (userMessage, studentProfile = {}) => {
  const apiKey = process.env.GEMINI_API_KEY;

  const name = studentProfile.name || 'Student';
  const targetRole =
    studentProfile.targetRole || 'Full Stack Developer';
  const goals = (
    studentProfile.goals || ['Placements', 'Hackathons']
  ).join(', ');
  const studyHours =
    studentProfile.dailyStudyTimeHours || 4;
  const weakSubjects = (
    studentProfile.weakSubjects || ['DBMS', 'Computer Networks']
  ).join(', ');
  const progLangs = (
    studentProfile.programmingLanguages || ['JavaScript', 'C++']
  ).join(', ');
  const techSkills = (
    studentProfile.technicalSkills || [
      'React',
      'Node.js',
      'MongoDB',
      'DSA'
    ]
  ).join(', ');

  const q = String(userMessage || '').toLowerCase().trim();

  // ============================================================
  // GEMINI API
  // ============================================================

  if (apiKey && GoogleGenerativeAI) {
    try {
      const genAI = new GoogleGenerativeAI(apiKey);

      const model = genAI.getGenerativeModel({
        model: 'gemini-1.5-flash'
      });

      const prompt = `
You are the AI Student Career Navigator for ${name}.

You are ONLY designed to help with these five types of questions:

1. What should I learn next?
2. I am weak in DSA. Give me a 30-day plan.
3. Which GATE subject should I focus on?
4. How should I prepare for a hackathon?
5. Am I ready for a technical interview?

Student Profile:
- Target Role: ${targetRole}
- Goals: ${goals}
- Daily Study Time: ${studyHours} hours/day
- Programming Languages: ${progLangs}
- Technical Skills: ${techSkills}
- Weak Subjects: ${weakSubjects}

STRICT RULES:

- Understand the actual user question before answering.
- Only answer questions related to the five supported areas above.
- Variations of those questions are allowed.
- Do NOT randomly answer with DSA, GATE, interview, hackathon, or career information when the user's question is unrelated.
- If the user says hi, hello, hey, hii, bro, etc., greet them naturally and show the five supported question types.
- If the user says "how are you", respond naturally and then show the five supported question types.
- If the user asks something unrelated, politely tell them that the assistant currently supports only the five question types.
- Do not force the student's profile into unrelated questions.
- Give personalized answers when the question matches one of the five supported areas.
- Keep answers clear and useful for a college student.

The five supported questions are:

• What should I learn next?
• I am weak in DSA. Give me a 30-day plan.
• Which GATE subject should I focus on?
• How should I prepare for a hackathon?
• Am I ready for a technical interview?

User message:
${userMessage}
`;

      const result = await model.generateContent(prompt);

      return result.response.text();
    } catch (err) {
      console.warn(
        'Gemini API error — using fallback:',
        err.message
      );
    }
  }

  // ============================================================
  // CASUAL CONVERSATION
  // ============================================================

  if (
    q === 'hi' ||
    q === 'hii' ||
    q === 'hello' ||
    q === 'hey' ||
    q === 'hey bro' ||
    q === 'bro'
  ) {
    return `Hi ${name}! 👋

I'm your AI Student Career Assistant.

You can ask me things like:

• What should I learn next?
• I am weak in DSA. Give me a 30-day plan.
• Which GATE subject should I focus on?
• How should I prepare for a hackathon?
• Am I ready for a technical interview?

How can I help you today?`;
  }

  if (
    q.includes('how are you') ||
    q.includes("how's your") ||
    q === 'how r u'
  ) {
    return `I'm doing well, ${name}! 😊

I'm here to help you with your student-career preparation.

You can ask me:

• What should I learn next?
• I am weak in DSA. Give me a 30-day plan.
• Which GATE subject should I focus on?
• How should I prepare for a hackathon?
• Am I ready for a technical interview?`;
  }

  if (
    q === 'thanks' ||
    q === 'thank you' ||
    q === 'thx'
  ) {
    return `You're welcome, ${name}! 😊

You can ask me one of the supported student-career questions above whenever you need help.`;
  }

  // ============================================================
  // 1. WHAT SHOULD I LEARN NEXT?
  // ============================================================

  if (
    q.includes('learn next') ||
    q.includes('what should i learn') ||
    q.includes('what should i study') ||
    q.includes('study next') ||
    q.includes('next topic') ||
    q.includes('what to learn next')
  ) {
    return `Hello ${name}! Here is your personalized guidance for **${targetRole}**:

**Current Strengths 💪**
You already know ${progLangs} — solid foundations!

**Top Priority Gap 🎯**
Your biggest gaps are **${weakSubjects}**. These are important for your career preparation.

**Your Personalised 3-Day Plan (${studyHours} hrs/day)**

1. Spend ${Math.min(
      studyHours,
      2
    )} hrs on **${weakSubjects
      .split(',')[0]
      .trim()}** fundamentals.
2. Solve 3–5 DSA problems on Arrays & Strings.
3. Build or improve a small REST API project using Node.js + Express + MongoDB.

Start with Day 1 today! 🚀`;
  }

  // ============================================================
  // 2. DSA 30-DAY PLAN
  // ============================================================

  if (
    q.includes('30-day') ||
    q.includes('30 day') ||
    q.includes('30 days') ||
    q.includes('weak in dsa') ||
    q.includes('weak at dsa') ||
    q.includes('dsa plan')
  ) {
    return `Here is your **30-Day DSA Battle Plan** for ${targetRole} interviews:

**Week 1 — Foundations**
- Days 1–3: Arrays (Two Pointer, Sliding Window)
- Days 4–5: Strings (Anagram, Palindrome)
- Days 6–7: Hashing (HashMap, HashSet)

**Week 2 — Linear Data Structures**
- Days 8–10: Linked Lists (Reversal, Cycle Detection)
- Days 11–12: Stacks & Queues
- Days 13–14: Recursion & Backtracking

**Week 3 — Trees & Graphs**
- Days 15–18: Binary Trees & BSTs
- Days 19–21: Graphs (BFS, DFS, Dijkstra)

**Week 4 — Dynamic Programming**
- Days 22–27: DP (Knapsack, LCS, Matrix Chain)
- Days 28–30: Mock assessments + review weakest topics

📌 Tip: Dedicate at least 1.5 hrs of your ${studyHours} daily hours to consistent DSA practice.`;
  }

  // ============================================================
  // 3. GATE
  // ============================================================

  if (
    q === 'gate' ||
    q.includes('gate preparation') ||
    q.includes('gate cse') ||
    q.includes('gate subject') ||
    q.includes('subject should i focus') ||
    q.includes('roadmap for gate') ||
    q.includes('gate roadmap')
  ) {
    return `For **GATE CSE** preparation, ${name}:

Your recorded weak subjects are: **${weakSubjects}**

**Subject Priority Order:**

1. 🔴 **${
      weakSubjects.split(',')[0]?.trim() || 'DBMS'
    }** — Highest priority.
2. 🟠 Operating Systems — CPU scheduling, memory management, deadlocks.
3. 🟡 Computer Networks — OSI layers, routing algorithms, TCP/IP.
4. 🟢 Algorithms & DSA — Graph algorithms, sorting, DP.
5. 🔵 Engineering Mathematics — Linear algebra, probability.

📌 Spend ${Math.round(
      studyHours * 0.6
    )} hrs/day on weak subjects and 1 hr on daily practice MCQs.`;
  }

  // ============================================================
  // 4. HACKATHON
  // ============================================================

  if (
    q.includes('hackathon') ||
    q.includes('problem statement') ||
    q.includes('mvp')
  ) {
    return `Great choice, ${name}! Here's the **6-Hour Hackathon Rapid Playbook** for ${targetRole}:

**Hour 1** → Finalize problem statement + define 2 core MVP screens.

**Hour 2** → Set up React frontend + Express/Node API skeleton.

**Hour 3–4** → Implement core user flow + connect to MongoDB.

**Hour 5** → Deploy the live link and test everything end-to-end.

**Hour 6** → Create a 5-slide pitch deck:

Problem → Tech Stack → Live Demo → Impact → Team.

Focus on building a working MVP instead of adding too many features. 🚀`;
  }

  // ============================================================
  // 5. TECHNICAL INTERVIEW
  // ============================================================

  if (
    q.includes('technical interview') ||
    q.includes('interview readiness') ||
    q.includes('am i ready') ||
    q.includes('ready for interview') ||
    q.includes('interview preparation') ||
    q.includes('mock interview')
  ) {
    return `**Technical Interview Readiness Check** for ${name} targeting **${targetRole}**:

**Current Strengths 💪**

- Languages: ${progLangs}
- Frontend skills: React
- Technical skills: ${techSkills}

**Areas to Strengthen 🎯**

- **${weakSubjects}**
- DSA fundamentals
- REST APIs and backend concepts
- Project explanation
- Technical communication

**DSA Preparation**

Aim to become comfortable with Arrays, Strings, Hashing, Linked Lists, Trees and Graphs.

**Project Preparation**

Be ready to explain:

1. What problem your project solves
2. Why you selected your technology stack
3. How your backend works
4. How your database works
5. What challenges you faced

You can improve your readiness step-by-step before interviews. 💪`;
  }

  // ============================================================
  // UNSUPPORTED QUESTIONS
  // ============================================================

  return `I can help you with these student-career questions, ${name}! 👇

• What should I learn next?
• I am weak in DSA. Give me a 30-day plan.
• Which GATE subject should I focus on?
• How should I prepare for a hackathon?
• Am I ready for a technical interview?

Please ask me one of these types of questions, and I'll help you. 🎯`;
};

module.exports = { processAIChat };