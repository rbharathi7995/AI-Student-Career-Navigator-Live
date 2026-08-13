import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import API from '../services/api';
import { Calculator, CheckCircle2, BookOpen, PlayCircle, HelpCircle } from 'lucide-react';

const Aptitude = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedQuiz, setSelectedQuiz] = useState(null);
  const [userAnswers, setUserAnswers] = useState({});
  const [quizScore, setQuizScore] = useState(null);

  useEffect(() => {
    const fetchAptitudeData = async () => {
      try {
        const res = await API.get('/placements/aptitude');
        setData(res.data);
      } catch (err) {
        console.error('Error loading aptitude resources:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAptitudeData();
  }, []);

  const handleSelectOption = (qIdx, optIdx) => {
    setUserAnswers({ ...userAnswers, [qIdx]: optIdx });
  };

  const handleEvaluateQuiz = () => {
    if (!selectedQuiz) return;
    let score = 0;
    selectedQuiz.questions.forEach((q, idx) => {
      if (userAnswers[idx] === q.correctOptionIndex) {
        score += 1;
      }
    });
    setQuizScore(score);
  };

  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Navbar pageTitle="Aptitude Preparation & Practice Hub" />

        {loading ? (
          <div style={{ padding: '2rem', textAlign: 'center' }}>Loading Aptitude Modules...</div>
        ) : (
          <div>
            {/* EXTRACTED APTITUDE TOPICS & FORMULAS */}
            <div style={{ marginBottom: '2rem' }}>
              <h2 style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>Extracted Aptitude Formula Guides</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.25rem' }}>
                {data?.topics?.map((topic) => (
                  <div key={topic._id} className="glass-card" style={{ padding: '1.5rem' }}>
                    <div className="badge badge-primary" style={{ marginBottom: '0.5rem' }}>{topic.subcategory}</div>
                    <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>{topic.title}</h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                      {topic.description}
                    </p>
                    <div style={{ background: 'rgba(15,23,42,0.6)', padding: '0.85rem', borderRadius: 'var(--radius-sm)', fontSize: '0.82rem', whiteSpace: 'pre-line', color: '#E2E8F0' }}>
                      {topic.content}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* PRACTICE QUIZZES SECTION */}
            <div style={{ marginTop: '2.5rem' }}>
              <h2 style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>Diagnostic Practice Quizzes</h2>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem' }}>
                {data?.quizzes?.map((quiz) => (
                  <div key={quiz._id} className="glass-card" style={{ padding: '1.5rem' }}>
                    <div className="badge badge-warning" style={{ marginBottom: '0.5rem' }}>{quiz.difficulty}</div>
                    <h3 style={{ fontSize: '1.15rem', marginBottom: '0.4rem' }}>{quiz.title}</h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                      {quiz.questions?.length} Questions • Immediate Score & Explanations
                    </p>
                    <button
                      onClick={() => {
                        setSelectedQuiz(quiz);
                        setUserAnswers({});
                        setQuizScore(null);
                      }}
                      className="btn btn-gradient"
                      style={{ width: '100%', fontSize: '0.85rem' }}
                    >
                      <PlayCircle size={16} /> Take Quiz
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* QUIZ MODAL */}
            {selectedQuiz && (
              <div style={{
                position: 'fixed',
                top: 0, left: 0, right: 0, bottom: 0,
                background: 'rgba(0,0,0,0.8)',
                backdropFilter: 'blur(8px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '1.5rem',
                zIndex: 200
              }}>
                <div className="glass-card" style={{ width: '100%', maxWidth: '650px', padding: '2rem', maxHeight: '90vh', overflowY: 'auto' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
                    <h3 style={{ fontSize: '1.25rem' }}>{selectedQuiz.title}</h3>
                    <button onClick={() => setSelectedQuiz(null)} className="btn btn-secondary" style={{ padding: '0.2rem 0.6rem' }}>✕</button>
                  </div>

                  {selectedQuiz.questions.map((q, qIdx) => (
                    <div key={qIdx} style={{ marginBottom: '1.5rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                      <div style={{ fontWeight: '700', fontSize: '0.95rem', marginBottom: '0.75rem' }}>
                        Q{qIdx + 1}. {q.questionText}
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                        {q.options.map((opt, optIdx) => {
                          const isSelected = userAnswers[qIdx] === optIdx;
                          return (
                            <button
                              key={optIdx}
                              onClick={() => handleSelectOption(qIdx, optIdx)}
                              className={`btn ${isSelected ? 'btn-primary' : 'btn-secondary'}`}
                              style={{ justifyContent: 'flex-start', fontSize: '0.88rem' }}
                            >
                              {opt}
                            </button>
                          );
                        })}
                      </div>
                      {quizScore !== null && (
                        <div style={{ marginTop: '0.75rem', fontSize: '0.82rem', color: userAnswers[qIdx] === q.correctOptionIndex ? '#34D399' : '#FB7185' }}>
                          Explanation: {q.explanation}
                        </div>
                      )}
                    </div>
                  ))}

                  {quizScore === null ? (
                    <button onClick={handleEvaluateQuiz} className="btn btn-gradient" style={{ width: '100%' }}>
                      Submit & Check Score
                    </button>
                  ) : (
                    <div style={{ textAlign: 'center', paddingTop: '1rem' }}>
                      <div className="badge badge-success" style={{ fontSize: '1.1rem', padding: '0.5rem 1.5rem' }}>
                        Your Score: {quizScore} / {selectedQuiz.questions.length}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

          </div>
        )}
      </main>
    </div>
  );
};

export default Aptitude;
