import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import API from '../services/api';
import { Trophy, Rocket, Clock, Users, Code, CheckCircle2, ArrowRight, ExternalLink, Sparkles, Layers, Server, Layout, Database, ShieldCheck } from 'lucide-react';

const Hackathons = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedBlueprint, setSelectedBlueprint] = useState(null);

  useEffect(() => {
    const fetchHackathons = async () => {
      try {
        const res = await API.get('/hackathons');
        setData(res.data);
      } catch (err) {
        console.error('Error fetching hackathon guide:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchHackathons();
  }, []);

  // Detailed blueprint specifications from PDF 4 (4Cr Job Guide) and PDF 2
  const blueprints = {
    'RentMate': {
      title: 'RentMate — Smart Rental & Tenant Management Platform',
      tagline: 'MERN Stack Tenant Lifecycle, Payment & Maintenance Portal (Featured in 4Cr Job Success Story)',
      problem: 'Property owners and tenants struggle with disjointed communication, manual rent collection tracking, slow maintenance ticket resolution, and lack of verified rental history.',
      targetUsers: 'Landlords, Property Managers, College Students & Urban Tenants.',
      solution: 'A unified full-stack portal with automated rent reminders, map-based location search, Stripe/Razorpay payment gateway integration, and real-time maintenance ticketing.',
      coreFeatures: [
        'Property listing & search with image uploads and map filters',
        'Automated rent due calculation and digital invoice generation',
        'Maintenance ticket tracker with status updates (Pending -> In Progress -> Resolved)',
        'Tenant verification & lease agreement document storage'
      ],
      mvpScope: 'Focus for Hackathon: (1) Property listing with filters, (2) User authentication (Owner vs Tenant), (3) Simple ticket raising & status toggle, (4) Mock payment checkout.',
      techStack: {
        frontend: 'React.js / React Native, Tailwind CSS, Leaflet/Mapbox API',
        backend: 'Node.js, Express.js, JWT Authentication',
        database: 'MongoDB Atlas with Mongoose schema indexing',
        thirdParty: 'Cloudinary / ImageKit for property photos, Stripe/Razorpay API'
      },
      devSteps: [
        'Hour 1: Set up MongoDB schema (User, Property, Lease, Ticket) and Express auth routes.',
        'Hour 2: Build property listing CRUD and image upload endpoint.',
        'Hour 3-4: Build React frontend with responsive cards, search filter, and ticket submission modal.',
        'Hour 5: Connect frontend to backend, test token auth, deploy on Vercel & Render.',
        'Hour 6: Record 2-minute demo video and prepare 5-slide pitch deck.'
      ],
      deployment: 'Frontend: Vercel / Netlify | Backend: Render / Railway | DB: MongoDB Atlas',
      demoPitch: 'Slide 1: Problem (Rental Chaos) -> Slide 2: Solution (RentMate Dashboard) -> Slide 3: Architecture -> Slide 4: Live Demo Flow -> Slide 5: Business Impact & Scalability'
    },
    'FluxPay': {
      title: 'FluxPay — Cross-Country Blockchain & Multi-Currency Payment Simulator',
      tagline: 'Fintech & Web3 Payment Platform for Fast Cross-Border Transactions',
      problem: 'Cross-border remittances suffer from high transaction fees (3-7%), multi-day settlement delays, and opaque currency conversion rates.',
      targetUsers: 'Freelancers, International Students, Remote Workers, and Cross-border Businesses.',
      solution: 'A decentralized / hybrid payment gateway simulating instant zero-gas or low-fee crypto transactions, currency conversion calculators, and transaction receipt ledgers.',
      coreFeatures: [
        'Multi-currency wallet dashboard (USD, INR, EUR, USDT/USDC simulation)',
        'Real-time forex rate conversion ticker via exchange rate API',
        'Instant peer-to-peer simulated transaction ledger with blockchain hash generation',
        'QR Code generation for merchant invoice checkout'
      ],
      mvpScope: 'Focus for Hackathon: (1) Wallet balance display, (2) Instant send/receive money between two registered users, (3) Transaction history feed with simulated block hashes.',
      techStack: {
        frontend: 'React.js / React Native, Ethers.js (or Web3.js), Chart.js for currency trends',
        backend: 'Node.js, Express.js, Crypto hashing modules',
        database: 'MongoDB / Firebase Firestore for user ledgers',
        thirdParty: 'CoinGecko / Fixer.io API for real-time exchange rates'
      },
      devSteps: [
        'Hour 1: Define User wallet schema with balances and transaction logs.',
        'Hour 2: Create atomic balance transfer endpoint with double-entry ledger security.',
        'Hour 3-4: Implement React UI with Send/Receive modals, wallet QR code, and transaction timeline.',
        'Hour 5: Deploy live demo on Vercel and test simultaneous transfers.',
        'Hour 6: Prepare pitch highlighting transaction cost reduction compared to SWIFT banking.'
      ],
      deployment: 'Frontend: Vercel | Backend: Render | DB: MongoDB Atlas / Firebase',
      demoPitch: 'Slide 1: The Remittance Problem -> Slide 2: The FluxPay Instant Settlement Engine -> Slide 3: Live Dual-User Transfer Demo -> Slide 4: Tech Stack -> Slide 5: Security & Roadmap'
    },
    'Car Rental Platform': {
      title: 'Full-Stack Car Rental Booking Platform',
      tagline: 'MERN Stack Vehicle Discovery, Booking Calendar & ImageKit Integration',
      problem: 'Small car rental companies lack modern digital booking systems, leading to double-booking errors and manual paper contracts.',
      targetUsers: 'Travelers, Road-trippers, and Car Rental Fleet Operators.',
      solution: 'A modern web platform for browsing cars by category, checking calendar availability in real-time, calculating trip pricing, and uploading vehicle photos with ImageKit CDN optimization.',
      coreFeatures: [
        'Vehicle fleet catalog with category filters (SUV, Sedan, Electric, Luxury)',
        'Interactive date-range picker with real-time price calculation',
        'ImageKit media pipeline for compressed high-speed vehicle photo rendering',
        'Customer booking confirmation receipt and admin fleet management'
      ],
      mvpScope: 'Focus for Hackathon: (1) Car catalog with category filter, (2) Date-picker booking flow, (3) Admin panel to add new cars with photo upload.',
      techStack: {
        frontend: 'React.js, Tailwind CSS, Lucide Icons, Date-fns',
        backend: 'Node.js, Express.js, Multer',
        database: 'MongoDB Atlas',
        thirdParty: 'ImageKit.io API for vehicle image CDN and optimization'
      },
      devSteps: [
        'Hour 1: Setup Express server, MongoDB Car & Booking models, ImageKit auth endpoint.',
        'Hour 2: Create Car upload endpoint with ImageKit file handling.',
        'Hour 3-4: Build React vehicle grid, filter sidebar, and booking modal with date calculations.',
        'Hour 5: Test booking flow end-to-end and deploy to Vercel/Render.',
        'Hour 6: Finalize presentation highlighting image optimization performance and UX.'
      ],
      deployment: 'Frontend: Vercel | Backend: Render | Assets: ImageKit CDN | DB: MongoDB Atlas',
      demoPitch: 'Slide 1: Fleet Management Pain Points -> Slide 2: Platform Overview -> Slide 3: Live Booking Demo -> Slide 4: ImageKit Performance Optimization -> Slide 5: Summary'
    },
    'AI Career Navigator': {
      title: 'AI Student Career & Skill Navigator',
      tagline: 'Personalized Skill Gap Diagnostic, Next Action Engine & Career Coach',
      problem: 'College students face information overload, unclear preparation paths, and lack of personalized feedback on their weak subjects and interview readiness.',
      targetUsers: 'Engineering & CS College Students, Job Aspirants, Placement Officers.',
      solution: 'An integrated career hub providing automated skill gap analysis against job role requirements, a "What Should I Do Next?" priority engine, topic-wise practice, and AI coaching.',
      coreFeatures: [
        'Onboarding skill matrix and target role alignment',
        '"What Should I Do Next?" smart recommendation generator',
        'Interactive diagnostic quizzes in Aptitude, Core CS, and GATE subjects',
        'ATS resume guidelines, cold email templates, and verified internship skill matching'
      ],
      mvpScope: 'Focus for Hackathon: (1) Profile onboarding, (2) Role skill-matcher calculation, (3) AI coaching prompt integration, (4) Interactive diagnostic quizzes.',
      techStack: {
        frontend: 'React.js, Vite, Vanilla CSS Design System, Lucide Icons',
        backend: 'Node.js, Express.js, JWT Authentication, Mongoose',
        database: 'MongoDB Atlas',
        thirdParty: 'Google Gemini AI API / Rule-based fallback engine'
      },
      devSteps: [
        'Hour 1: Implement user auth and student profile schema.',
        'Hour 2: Build recommendation engine comparing student skills vs target role requirements.',
        'Hour 3-4: Build interactive frontend dashboard, quiz engine, and internship matcher.',
        'Hour 5: Integrate Gemini AI assistant endpoint and deploy live on Render & Vercel.',
        'Hour 6: Prepare 5-slide pitch showcasing real student impact and end-to-end working demo.'
      ],
      deployment: 'Frontend: Vercel | Backend: Render | DB: MongoDB Atlas',
      demoPitch: 'Slide 1: The College Placement Dilemma -> Slide 2: AI Career Navigator Architecture -> Slide 3: Live Demo (Skill Match + Next Action Engine) -> Slide 4: Student Impact -> Slide 5: Team'
    }
  };

  const hiringPlatforms = [
    { name: 'Unstop Hiring Challenges', url: 'https://unstop.com', desc: 'Corporate hackathons and hiring challenges by top tech companies with direct PPIs.' },
    { name: 'HackerEarth Jobs & Challenges', url: 'https://hackerearth.com/jobs/', desc: 'Algorithmic hiring contests and online developer hackathons.' },
    { name: 'HackerRank Job Search', url: 'https://hackerrank.com/jobs/search', desc: 'Skill-certified coding assessments for software engineering roles.' }
  ];

  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Navbar pageTitle="Hackathon Guidance & Rapid Playbook" />

        {/* 6-HOUR RAPID HACKATHON PLAYBOOK (FROM PDF 2 & 4) */}
        <div className="glass-card" style={{ padding: '2rem', marginBottom: '2rem', borderLeft: '4px solid #06B6D4' }}>
          <div className="badge badge-gradient" style={{ marginBottom: '0.5rem' }}>Rapid Hackathon Blueprint</div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>6-Hour Hackathon Execution Playbook</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '1.25rem' }}>
            Short hackathons require strict feature scoping. Follow this timeline to ensure a fully functioning MVP and demo presentation.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            {data?.rapid6HourPlaybook?.map((step) => (
              <div key={step.hour} style={{ background: 'rgba(15,23,42,0.7)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                <span className="badge badge-primary" style={{ fontSize: '0.7rem' }}>{step.hour}</span>
                <div style={{ fontSize: '0.88rem', fontWeight: '700', marginTop: '0.4rem', color: '#F8FAFC' }}>
                  {step.task}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PROJECT IDEAS & INTERACTIVE BLUEPRINTS (FROM 4CR JOB GUIDE) */}
        <h2 style={{ fontSize: '1.4rem', marginBottom: '1.25rem' }}>Winning Hackathon Project Blueprints</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
          {data?.projectIdeas?.map((proj) => {
            const blueprintKey = Object.keys(blueprints).find(k => proj.name.includes(k)) || 'RentMate';
            return (
              <div key={proj.name} className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <span className="badge badge-success" style={{ marginBottom: '0.5rem' }}>{proj.stack}</span>
                  <h3 style={{ fontSize: '1.2rem', marginBottom: '0.4rem', color: '#F8FAFC' }}>{proj.name}</h3>
                  <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                    {proj.desc}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedBlueprint(blueprints[blueprintKey])}
                  className="btn btn-primary"
                  style={{ width: '100%', fontSize: '0.82rem', justifyContent: 'center' }}
                >
                  <Sparkles size={15} /> View Full Project Blueprint <ArrowRight size={14} />
                </button>
              </div>
            );
          })}
        </div>

        {/* HIRING CHALLENGES & CONTEST DIRECTORY (FROM PDF 2) */}
        <div className="glass-card" style={{ padding: '1.75rem', marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '1.35rem', marginBottom: '0.5rem' }}>Hackathons & Hiring Challenges Directory</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem', marginBottom: '1.25rem' }}>
            Participate in corporate hiring hackathons with high interview conversion rates (extracted from Off-Campus Job Guide).
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
            {hiringPlatforms.map((plat) => (
              <div key={plat.name} style={{ background: 'rgba(15,23,42,0.6)', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <h3 style={{ fontSize: '1.05rem', color: '#F8FAFC', marginBottom: '0.3rem' }}>{plat.name}</h3>
                  <p style={{ fontSize: '0.82rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                    {plat.desc}
                  </p>
                </div>
                <a
                  href={plat.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary"
                  style={{ width: '100%', fontSize: '0.78rem', textDecoration: 'none', justifyContent: 'center' }}
                >
                  Explore Contests <ExternalLink size={13} />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* 15-STEP HACKATHON WORKFLOW */}
        <div className="glass-card" style={{ padding: '2rem' }}>
          <h2 style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>15-Step Complete Hackathon Execution Workflow</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
            {[
              '1. Understand hackathon goals', '2. Understand problem statement', '3. Identify target users',
              '4. Pinpoint actual problem', '5. Brainstorm 5 solutions', '6. Select feasible solution',
              '7. Select team roles', '8. Select tech stack', '9. Design system architecture',
              '10. Build working MVP', '11. Test core flows', '12. Deploy live URL',
              '13. Prepare 5-slide PPT', '14. Record final video demo', '15. Deliver live pitch'
            ].map((stepText, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.75rem', borderRadius: 'var(--radius-md)', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)', fontSize: '0.85rem' }}>
                <CheckCircle2 size={16} color="#34D399" />
                <span>{stepText}</span>
              </div>
            ))}
          </div>
        </div>

        {/* BLUEPRINT DETAIL MODAL */}
        {selectedBlueprint && (
          <div style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.85)',
            backdropFilter: 'blur(8px)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1.5rem',
            zIndex: 200
          }}>
            <div className="glass-card" style={{ width: '100%', maxWidth: '850px', padding: '2rem', maxHeight: '90vh', overflowY: 'auto' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
                <div>
                  <span className="badge badge-success" style={{ fontSize: '0.7rem' }}>Project Blueprint Specification</span>
                  <h2 style={{ fontSize: '1.4rem', marginTop: '0.3rem', color: '#F8FAFC' }}>{selectedBlueprint.title}</h2>
                  <div style={{ fontSize: '0.85rem', color: '#818CF8' }}>{selectedBlueprint.tagline}</div>
                </div>
                <button onClick={() => setSelectedBlueprint(null)} className="btn btn-secondary" style={{ padding: '0.25rem 0.6rem' }}>✕</button>
              </div>

              {/* PROBLEM & SOLUTION */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1.5rem' }}>
                <div style={{ background: 'rgba(15,23,42,0.7)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                  <div style={{ fontWeight: '700', fontSize: '0.85rem', color: '#FB7185', marginBottom: '0.4rem' }}>PROBLEM STATEMENT:</div>
                  <div style={{ fontSize: '0.85rem', color: '#CBD5E1', lineHeight: '1.5' }}>{selectedBlueprint.problem}</div>
                </div>

                <div style={{ background: 'rgba(15,23,42,0.7)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                  <div style={{ fontWeight: '700', fontSize: '0.85rem', color: '#34D399', marginBottom: '0.4rem' }}>PROPOSED SOLUTION:</div>
                  <div style={{ fontSize: '0.85rem', color: '#CBD5E1', lineHeight: '1.5' }}>{selectedBlueprint.solution}</div>
                </div>
              </div>

              {/* MVP SCOPE & FEATURES */}
              <div style={{ background: 'rgba(99,102,241,0.08)', padding: '1rem', borderRadius: 'var(--radius-md)', borderLeft: '3px solid #6366F1', marginBottom: '1.5rem' }}>
                <div style={{ fontWeight: '700', fontSize: '0.88rem', color: '#818CF8', marginBottom: '0.4rem' }}>🎯 HACKATHON MVP SCOPE:</div>
                <div style={{ fontSize: '0.85rem', color: '#E2E8F0', lineHeight: '1.5', marginBottom: '0.6rem' }}>{selectedBlueprint.mvpScope}</div>
                <div style={{ fontWeight: '700', fontSize: '0.82rem', color: '#CBD5E1', marginBottom: '0.3rem' }}>Core Feature Set:</div>
                <ul style={{ paddingLeft: '1.2rem', margin: 0, fontSize: '0.82rem', color: '#CBD5E1', lineHeight: '1.6' }}>
                  {selectedBlueprint.coreFeatures.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </div>

              {/* TECH STACK & SYSTEM ARCHITECTURE */}
              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ fontWeight: '700', fontSize: '0.95rem', color: '#F8FAFC', marginBottom: '0.75rem' }}>🛠️ Tech Stack & System Architecture</div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '0.75rem' }}>
                  <div style={{ background: 'rgba(15,23,42,0.6)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
                    <div style={{ fontSize: '0.75rem', color: '#818CF8', fontWeight: '700' }}>FRONTEND</div>
                    <div style={{ fontSize: '0.82rem', color: '#E2E8F0', marginTop: '0.2rem' }}>{selectedBlueprint.techStack.frontend}</div>
                  </div>
                  <div style={{ background: 'rgba(15,23,42,0.6)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
                    <div style={{ fontSize: '0.75rem', color: '#34D399', fontWeight: '700' }}>BACKEND</div>
                    <div style={{ fontSize: '0.82rem', color: '#E2E8F0', marginTop: '0.2rem' }}>{selectedBlueprint.techStack.backend}</div>
                  </div>
                  <div style={{ background: 'rgba(15,23,42,0.6)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
                    <div style={{ fontSize: '0.75rem', color: '#FBBF24', fontWeight: '700' }}>DATABASE</div>
                    <div style={{ fontSize: '0.82rem', color: '#E2E8F0', marginTop: '0.2rem' }}>{selectedBlueprint.techStack.database}</div>
                  </div>
                  <div style={{ background: 'rgba(15,23,42,0.6)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-color)' }}>
                    <div style={{ fontSize: '0.75rem', color: '#38BDF8', fontWeight: '700' }}>APIs / CLOUD</div>
                    <div style={{ fontSize: '0.82rem', color: '#E2E8F0', marginTop: '0.2rem' }}>{selectedBlueprint.techStack.thirdParty}</div>
                  </div>
                </div>
              </div>

              {/* STEP-BY-STEP DEVELOPMENT WORKFLOW */}
              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ fontWeight: '700', fontSize: '0.95rem', color: '#F8FAFC', marginBottom: '0.75rem' }}>⏱️ Step-by-Step Rapid Development Timeline</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {selectedBlueprint.devSteps.map((step, idx) => (
                    <div key={idx} style={{ display: 'flex', gap: '0.5rem', alignItems: 'flex-start', background: 'rgba(15,23,42,0.5)', padding: '0.6rem 0.85rem', borderRadius: 'var(--radius-sm)', fontSize: '0.82rem', color: '#CBD5E1' }}>
                      <CheckCircle2 size={16} color="#34D399" style={{ flexShrink: 0, marginTop: '2px' }} />
                      <span>{step}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* DEMO & PITCH STRUCTURE */}
              <div style={{ background: 'rgba(15,23,42,0.7)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                <div style={{ fontWeight: '700', fontSize: '0.85rem', color: '#FBBF24', marginBottom: '0.3rem' }}>📊 5-SLIDE DEMO PITCH STRUCTURE:</div>
                <div style={{ fontSize: '0.82rem', color: '#CBD5E1', lineHeight: '1.5' }}>{selectedBlueprint.demoPitch}</div>
              </div>

            </div>
          </div>
        )}

      </main>
    </div>
  );
};

export default Hackathons;
