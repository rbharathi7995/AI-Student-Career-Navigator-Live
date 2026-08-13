import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import API from '../services/api';
import { GraduationCap, Calculator, Code, MessageSquare, FileText, CheckCircle, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Placements = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Navbar pageTitle="Placement Preparation Hub" />

        {/* Tab Navigation */}
        <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          {[
            { id: 'overview', label: 'Placement Overview', icon: GraduationCap },
            { id: 'aptitude', label: 'Aptitude Prep', icon: Calculator, link: '/aptitude' },
            { id: 'interviews', label: 'Tech & HR Interviews', icon: MessageSquare, link: '/interviews' },
            { id: 'cs', label: 'Core CS Subjects', icon: Code },
            { id: 'resume', label: 'Resume & Referrals', icon: FileText }
          ].map((tab) => {
            const Icon = tab.icon;
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => {
                  if (tab.link) navigate(tab.link);
                  else setActiveTab(tab.id);
                }}
                className={`btn ${isSelected ? 'btn-primary' : 'btn-secondary'}`}
                style={{ fontSize: '0.88rem' }}
              >
                <Icon size={16} /> {tab.label}
              </button>
            );
          })}
        </div>

        {/* OVERVIEW TAB CONTENT */}
        {activeTab === 'overview' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
            <div className="glass-card" style={{ padding: '1.5rem' }}>
              <div className="badge badge-primary" style={{ marginBottom: '0.5rem' }}>Step 1</div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Quantitative & Verbal Aptitude</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                100% of IT screening rounds begin with online objective aptitude tests. Master percentages, profit & loss, and logical puzzles.
              </p>
              <button onClick={() => navigate('/aptitude')} className="btn btn-gradient" style={{ width: '100%', fontSize: '0.85rem' }}>
                Start Aptitude Practice <ArrowRight size={16} />
              </button>
            </div>

            <div className="glass-card" style={{ padding: '1.5rem' }}>
              <div className="badge badge-success" style={{ marginBottom: '0.5rem' }}>Step 2</div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Technical & HR STAR Prep</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                Prepare technical problem solving along with behavioral answers using our STAR Method Personal Story Bank toolkit.
              </p>
              <button onClick={() => navigate('/interviews')} className="btn btn-gradient" style={{ width: '100%', fontSize: '0.85rem' }}>
                Open Interview Coach <ArrowRight size={16} />
              </button>
            </div>

            <div className="glass-card" style={{ padding: '1.5rem' }}>
              <div className="badge badge-warning" style={{ marginBottom: '0.5rem' }}>Step 3</div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Off-Campus Referrals & ATS Resume</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                Learn how to customize your resume per JD, write referral emails, and use the 1-hour LinkedIn job filter hack.
              </p>
              <button onClick={() => navigate('/resources')} className="btn btn-secondary" style={{ width: '100%', fontSize: '0.85rem' }}>
                View Off-Campus Guides <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* CORE CS TAB */}
        {activeTab === 'cs' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {['DBMS', 'Operating Systems', 'Computer Networks', 'Object Oriented Programming'].map((subject) => (
              <div key={subject} className="glass-card" style={{ padding: '1.5rem' }}>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>{subject}</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                  Core computer science concepts essential for technical interviews and written tests.
                </p>
                <div style={{ fontSize: '0.8rem', color: '#818CF8', fontWeight: '600', marginBottom: '1rem' }}>
                  Coverage: Normalization, SQL, CPU Scheduling, OSI Layers, Polymorphism.
                </div>
                <button onClick={() => navigate('/resources')} className="btn btn-secondary" style={{ width: '100%', fontSize: '0.8rem' }}>
                  View Revision Notes
                </button>
              </div>
            ))}
          </div>
        )}

      </main>
    </div>
  );
};

export default Placements;
