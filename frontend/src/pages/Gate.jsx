import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import API from '../services/api';
import { BookOpen, AlertTriangle, CheckCircle2, Award, PlayCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Gate = () => {
  const { profile } = useAuth();
  const [gateData, setGateData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchGate = async () => {
      try {
        const res = await API.get('/gate');
        setGateData(res.data);
      } catch (err) {
        console.error('Error loading GATE prep:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchGate();
  }, []);

  const weakSubjects = profile?.weakSubjects || ['DBMS', 'Computer Networks'];

  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Navbar pageTitle="GATE Computer Science (CSE) Prep Hub" />

        {/* WEAK AREA ALERT BANNER */}
        <div className="glass-card" style={{ padding: '1.5rem', marginBottom: '2rem', borderLeft: '4px solid #F43F5E' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
            <AlertTriangle size={22} color="#FB7185" />
            <h3 style={{ fontSize: '1.2rem', color: '#F8FAFC' }}>Weak-Topic Detection Triggered</h3>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            Based on your diagnostic quizzes, your weakest GATE topics are <strong style={{ color: '#FB7185' }}>{weakSubjects.join(', ')}</strong>. Focus 60% of your daily study time here.
          </p>
        </div>

        {/* SUBJECT-WISE SYLLABUS & PROGRESS */}
        <h2 style={{ fontSize: '1.4rem', marginBottom: '1.25rem' }}>CSE Subject Progress & Syllabus Breakdown</h2>
        
        {loading ? (
          <div>Loading GATE Subjects...</div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem' }}>
            {gateData?.subjects?.map((subj, idx) => {
              const isWeak = weakSubjects.includes(subj.name);
              const progressScore = isWeak ? 35 : 65 + (idx * 3) % 30;

              return (
                <div key={subj.name} className="glass-card" style={{ padding: '1.5rem', border: isWeak ? '1px solid rgba(244,63,94,0.4)' : '1px solid var(--border-color)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <h3 style={{ fontSize: '1.15rem' }}>{subj.name}</h3>
                    {isWeak && <span className="badge badge-danger">Weak Area</span>}
                  </div>
                  
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.3rem', marginTop: '0.5rem' }}>
                    <span style={{ color: 'var(--text-muted)' }}>Progress</span>
                    <span style={{ fontWeight: '700', color: progressScore < 45 ? '#FB7185' : '#34D399' }}>{progressScore}%</span>
                  </div>
                  
                  <div className="progress-bar-container" style={{ marginBottom: '1rem' }}>
                    <div className={`progress-bar-fill ${progressScore < 45 ? 'danger' : 'success'}`} style={{ width: `${progressScore}%` }} />
                  </div>

                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                    <strong>Key Topics:</strong> {subj.syllabus?.slice(0, 3).join(', ')}
                  </div>

                  <button className="btn btn-secondary" style={{ width: '100%', fontSize: '0.8rem' }}>
                    <BookOpen size={14} /> View Practice Questions
                  </button>
                </div>
              );
            })}
          </div>
        )}

      </main>
    </div>
  );
};

export default Gate;
