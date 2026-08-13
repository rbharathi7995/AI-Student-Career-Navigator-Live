import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import {
  Sparkles,
  TrendingUp,
  Target,
  GraduationCap,
  Trophy,
  BookOpen,
  Briefcase,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Bookmark,
  Clock,
  Compass,
  Award
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { user, profile } = useAuth();
  const navigate = useNavigate();

  const [nextActionRecommendation, setNextActionRecommendation] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  // Derive progress values or defaults
  const skills = profile?.skillProficiency
    ? (profile.skillProficiency instanceof Map
        ? Object.fromEntries(profile.skillProficiency)
        : profile.skillProficiency)
    : {
        'JavaScript': 70,
        'React': 65,
        'Node.js': 40,
        'MongoDB': 35,
        'DSA': 45,
        'Aptitude': 50,
        'DBMS': 40,
        'Operating Systems': 35
      };

  const placementProgress = profile?.placementProgress || {
    aptitude: 40,
    dsa: 45,
    technicalInterview: 30,
    hrInterview: 50,
    resume: 60
  };

  const gateProgress = profile?.gateProgress || {
    dbms: 40,
    os: 35,
    cn: 30,
    dsa: 50,
    enggMath: 45,
    aptitude: 60
  };

  // Prominent "WHAT SHOULD I DO NEXT?" Engine Handler
  const handleAnalyzeWhatNext = () => {
    setIsAnalyzing(true);
    setTimeout(() => {
      // Find weakest skills / subjects
      const weakSubj = profile?.weakSubjects?.length > 0 ? profile.weakSubjects[0] : 'DBMS';
      const studyHours = profile?.dailyStudyTimeHours || 4;
      const targetRole = profile?.targetRole || 'Full Stack Developer';

      setNextActionRecommendation({
        title: `Priority Focus: Master ${weakSubj} Fundamentals & Backend APIs`,
        reason: `You are preparing for ${targetRole} and your ${weakSubj} progress is only 35%. Dedicated effort here will unlock major interview readiness.`,
        actionSteps: [
          `Spend your available ${studyHours} hours today on ${weakSubj} concepts (SQL Queries, Indexing & Normalization).`,
          `Complete 5 LeetCode DSA questions focused on Arrays & Strings.`,
          `Build a simple REST API in Node.js/Express with MongoDB integration as recommended in the 4Cr Job guide.`
        ],
        timeframe: '3 Days Strategy',
        targetPage: '/placements'
      });
      setIsAnalyzing(false);
    }, 600);
  };

  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Navbar pageTitle="Personalized Career Dashboard" />

        {/* HERO FEATURE: WHAT SHOULD I DO NEXT */}
        <div className="next-action-hero" style={{ marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
            <div style={{ maxWidth: '700px' }}>
              <div className="badge badge-primary" style={{ marginBottom: '0.5rem' }}>
                <Compass size={14} /> AI Recommendation Engine
              </div>
              <h2 style={{ fontSize: '1.75rem', fontWeight: '800', marginBottom: '0.5rem' }}>
                WHAT SHOULD I DO NEXT?
              </h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                Based on your target role (<strong style={{ color: '#FFF' }}>{profile?.targetRole || 'Full Stack Developer'}</strong>), weak subjects, and daily study budget of <strong style={{ color: '#FFF' }}>{profile?.dailyStudyTimeHours || 4} hrs</strong>.
              </p>
            </div>
            <button
              onClick={handleAnalyzeWhatNext}
              className="btn btn-gradient"
              disabled={isAnalyzing}
              style={{ fontSize: '1rem', padding: '0.85rem 1.75rem' }}
            >
              <Sparkles size={20} />
              {isAnalyzing ? 'Analyzing Progress...' : 'Get Next Priority Action'}
            </button>
          </div>

          {/* Render Action Output */}
          {nextActionRecommendation && (
            <div style={{ marginTop: '1.5rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
                <span className="badge badge-warning">{nextActionRecommendation.timeframe}</span>
                <h3 style={{ fontSize: '1.2rem', color: '#F8FAFC' }}>{nextActionRecommendation.title}</h3>
              </div>
              <p style={{ color: '#CBD5E1', fontSize: '0.92rem', marginBottom: '1rem' }}>
                {nextActionRecommendation.reason}
              </p>
              <div style={{ background: 'rgba(15, 23, 42, 0.6)', padding: '1rem 1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', marginBottom: '1rem' }}>
                <div style={{ fontWeight: '700', fontSize: '0.85rem', color: '#818CF8', marginBottom: '0.5rem' }}>RECOMMENDED ACTION PLAN:</div>
                <ul style={{ listStyleType: 'none', paddingLeft: 0 }}>
                  {nextActionRecommendation.actionSteps.map((step, idx) => (
                    <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem', fontSize: '0.9rem', color: '#E2E8F0' }}>
                      <CheckCircle2 size={16} color="#34D399" /> {step}
                    </li>
                  ))}
                </ul>
              </div>
              <button onClick={() => navigate(nextActionRecommendation.targetPage)} className="btn btn-primary" style={{ fontSize: '0.85rem' }}>
                Start Practice Now <ArrowRight size={16} />
              </button>
            </div>
          )}
        </div>

        {/* PROFILE SUMMARY & QUICK METRICS */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginBottom: '2rem' }}>
          <div className="glass-card" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <span className="badge badge-primary">Profile Summary</span>
              <GraduationCap size={20} color="#818CF8" />
            </div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.25rem' }}>{user?.name || 'Student'}</h3>
            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{profile?.college}</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>{profile?.department} • {profile?.year}</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginTop: '1rem' }}>
              {profile?.goals?.map((g) => (
                <span key={g} className="badge badge-secondary" style={{ fontSize: '0.7rem' }}>{g}</span>
              ))}
            </div>
          </div>

          <div className="glass-card" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <span className="badge badge-success">Placement Prep</span>
              <Award size={20} color="#34D399" />
            </div>
            <div style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '0.25rem' }}>
              {Math.round((placementProgress.aptitude + placementProgress.dsa + placementProgress.technicalInterview + placementProgress.hrInterview + placementProgress.resume) / 5)}%
            </div>
            <div className="progress-bar-container" style={{ margin: '0.5rem 0 1rem' }}>
              <div className="progress-bar-fill success" style={{ width: `${Math.round((placementProgress.aptitude + placementProgress.dsa + placementProgress.technicalInterview + placementProgress.hrInterview + placementProgress.resume) / 5)}%` }} />
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              Aptitude: {placementProgress.aptitude}% | DSA: {placementProgress.dsa}% | Tech: {placementProgress.technicalInterview}%
            </div>
          </div>

          <div className="glass-card" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
              <span className="badge badge-warning">GATE Preparation</span>
              <BookOpen size={20} color="#FBBF24" />
            </div>
            <div style={{ fontSize: '1.8rem', fontWeight: '800', marginBottom: '0.25rem' }}>
              {Math.round((gateProgress.dbms + gateProgress.os + gateProgress.cn + gateProgress.dsa + gateProgress.enggMath) / 5)}%
            </div>
            <div className="progress-bar-container" style={{ margin: '0.5rem 0 1rem' }}>
              <div className="progress-bar-fill warning" style={{ width: `${Math.round((gateProgress.dbms + gateProgress.os + gateProgress.cn + gateProgress.dsa + gateProgress.enggMath) / 5)}%` }} />
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              DBMS: {gateProgress.dbms}% | OS: {gateProgress.os}% | CN: {gateProgress.cn}%
            </div>
          </div>
        </div>

        {/* SKILL PROGRESS & RECOMMENDED FOR YOU GRID */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem', flexWrap: 'wrap' }}>
          
          {/* SKILL PROGRESS SECTION */}
          <div className="glass-card" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
              <h3 style={{ fontSize: '1.15rem' }}>Skill Mastery Progress</h3>
              <button onClick={() => navigate('/skill-analysis')} className="btn btn-secondary" style={{ fontSize: '0.8rem', padding: '0.35rem 0.75rem' }}>
                Full Analysis <ArrowRight size={14} />
              </button>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.25rem' }}>
              {Object.entries(skills).slice(0, 6).map(([skillName, score]) => (
                <div key={skillName}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.3rem' }}>
                    <span style={{ fontWeight: '600', color: '#E2E8F0' }}>{skillName}</span>
                    <span style={{ color: score < 40 ? '#FB7185' : '#818CF8', fontWeight: '700' }}>{score}%</span>
                  </div>
                  <div className="progress-bar-container">
                    <div className={`progress-bar-fill ${score < 40 ? 'danger' : score < 70 ? 'warning' : 'success'}`} style={{ width: `${score}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RECOMMENDED FOR YOU */}
          <div className="glass-card" style={{ padding: '1.5rem' }}>
            <h3 style={{ fontSize: '1.15rem', marginBottom: '1.25rem' }}>Recommended For You</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              
              <div style={{ padding: '0.85rem', borderRadius: 'var(--radius-md)', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)' }}>
                <span className="badge badge-primary" style={{ fontSize: '0.65rem', marginBottom: '0.3rem' }}>Extracted Guide</span>
                <div style={{ fontWeight: '700', fontSize: '0.9rem', color: '#F8FAFC' }}>Aptitude Short Tricks & Formulas</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>Derived from Aptitude Overview PDF</div>
                <button onClick={() => navigate('/aptitude')} className="btn btn-secondary" style={{ width: '100%', marginTop: '0.5rem', padding: '0.35rem', fontSize: '0.8rem' }}>
                  Explore Aptitude <ArrowRight size={14} />
                </button>
              </div>

              <div style={{ padding: '0.85rem', borderRadius: 'var(--radius-md)', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)' }}>
                <span className="badge badge-success" style={{ fontSize: '0.65rem', marginBottom: '0.3rem' }}>HR Story Bank</span>
                <div style={{ fontWeight: '700', fontSize: '0.9rem', color: '#F8FAFC' }}>STAR Method Personal Story Toolkit</div>
                <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>Derived from Placement HR Guide</div>
                <button onClick={() => navigate('/interviews')} className="btn btn-secondary" style={{ width: '100%', marginTop: '0.5rem', padding: '0.35rem', fontSize: '0.8rem' }}>
                  Open Interview Prep <ArrowRight size={14} />
                </button>
              </div>

            </div>
          </div>

        </div>
      </main>
    </div>
  );
};

export default Dashboard;
