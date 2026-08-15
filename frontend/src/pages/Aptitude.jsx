import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import API from '../services/api';
import { Calculator, CheckCircle2, BookOpen, PlayCircle, HelpCircle, ExternalLink, Award, ArrowRight } from 'lucide-react';

const Aptitude = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState('All');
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

  const practicePlatforms = [
    {
      name: 'GeeksforGeeks Aptitude for Placements',
      url: 'https://www.geeksforgeeks.org/aptitude-for-placements/',
      tag: 'Practice Guide',
      desc: 'Topic-wise aptitude theory, shortcut tricks, and company-specific aptitude questions.'
    },
    {
      name: 'Naukri Code360 Guided Aptitude Path',
      url: 'https://www.naukri.com/code360/guided-paths/aptitude-preparation',
      tag: 'Interactive Track',
      desc: 'Structured module-by-module aptitude learning and problem solving.'
    },
    {
      name: 'Naukri Code360 Top 150 Interview Puzzles',
      url: 'https://www.naukri.com/code360/guided-paths/top-150-interview-puzzles',
      tag: 'Logical Puzzles',
      desc: 'Curated 150 logical reasoning and interview brain teasers.'
    },
    {
      name: 'GitHub Placement Aptitude Prep (Sumit Sojha)',
      url: 'https://github.com/sumitsojha88/Placement-Preparation/tree/main/Aptitude',
      tag: 'Formula Sheets',
      desc: 'Curated formulas, handwritten notes, and solved placement papers.'
    },
    {
      name: 'Placement Aptitude YouTube Playlist',
      url: 'https://www.youtube.com/watch?v=hlyal4sR0m8&list=PL8p2I9GklV454LdGfDOw0KkNazKuA-6B2',
      tag: 'Video Playlist',
      desc: 'Comprehensive visual explanations for all major placement aptitude concepts.'
    },
    {
      name: 'GATE & Core Aptitude Video Lectures',
      url: 'https://www.youtube.com/playlist?list=PLvTTv60o7qj_ZT2pXjgXxue0AlgkpH0ZO',
      tag: 'GATE Video',
      desc: 'In-depth conceptual problem solving for GATE and competitive exams.'
    }
  ];

  const categories = ['All', 'Quantitative Aptitude', 'Logical Reasoning', 'Verbal Ability', 'General Aptitude'];

  const filteredTopics = data?.topics?.filter((t) => {
    if (activeCategory === 'All') return true;
    return t.subcategory?.toLowerCase().includes(activeCategory.toLowerCase()) ||
           t.tags?.some(tag => tag.toLowerCase().includes(activeCategory.toLowerCase()));
  });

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

        {/* HERO BANNER & WHY APTITUDE MATTERS (FROM PDF 1) */}
        <div className="glass-card" style={{ padding: '2rem', marginBottom: '2rem', borderLeft: '4px solid #6366F1' }}>
          <div className="badge badge-primary" style={{ marginBottom: '0.5rem' }}>All About Aptitude Guide</div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Why Aptitude Preparation is Crucial</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '1.25rem' }}>
            Most IT companies conduct online aptitude tests as the <strong>100% objective screening round</strong>. Consistent daily practice of 30–60 minutes builds speed and accuracy.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
            <div style={{ background: 'rgba(15,23,42,0.7)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
              <span className="badge badge-secondary" style={{ fontSize: '0.7rem' }}>Top-Tier (Google, Meta)</span>
              <div style={{ fontSize: '0.85rem', color: '#CBD5E1', marginTop: '0.4rem' }}>
                Heavy focus on advanced DS&A; may occasionally include fast logic puzzles.
              </div>
            </div>

            <div style={{ background: 'rgba(15,23,42,0.7)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
              <span className="badge badge-success" style={{ fontSize: '0.7rem' }}>7–12 LPA Product Companies</span>
              <div style={{ fontSize: '0.85rem', color: '#CBD5E1', marginTop: '0.4rem' }}>
                Frequently conduct aptitude tests with tight time limits (Adobe, Goldman Sachs).
              </div>
            </div>

            <div style={{ background: 'rgba(15,23,42,0.7)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
              <span className="badge badge-warning" style={{ fontSize: '0.7rem' }}>Mass Recruiters (TCS, Infosys)</span>
              <div style={{ fontSize: '0.85rem', color: '#CBD5E1', marginTop: '0.4rem' }}>
                Aptitude test is mandatory 1st screening round before any interview is offered.
              </div>
            </div>
          </div>
        </div>

        {/* CLICKABLE PRACTICE PLATFORMS FROM PDF */}
        <div style={{ marginBottom: '2.5rem' }}>
          <h2 style={{ fontSize: '1.35rem', marginBottom: '1rem' }}>Recommended Practice Platforms & Video Playlists</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem' }}>
            {practicePlatforms.map((plat) => (
              <div key={plat.name} className="glass-card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.4rem' }}>
                    <span className="badge badge-primary" style={{ fontSize: '0.68rem' }}>{plat.tag}</span>
                  </div>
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
                  style={{ width: '100%', fontSize: '0.8rem', textDecoration: 'none', justifyContent: 'center' }}
                >
                  Open Platform <ExternalLink size={14} />
                </a>
              </div>
            ))}
          </div>
        </div>

        {/* CATEGORY SELECTOR TABS */}
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`btn ${activeCategory === cat ? 'btn-primary' : 'btn-secondary'}`}
              style={{ fontSize: '0.85rem' }}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div style={{ padding: '2rem', textAlign: 'center' }}>Loading Aptitude Modules...</div>
        ) : (
          <div>
            {/* EXTRACTED APTITUDE TOPICS & FORMULAS */}
            <div style={{ marginBottom: '2.5rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.25rem' }}>
                {filteredTopics?.map((topic) => (
                  <div key={topic._id} className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                    <div>
                      <div className="badge badge-primary" style={{ marginBottom: '0.5rem' }}>{topic.subcategory}</div>
                      <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>{topic.title}</h3>
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                        {topic.description}
                      </p>
                      <div style={{ background: 'rgba(15,23,42,0.6)', padding: '0.85rem', borderRadius: 'var(--radius-sm)', fontSize: '0.82rem', whiteSpace: 'pre-line', color: '#E2E8F0', maxHeight: '220px', overflowY: 'auto' }}>
                        {topic.content}
                      </div>
                    </div>
                    {topic.url && (
                      <div style={{ marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-color)' }}>
                        <a
                          href={topic.url}
                          target="_blank"
                          rel="noreferrer"
                          className="btn btn-secondary"
                          style={{ width: '100%', fontSize: '0.78rem', textDecoration: 'none', justifyContent: 'center' }}
                        >
                          Practice on Official Guide <ExternalLink size={14} />
                        </a>
                      </div>
                    )}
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
