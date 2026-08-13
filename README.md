# AI Student Career Navigator 🎓🚀

A modern, personalized full-stack web application for college students — your **ONE platform** for Placement Prep, GATE, Hackathons, Internships, and AI Career Coaching.

## ✨ Core Features

| Feature | Description |
|---|---|
| 🎯 **WHAT SHOULD I DO NEXT?** | AI-powered next-action recommendation engine |
| 🤖 **AI Career Assistant** | Context-aware career chat using your actual profile |
| 📊 **Skill Gap Analysis** | Compare current skills vs target role requirements |
| 🗺️ **Dynamic Career Roadmap** | Progress-aware step-by-step learning path |
| 🎓 **Placement Preparation** | Aptitude, DSA, Technical & HR Interview coaching |
| 🏆 **Hackathon Guidance** | 15-step execution framework & 6-hour rapid playbook |
| 📘 **GATE CSE Prep** | Subject-wise progress & weak-topic detection |
| 💼 **Internship Matcher** | Skill match % calculator with missing skill guidance |
| 📚 **Knowledge Library** | Curated content extracted from 5 expert guides |
| 🔖 **Bookmarks & Progress** | Save resources and track your learning journey |

---

## 🛠 Tech Stack

- **Frontend**: React 18 + Vite + Vanilla CSS (Glassmorphism Design)
- **Backend**: Node.js + Express.js REST API
- **Database**: MongoDB + Mongoose
- **Auth**: JWT + bcryptjs
- **AI**: Google Gemini 1.5 Flash (with intelligent profile-aware fallback)

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB running locally (`mongod`) OR MongoDB Atlas URI

### 1. Clone & Install

```bash
# Install backend dependencies
cd backend
npm install

# Install frontend dependencies  
cd ../frontend
npm install
```

### 2. Configure Environment

Edit `backend/.env`:
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/career_navigator
JWT_SECRET=supersecret_career_navigator_jwt_key_2026
GEMINI_API_KEY=    # Optional: Add your Gemini API key for live AI responses
```

### 3. Seed the Database (One-time)

```bash
cd backend
npm run seed
```

This loads all knowledge content extracted from the 5 reference guides into MongoDB.

### 4. Start the Application

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
# Server: http://localhost:5000
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
# App: http://localhost:3000
```

---

## 🎬 Hackathon Demo Flow (18 Steps)

1. Open `http://localhost:3000` → Register new student account
2. Complete 4-step onboarding (college, goals, skills, target role)
3. Dashboard personalizes immediately with your profile
4. Click **"Get Next Priority Action"** → AI recommends tailored study plan
5. Go to **Skill Gap Analysis** → select "Full Stack Developer" → see match %
6. Check **Career Roadmap** → progress-aware step tracker
7. Open **Aptitude Hub** → complete a quiz → score appears instantly
8. Visit **GATE Prep** → weak subjects highlighted in red
9. Check **Hackathons** → 6-hour playbook + project blueprints (RentMate, FluxPay)
10. Visit **Internships** → see skill match % per internship (80%, 50%, etc.)
11. Open **AI Career Assistant** → ask: *"What should I learn next?"*
12. AI responds using your ACTUAL stored skills, weak subjects, and study hours
13. Ask: *"I am weak in DSA. Give me a 30-day plan"* → complete structured plan
14. Ask: *"Which internship is suitable for me?"* → personalized recommendations
15. Bookmark resources from the **Learning Library**
16. Check **My Progress** → see consolidated stats
17. Edit **Student Profile** → update weak subjects → recommendations update
18. Admin user can login → access **Admin Portal** → add new resources

---

## 📁 Project Structure

```
AI-Student-Career-Navigator/
├── backend/
│   ├── models/           User, StudentProfile, Resource, Internship, Hackathon, Quiz, Bookmark, ChatMessage
│   ├── routes/           Auth, Profile, Resources, Placements, GATE, Hackathons, Internships, AI, Roadmap, Admin
│   ├── services/         aiService.js (Gemini + Fallback) | recommendationEngine.js
│   ├── middleware/        authMiddleware.js (JWT + Admin check)
│   ├── seed.js           Database seeder with PDF-extracted knowledge
│   └── server.js         Express app entry point
│
└── frontend/
    ├── src/
    │   ├── components/   Sidebar.jsx, Navbar.jsx
    │   ├── context/      AuthContext.jsx
    │   ├── pages/        18 pages: Dashboard, Placements, Aptitude, Interviews, Gate, Hackathons,
    │   │                 Internships, Resources, SkillAnalysis, Roadmap, AIAssistant, ProgressPage,
    │   │                 Bookmarks, ProfilePage, AdminPage, Login, Register, Onboarding
    │   ├── services/     api.js (Axios client with JWT interceptor)
    │   ├── index.css     Design system (dark glassmorphism, responsive sidebar)
    │   └── App.jsx       React Router with protected routes
    └── vite.config.js    Vite proxy → backend port 5000
```

---

## 🔑 Knowledge Base (Extracted from 5 PDF Guides)

| Source Guide | Content Extracted |
|---|---|
| **All About Aptitude** | Quant formulas, Logical Reasoning patterns, Verbal Ability rules |
| **Off-Campus Job Hacking** | ATS resume guide, LinkedIn filter hack, referral cold email templates |
| **How to Get 4Cr Job** | RentMate/FluxPay project blueprints, HFT/Quant career guide |
| **Free Certifications** | Google GenAI, Oracle OCI, IBM SkillsBuild, Deloitte virtual internship |
| **HR STAR Interview Guide** | STAR method framework, 15 HR questions with templates, personal story bank |

---

## 📋 API Endpoints

| Method | Route | Description |
|---|---|---|
| POST | `/api/auth/register` | Register new student |
| POST | `/api/auth/login` | Login & get JWT token |
| POST | `/api/profile/onboarding` | Submit onboarding profile |
| PUT | `/api/profile` | Update profile |
| POST | `/api/skill-analysis/analyze` | Skill gap analysis for target role |
| GET | `/api/roadmap` | Dynamic career roadmap |
| GET | `/api/internships` | Internships with match % |
| POST | `/api/ai/chat` | AI career assistant chat |
| GET | `/api/ai/history` | Chat history |
| GET | `/api/hackathons` | Hackathon guidance & playbook |
| GET | `/api/gate` | GATE subject syllabus & quizzes |
| GET | `/api/resources` | Learning library (search + filter) |
| POST | `/api/bookmarks` | Toggle bookmark |
| GET | `/api/progress` | Student progress stats |

---

## 🌟 Built For

This is a **Hackathon MVP** for college students who are currently scattered across WhatsApp groups, PDFs, and 10 different websites for career guidance. This platform brings **everything into one personalized place**.

> *"Based on my current skills, goals, weaknesses, and progress — what should I do next?"*

That's the core question this platform answers, intelligently, every day.
