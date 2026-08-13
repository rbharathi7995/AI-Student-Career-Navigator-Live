import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import API from '../services/api';
import { MapPin, CheckCircle2, Circle, ArrowDown, Sparkles } from 'lucide-react';

const Roadmap = () => {
  const [roadmapData, setRoadmapData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRoadmap = async () => {
      try {
        const res = await API.get('/roadmap');
        setRoadmapData(res.data);
      } catch (err) {
        console.error('Error loading roadmap:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchRoadmap();
  }, []);

  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Navbar pageTitle="Personalized Dynamic Career Roadmap" />

        <div className="glass-card" style={{ padding: '2rem', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <Sparkles size={20} color="#818CF8" />
            <h2 style={{ fontSize: '1.4rem' }}>Target: {roadmapData?.targetRole || 'Full Stack Developer'} Path</h2>
          </div>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            This dynamic roadmap updates automatically as you complete resources, solve DSA problems, and update your skill matrix.
          </p>
        </div>

        {/* ROADMAP TIMELINE */}
        {loading ? (
          <div>Loading Dynamic Roadmap...</div>
        ) : (
          <div style={{ maxWidth: '750px', margin: '0 auto' }}>
            {roadmapData?.roadmap?.map((node, idx) => {
              const isCompleted = node.progress >= 80;
              const isInProgress = node.progress > 0 && node.progress < 80;

              return (
                <div key={node.step} style={{ position: 'relative', marginBottom: '1.5rem' }}>
                  
                  {/* Step Card */}
                  <div className="glass-card" style={{
                    padding: '1.25rem 1.5rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    borderLeft: isCompleted ? '4px solid #10B981' : isInProgress ? '4px solid #6366F1' : '4px solid var(--border-color)'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <div style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        background: isCompleted ? 'rgba(16, 185, 129, 0.2)' : isInProgress ? 'rgba(99, 102, 241, 0.2)' : 'rgba(255,255,255,0.05)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: '800'
                      }}>
                        {isCompleted ? <CheckCircle2 size={20} color="#34D399" /> : node.step}
                      </div>

                      <div>
                        <div style={{ fontSize: '1.05rem', fontWeight: '700', color: '#F8FAFC' }}>{node.title}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Status: {node.status}</div>
                      </div>
                    </div>

                    <div style={{ width: '120px' }}>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', textAlign: 'right', marginBottom: '0.2rem' }}>{node.progress}%</div>
                      <div className="progress-bar-container">
                        <div className={`progress-bar-fill ${isCompleted ? 'success' : 'primary'}`} style={{ width: `${node.progress}%` }} />
                      </div>
                    </div>
                  </div>

                  {/* Connecting Arrow */}
                  {idx < roadmapData.roadmap.length - 1 && (
                    <div style={{ textAlign: 'center', margin: '0.4rem 0' }}>
                      <ArrowDown size={18} color="rgba(255,255,255,0.3)" />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}

      </main>
    </div>
  );
};

export default Roadmap;
