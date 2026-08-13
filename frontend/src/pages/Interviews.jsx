import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { MessageSquare, Sparkles, CheckCircle2, Bookmark, Code, UserCheck, Copy, Check } from 'lucide-react';

const Interviews = () => {
  const [copiedIdx, setCopiedIdx] = useState(null);

  // Story Bank Template State
  const [incidentTitle, setIncidentTitle] = useState('Leading College Tech Fest with Limited Budget');
  const [incidentDesc, setIncidentDesc] = useState('During my second year of college, I led the organizing team for our annual tech fest with a tight budget and 3 weeks to prepare. I delegated roles, raised sponsorships, and hosted 12+ events with double attendance.');
  
  const hrQuestions = [
    {
      q: 'Tell me about yourself',
      tip: 'Keep it short: College + Tech stack + 2 Key Projects + Career Interests',
      template: 'Hello, my name is [Name]. I am currently in my 3rd year studying Computer Science. My journey includes building MERN stack projects like RentMate and practicing DSA. My short-term goal is to secure a Full Stack Developer role.'
    },
    {
      q: 'Describe a time you faced conflict in a team & resolved it',
      tip: 'Use STAR: Situation, Task, Action, Outcome',
      template: 'During a final year project, team members disagreed on database architecture (SQL vs MongoDB). As team lead, I scheduled a technical pros/cons discussion, built consensus for MongoDB, and delivered the project on time.'
    },
    {
      q: 'What are your strengths and weaknesses?',
      tip: 'Strength: backed with proof. Weakness: with active improvement plan.',
      template: 'Strength: Adaptability (learned Node.js in 2 weeks for a hackathon). Weakness: Public speaking anxiety, which I am actively improving by participating in college tech presentations.'
    }
  ];

  const handleCopy = (text, idx) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(idx);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Navbar pageTitle="Technical & HR STAR Interview Coach" />

        {/* HERO BANNER */}
        <div className="glass-card" style={{ padding: '2rem', marginBottom: '2rem', borderLeft: '4px solid #6366F1' }}>
          <div className="badge badge-primary" style={{ marginBottom: '0.5rem' }}>Extracted HR Guide</div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>STAR Method Personal Story Toolkit</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
            In behavioral interviews, specific real-life incidents speak louder than generic answers. Prepare 4-5 strong story incidents to tackle 80% of behavioral questions.
          </p>
        </div>

        {/* INTERACTIVE PERSONAL STORY BANK BUILDER */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2.5rem' }}>
          <div className="glass-card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <UserCheck size={20} color="#818CF8" /> Build Your Story Bank Entry
            </h3>
            <div className="form-group">
              <label className="form-label">Incident Title</label>
              <input
                type="text"
                className="form-input"
                value={incidentTitle}
                onChange={(e) => setIncidentTitle(e.target.value)}
              />
            </div>
            <div className="form-group">
              <label className="form-label">Description (Context, Actions, Outcome)</label>
              <textarea
                className="form-textarea"
                rows={4}
                value={incidentDesc}
                onChange={(e) => setIncidentDesc(e.target.value)}
              />
            </div>
          </div>

          {/* AI PROMPT GENERATED STAR OUTPUT */}
          <div className="glass-card" style={{ padding: '1.5rem', background: 'rgba(99, 102, 241, 0.08)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <span className="badge badge-success"><Sparkles size={14} /> Formatted STAR Output</span>
              <button
                onClick={() => handleCopy(`S: ${incidentTitle}\nA: ${incidentDesc}`, 'story')}
                className="btn btn-secondary"
                style={{ fontSize: '0.75rem', padding: '0.25rem 0.6rem' }}
              >
                {copiedIdx === 'story' ? <Check size={14} color="#34D399" /> : <Copy size={14} />} Copy
              </button>
            </div>
            <div style={{ fontSize: '0.88rem', lineHeight: '1.7', color: '#E2E8F0' }}>
              <div><strong style={{ color: '#818CF8' }}>S (Situation):</strong> {incidentTitle}</div>
              <div style={{ marginTop: '0.4rem' }}><strong style={{ color: '#38BDF8' }}>T & A (Task & Action):</strong> {incidentDesc}</div>
              <div style={{ marginTop: '0.4rem' }}><strong style={{ color: '#34D399' }}>R (Result):</strong> Successfully achieved team goals, doubled participation, and developed leadership skills under pressure.</div>
            </div>
          </div>
        </div>

        {/* HR QUESTIONS WITH TEMPLATES */}
        <div>
          <h2 style={{ fontSize: '1.4rem', marginBottom: '1.25rem' }}>Top HR Questions & Fill-in-the-Blanks Templates</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {hrQuestions.map((item, idx) => (
              <div key={idx} className="glass-card" style={{ padding: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '0.5rem' }}>
                  <div>
                    <h3 style={{ fontSize: '1.1rem', color: '#F8FAFC', marginBottom: '0.3rem' }}>{item.q}</h3>
                    <div style={{ fontSize: '0.8rem', color: '#FBBF24', marginBottom: '0.75rem' }}>💡 Tip: {item.tip}</div>
                  </div>
                  <button
                    onClick={() => handleCopy(item.template, idx)}
                    className="btn btn-secondary"
                    style={{ fontSize: '0.78rem', padding: '0.3rem 0.75rem' }}
                  >
                    {copiedIdx === idx ? <Check size={14} color="#34D399" /> : <Copy size={14} />} Copy Template
                  </button>
                </div>
                <div style={{ background: 'rgba(15,23,42,0.7)', padding: '1rem', borderRadius: 'var(--radius-md)', fontSize: '0.88rem', color: '#CBD5E1', border: '1px solid var(--border-color)' }}>
                  {item.template}
                </div>
              </div>
            ))}
          </div>
        </div>

      </main>
    </div>
  );
};

export default Interviews;
