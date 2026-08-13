import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import API from '../services/api';
import { TrendingUp, Award, BookOpen, CheckCircle2, Trophy, Briefcase } from 'lucide-react';

const ProgressPage = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const res = await API.get('/progress');
        setData(res.data);
      } catch (err) {
        console.error('Error fetching progress:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProgress();
  }, []);

  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Navbar pageTitle="Comprehensive Student Progress Tracking" />

        {loading ? (
          <div>Loading Progress Data...</div>
        ) : (
          <div>
            {/* METRICS CARDS */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.25rem', marginBottom: '2rem' }}>
              <div className="glass-card" style={{ padding: '1.25rem', textAlign: 'center' }}>
                <BookOpen size={28} color="#818CF8" style={{ marginBottom: '0.5rem' }} />
                <div style={{ fontSize: '1.8rem', fontWeight: '800' }}>{data?.stats?.resourcesCompleted}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Resources & PDFs Completed</div>
              </div>

              <div className="glass-card" style={{ padding: '1.25rem', textAlign: 'center' }}>
                <Award size={28} color="#34D399" style={{ marginBottom: '0.5rem' }} />
                <div style={{ fontSize: '1.8rem', fontWeight: '800' }}>{data?.stats?.quizzesAttempted}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Diagnostic Quizzes Taken</div>
              </div>

              <div className="glass-card" style={{ padding: '1.25rem', textAlign: 'center' }}>
                <Trophy size={28} color="#FBBF24" style={{ marginBottom: '0.5rem' }} />
                <div style={{ fontSize: '1.8rem', fontWeight: '800' }}>{data?.stats?.dsaQuestionsSolved}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>DSA Problems Solved</div>
              </div>

              <div className="glass-card" style={{ padding: '1.25rem', textAlign: 'center' }}>
                <Briefcase size={28} color="#FB7185" style={{ marginBottom: '0.5rem' }} />
                <div style={{ fontSize: '1.8rem', fontWeight: '800' }}>{data?.stats?.internshipsApplied}</div>
                <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>Internship Applications</div>
              </div>
            </div>

            {/* DETAILED PROGRESS BREAKDOWN */}
            <div className="glass-card" style={{ padding: '1.5rem' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem' }}>Preparation Area Mastery Breakdown</h3>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                <div>
                  <h4 style={{ fontSize: '1rem', color: '#818CF8', marginBottom: '0.75rem' }}>Placement Preparation (52%)</h4>
                  {['Aptitude', 'DSA', 'Technical Interview', 'HR Interview', 'Resume'].map((cat, idx) => (
                    <div key={cat} style={{ marginBottom: '0.75rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.2rem' }}>
                        <span>{cat}</span>
                        <span>{40 + (idx * 8)}%</span>
                      </div>
                      <div className="progress-bar-container">
                        <div className="progress-bar-fill primary" style={{ width: `${40 + (idx * 8)}%` }} />
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <h4 style={{ fontSize: '1rem', color: '#FBBF24', marginBottom: '0.75rem' }}>GATE CSE Subjects (44%)</h4>
                  {['DBMS', 'Operating Systems', 'Computer Networks', 'Theory of Computation', 'Digital Logic'].map((cat, idx) => (
                    <div key={cat} style={{ marginBottom: '0.75rem' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.2rem' }}>
                        <span>{cat}</span>
                        <span>{30 + (idx * 7)}%</span>
                      </div>
                      <div className="progress-bar-container">
                        <div className="progress-bar-fill warning" style={{ width: `${30 + (idx * 7)}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>
        )}

      </main>
    </div>
  );
};

export default ProgressPage;
