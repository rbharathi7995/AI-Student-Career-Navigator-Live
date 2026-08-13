import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import API from '../services/api';
import { Briefcase, CheckCircle2, XCircle, Bookmark, ExternalLink, Sparkles } from 'lucide-react';

const Internships = () => {
  const [internships, setInternships] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchInternships = async () => {
      try {
        const res = await API.get('/internships');
        setInternships(res.data);
      } catch (err) {
        console.error('Error fetching internships:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchInternships();
  }, []);

  const toggleSave = async (id) => {
    try {
      const res = await API.post(`/internships/${id}/toggle-save`);
      setInternships(internships.map((i) => i._id === id ? { ...i, isSaved: res.data.isSaved } : i));
    } catch (err) {
      console.error('Error saving internship:', err);
    }
  };

  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Navbar pageTitle="Internship Recommendation & Skill Matcher" />

        {loading ? (
          <div>Calculating Skill Matches...</div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
            {internships.map((item) => (
              <div key={item._id} className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.75rem' }}>
                    <div>
                      <span className="badge badge-primary" style={{ fontSize: '0.7rem' }}>{item.company}</span>
                      <h3 style={{ fontSize: '1.25rem', marginTop: '0.2rem' }}>{item.role}</h3>
                    </div>
                    <div className="badge badge-success" style={{ fontSize: '0.9rem', padding: '0.4rem 0.8rem' }}>
                      <Sparkles size={14} /> {item.matchPercentage}% Match
                    </div>
                  </div>

                  <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                    📍 {item.location} • 💰 {item.stipend} • 📅 Deadline: {item.deadline}
                  </div>

                  {/* MATCHING SKILLS */}
                  <div style={{ marginBottom: '0.75rem' }}>
                    <div style={{ fontSize: '0.78rem', fontWeight: '700', color: '#34D399', marginBottom: '0.3rem' }}>MATCHING SKILLS:</div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                      {item.matchingSkills?.map((s) => (
                        <span key={s} className="badge badge-success" style={{ fontSize: '0.7rem' }}>
                          <CheckCircle2 size={12} /> {s}
                        </span>
                      ))}
                      {item.matchingSkills?.length === 0 && <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>None yet</span>}
                    </div>
                  </div>

                  {/* MISSING SKILLS */}
                  {item.missingSkills?.length > 0 && (
                    <div style={{ marginBottom: '1rem' }}>
                      <div style={{ fontSize: '0.78rem', fontWeight: '700', color: '#FB7185', marginBottom: '0.3rem' }}>RECOMMENDED PREPARATION (MISSING SKILLS):</div>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
                        {item.missingSkills.map((s) => (
                          <span key={s} className="badge badge-danger" style={{ fontSize: '0.7rem' }}>
                            <XCircle size={12} /> {s}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
                  <button
                    onClick={() => toggleSave(item._id)}
                    className={`btn ${item.isSaved ? 'btn-primary' : 'btn-secondary'}`}
                    style={{ fontSize: '0.8rem', padding: '0.5rem 0.8rem' }}
                  >
                    <Bookmark size={16} /> {item.isSaved ? 'Saved' : 'Save'}
                  </button>
                  <a
                    href={item.applicationLink}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-gradient"
                    style={{ flex: 1, fontSize: '0.8rem', textDecoration: 'none' }}
                  >
                    Apply Now <ExternalLink size={16} />
                  </a>
                </div>

              </div>
            ))}
          </div>
        )}

      </main>
    </div>
  );
};

export default Internships;
