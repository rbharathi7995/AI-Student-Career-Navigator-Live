import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import { BarChart3, CheckCircle2, AlertTriangle, XCircle, ArrowRight, Sparkles } from 'lucide-react';

const SkillAnalysis = () => {
  const { profile } = useAuth();
  const [selectedRole, setSelectedRole] = useState(profile?.targetRole || 'Full Stack Developer');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);

  const roles = [
    'Full Stack Developer',
    'Frontend Developer',
    'Backend Developer',
    'AI/ML Engineer',
    'Data Analyst',
    'Software Developer',
    'Quant Engineer'
  ];

  const handleAnalyze = async (role) => {
    setSelectedRole(role);
    setLoading(true);
    try {
      const res = await API.post('/skill-analysis/analyze', { targetRole: role });
      setAnalysis(res.data);
    } catch (err) {
      console.error('Skill Analysis error:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    handleAnalyze(selectedRole);
  }, []);

  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Navbar pageTitle="AI Skill Gap Analysis" />

        {/* ROLE SELECTOR */}
        <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '2rem' }}>
          <label className="form-label" style={{ fontSize: '1rem', marginBottom: '0.75rem' }}>Select Target Career Role for Gap Analysis</label>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
            {roles.map((r) => {
              const isSelected = selectedRole === r;
              return (
                <button
                  key={r}
                  onClick={() => handleAnalyze(r)}
                  className={`btn ${isSelected ? 'btn-primary' : 'btn-secondary'}`}
                  style={{ fontSize: '0.88rem' }}
                >
                  {r}
                </button>
              );
            })}
          </div>
        </div>

        {/* ANALYSIS RESULTS */}
        {loading ? (
          <div>Analyzing Skill Matrix...</div>
        ) : analysis ? (
          <div>
            {/* MATCH RATE SCORE CARD */}
            <div className="next-action-hero" style={{ marginBottom: '2rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
                <div>
                  <span className="badge badge-primary"><Sparkles size={14} /> Role Readiness Score</span>
                  <h2 style={{ fontSize: '2rem', marginTop: '0.3rem' }}>
                    {analysis.matchRatePercentage}% Prepared for {selectedRole}
                  </h2>
                </div>
                <div className="progress-bar-container" style={{ width: '220px', height: '14px' }}>
                  <div className="progress-bar-fill success" style={{ width: `${analysis.matchRatePercentage}%` }} />
                </div>
              </div>
            </div>

            {/* SKILLS COMPARISON GRID */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
              
              {/* STRONG / MATCHED SKILLS */}
              <div className="glass-card" style={{ padding: '1.5rem' }}>
                <h3 style={{ fontSize: '1.15rem', color: '#34D399', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <CheckCircle2 size={20} color="#34D399" /> Strong & Matched Skills ({analysis.matchedSkills?.length})
                </h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {analysis.matchedSkills?.map((s) => (
                    <span key={s} className="badge badge-success" style={{ fontSize: '0.82rem', padding: '0.4rem 0.8rem' }}>
                      ✓ {s}
                    </span>
                  ))}
                  {analysis.matchedSkills?.length === 0 && <div style={{ color: 'var(--text-muted)' }}>None matched yet</div>}
                </div>
              </div>

              {/* MISSING / WEAK SKILLS */}
              <div className="glass-card" style={{ padding: '1.5rem' }}>
                <h3 style={{ fontSize: '1.15rem', color: '#FB7185', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <XCircle size={20} color="#FB7185" /> Missing & Weak Skill Gaps ({analysis.missingSkills?.length})
                </h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                  {analysis.missingSkills?.map((s) => (
                    <span key={s} className="badge badge-danger" style={{ fontSize: '0.82rem', padding: '0.4rem 0.8rem' }}>
                      ⚠️ {s}
                    </span>
                  ))}
                </div>
              </div>

            </div>

            {/* RECOMMENDED TARGET ACTION */}
            {analysis.nextAction && (
              <div className="glass-card" style={{ padding: '1.5rem' }}>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>{analysis.nextAction.title}</h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                  {analysis.nextAction.summary}
                </p>
                <div style={{ background: 'rgba(15,23,42,0.7)', padding: '1rem', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontWeight: '700', fontSize: '0.85rem', color: '#818CF8', marginBottom: '0.4rem' }}>IMMEDIATE ACTION PLAN:</div>
                  {analysis.nextAction.highPrioritySteps.map((step, idx) => (
                    <div key={idx} style={{ fontSize: '0.88rem', color: '#E2E8F0', marginBottom: '0.3rem' }}>
                      • {step}
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>
        ) : null}

      </main>
    </div>
  );
};

export default SkillAnalysis;
