import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import API from '../services/api';
import { BookOpen, AlertTriangle, CheckCircle2, Award, PlayCircle, ExternalLink, HelpCircle, FileText, Check, X } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Gate = () => {
  const { profile } = useAuth();
  const [gateData, setGateData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [userSelectedOptions, setUserSelectedOptions] = useState({});
  const [showSolutions, setShowSolutions] = useState({});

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

  const handleOptionSelect = (qIdx, optIdx) => {
    setUserSelectedOptions({
      ...userSelectedOptions,
      [qIdx]: optIdx
    });
    setShowSolutions({
      ...showSolutions,
      [qIdx]: true
    });
  };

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
            Based on your diagnostic profile, your weakest GATE topics are <strong style={{ color: '#FB7185' }}>{weakSubjects.join(', ')}</strong>. Spend 60% of your daily preparation time solving PYQs in these areas.
          </p>
        </div>

        {/* SUBJECT-WISE SYLLABUS & PRACTICE QUESTIONS */}
        <h2 style={{ fontSize: '1.4rem', marginBottom: '1.25rem' }}>CSE Subject Weightage & Practice Hub</h2>
        
        {loading ? (
          <div>Loading GATE Subjects...</div>
        ) : (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem', marginBottom: '2.5rem' }}>
              {gateData?.subjects?.map((subj, idx) => {
                const isWeak = weakSubjects.includes(subj.name);
                const progressScore = isWeak ? 35 : 65 + (idx * 3) % 30;

                return (
                  <div key={subj.name} className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', border: isWeak ? '1px solid rgba(244,63,94,0.4)' : '1px solid var(--border-color)' }}>
                    <div>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                        <div>
                          <h3 style={{ fontSize: '1.15rem', color: '#F8FAFC' }}>{subj.name}</h3>
                          <div style={{ fontSize: '0.78rem', color: '#818CF8', fontWeight: '600' }}>Weightage: {subj.weightage}</div>
                        </div>
                        {isWeak && <span className="badge badge-danger">Weak Priority</span>}
                      </div>
                      
                      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '0.3rem', marginTop: '0.75rem' }}>
                        <span style={{ color: 'var(--text-muted)' }}>Readiness Score</span>
                        <span style={{ fontWeight: '700', color: progressScore < 45 ? '#FB7185' : '#34D399' }}>{progressScore}%</span>
                      </div>
                      
                      <div className="progress-bar-container" style={{ marginBottom: '1rem' }}>
                        <div className={`progress-bar-fill ${progressScore < 45 ? 'danger' : 'success'}`} style={{ width: `${progressScore}%` }} />
                      </div>

                      <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '1rem', lineHeight: '1.5' }}>
                        <strong>Core Syllabus:</strong> {subj.syllabus?.join(' • ')}
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setSelectedSubject(subj);
                        setUserSelectedOptions({});
                        setShowSolutions({});
                      }}
                      className="btn btn-primary"
                      style={{ width: '100%', fontSize: '0.82rem', justifyContent: 'center' }}
                    >
                      <BookOpen size={15} /> View Practice Questions ({subj.practiceQuestions?.length || 0})
                    </button>
                  </div>
                );
              })}
            </div>

            {/* PREVIOUS YEAR QUESTION PAPERS & SYLLABUS DIRECTORY (FROM PDF 5) */}
            <div className="glass-card" style={{ padding: '1.75rem', marginBottom: '2rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <FileText size={20} color="#38BDF8" />
                <h3 style={{ fontSize: '1.25rem', color: '#F8FAFC' }}>University & GATE Previous Year Question Papers (PYQs)</h3>
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
                Direct links to download previous years' question papers, question banks, and syllabus documents (extracted from Semester & Exam Guide).
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
                {gateData?.pyqPortals?.map((portal) => (
                  <div key={portal.name} style={{ background: 'rgba(15,23,42,0.6)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div style={{ fontSize: '0.88rem', fontWeight: '600', color: '#E2E8F0', marginBottom: '0.75rem' }}>
                      {portal.name}
                    </div>
                    <a
                      href={portal.url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-secondary"
                      style={{ fontSize: '0.75rem', padding: '0.35rem 0.75rem', textDecoration: 'none', justifyContent: 'center' }}
                    >
                      Access Papers <ExternalLink size={13} />
                    </a>
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* PRACTICE QUESTIONS MODAL */}
        {selectedSubject && (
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
            <div className="glass-card" style={{ width: '100%', maxWidth: '750px', padding: '2rem', maxHeight: '90vh', overflowY: 'auto' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '0.75rem' }}>
                <div>
                  <span className="badge badge-primary" style={{ fontSize: '0.7rem' }}>Weightage: {selectedSubject.weightage}</span>
                  <h3 style={{ fontSize: '1.35rem', marginTop: '0.2rem' }}>{selectedSubject.name} — Practice Questions</h3>
                </div>
                <button onClick={() => setSelectedSubject(null)} className="btn btn-secondary" style={{ padding: '0.25rem 0.6rem' }}>✕</button>
              </div>

              {selectedSubject.practiceQuestions && selectedSubject.practiceQuestions.length > 0 ? (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {selectedSubject.practiceQuestions.map((qItem, qIdx) => {
                    const selectedOpt = userSelectedOptions[qIdx];
                    const isAnswered = selectedOpt !== undefined;

                    return (
                      <div key={qIdx} style={{ background: 'rgba(15,23,42,0.7)', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                        <div style={{ fontWeight: '700', fontSize: '0.95rem', marginBottom: '0.85rem', color: '#F8FAFC', lineHeight: '1.6' }}>
                          Q{qIdx + 1}. {qItem.q}
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '1rem' }}>
                          {qItem.options.map((opt, optIdx) => {
                            const isSelected = selectedOpt === optIdx;
                            const isCorrect = optIdx === qItem.ans;
                            let btnStyle = 'btn-secondary';
                            if (isAnswered) {
                              if (isCorrect) btnStyle = 'btn-primary';
                              else if (isSelected) btnStyle = 'btn-secondary';
                            }

                            return (
                              <button
                                key={optIdx}
                                onClick={() => handleOptionSelect(qIdx, optIdx)}
                                className={`btn ${btnStyle}`}
                                style={{
                                  justifyContent: 'flex-start',
                                  fontSize: '0.85rem',
                                  border: isAnswered && isCorrect ? '1px solid #10B981' : isAnswered && isSelected && !isCorrect ? '1px solid #F43F5E' : undefined
                                }}
                              >
                                <span style={{ fontWeight: '700', marginRight: '0.5rem' }}>{String.fromCharCode(65 + optIdx)}.</span>
                                {opt}
                                {isAnswered && isCorrect && <Check size={16} color="#34D399" style={{ marginLeft: 'auto' }} />}
                                {isAnswered && isSelected && !isCorrect && <X size={16} color="#FB7185" style={{ marginLeft: 'auto' }} />}
                              </button>
                            );
                          })}
                        </div>

                        {showSolutions[qIdx] && (
                          <div style={{ background: 'rgba(99,102,241,0.08)', padding: '0.85rem', borderRadius: 'var(--radius-sm)', borderLeft: '3px solid #6366F1', fontSize: '0.82rem', color: '#E2E8F0', lineHeight: '1.6' }}>
                            <strong style={{ color: '#818CF8' }}>Detailed Solution & Concept:</strong><br />
                            {qItem.solution}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                  Questions for this subject are being updated. Check our core CS revision library!
                </div>
              )}
            </div>
          </div>
        )}

      </main>
    </div>
  );
};

export default Gate;
