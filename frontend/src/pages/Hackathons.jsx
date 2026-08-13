import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import API from '../services/api';
import { Trophy, Rocket, Clock, Users, Code, CheckCircle2, ArrowRight } from 'lucide-react';

const Hackathons = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchHackathons = async () => {
      try {
        const res = await API.get('/hackathons');
        setData(res.data);
      } catch (err) {
        console.error('Error fetching hackathon guide:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchHackathons();
  }, []);

  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Navbar pageTitle="Hackathon Guidance & Rapid Playbook" />

        {/* 6-HOUR RAPID HACKATHON PLAYBOOK */}
        <div className="glass-card" style={{ padding: '2rem', marginBottom: '2rem', borderLeft: '4px solid #06B6D4' }}>
          <div className="badge badge-gradient" style={{ marginBottom: '0.5rem' }}>Rapid Hackathon Blueprint</div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>6-Hour Hackathon Execution Playbook</h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '1.25rem' }}>
            Short hackathons require strict feature scoping. Follow this timeline to ensure a fully functioning MVP and demo presentation.
          </p>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem' }}>
            {data?.rapid6HourPlaybook?.map((step) => (
              <div key={step.hour} style={{ background: 'rgba(15,23,42,0.7)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                <span className="badge badge-primary" style={{ fontSize: '0.7rem' }}>{step.hour}</span>
                <div style={{ fontSize: '0.88rem', fontWeight: '700', marginTop: '0.4rem', color: '#F8FAFC' }}>
                  {step.task}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* PROJECT IDEAS FROM 4CR JOB GUIDE */}
        <h2 style={{ fontSize: '1.4rem', marginBottom: '1.25rem' }}>Winning Hackathon Project Blueprints</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem', marginBottom: '2.5rem' }}>
          {data?.projectIdeas?.map((proj) => (
            <div key={proj.name} className="glass-card" style={{ padding: '1.5rem' }}>
              <span className="badge badge-success" style={{ marginBottom: '0.5rem' }}>{proj.stack}</span>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.4rem' }}>{proj.name}</h3>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                {proj.desc}
              </p>
              <button className="btn btn-secondary" style={{ width: '100%', fontSize: '0.82rem' }}>
                Use Blueprint <ArrowRight size={14} />
              </button>
            </div>
          ))}
        </div>

        {/* 15-STEP HACKATHON WORKFLOW */}
        <div className="glass-card" style={{ padding: '2rem' }}>
          <h2 style={{ fontSize: '1.4rem', marginBottom: '1rem' }}>15-Step Complete Hackathon Workflow</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
            {[
              '1. Understand hackathon goals', '2. Understand problem statement', '3. Identify target users',
              '4. Pinpoint actual problem', '5. Brainstorm 5 solutions', '6. Select feasible solution',
              '7. Select team roles', '8. Select tech stack', '9. Design system architecture',
              '10. Build working MVP', '11. Test core flows', '12. Deploy live URL',
              '13. Prepare 5-slide PPT', '14. Record final video demo', '15. Deliver live pitch'
            ].map((stepText, idx) => (
              <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', padding: '0.75rem', borderRadius: 'var(--radius-md)', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--border-color)', fontSize: '0.85rem' }}>
                <CheckCircle2 size={16} color="#34D399" />
                <span>{stepText}</span>
              </div>
            ))}
          </div>
        </div>

      </main>
    </div>
  );
};

export default Hackathons;
