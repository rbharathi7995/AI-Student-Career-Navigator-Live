import React from 'react';
import { useAuth } from '../context/AuthContext';
import { User, Sparkles, Clock, Target, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Navbar = ({ pageTitle }) => {
  const { user, profile } = useAuth();
  const navigate = useNavigate();

  return (
    <header style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '2rem',
      paddingBottom: '1rem',
      borderBottom: '1px solid var(--border-color)',
      flexWrap: 'wrap',
      gap: '1rem'
    }}>
      <div>
        <h1 style={{ fontSize: '1.65rem', fontWeight: '800' }}>{pageTitle}</h1>
        {profile && (
          <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '1rem', marginTop: '0.2rem' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <Target size={14} color="#818CF8" /> Target: <strong style={{ color: '#F8FAFC' }}>{profile.targetRole || profile.careerGoal}</strong>
            </span>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}>
              <Clock size={14} color="#38BDF8" /> Study: <strong style={{ color: '#F8FAFC' }}>{profile.dailyStudyTimeHours || 4} hrs/day</strong>
            </span>
          </div>
        )}
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button
          onClick={() => navigate('/ai-assistant')}
          className="btn btn-gradient"
          style={{ fontSize: '0.85rem', padding: '0.55rem 1.1rem' }}
        >
          <Sparkles size={16} />
          Ask AI Navigator
        </button>

        <div
          onClick={() => navigate('/profile')}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            padding: '0.4rem 0.8rem',
            borderRadius: '999px',
            background: 'rgba(255, 255, 255, 0.05)',
            border: '1px solid var(--border-color)',
            cursor: 'pointer',
            transition: 'all 0.2s ease'
          }}
        >
          <div style={{
            width: '34px',
            height: '34px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #6366F1 0%, #8B5CF6 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontWeight: '700',
            fontSize: '0.9rem'
          }}>
            {user?.name ? user.name.charAt(0).toUpperCase() : 'S'}
          </div>
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-primary)' }}>
              {user?.name || 'Student'}
            </div>
            <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>
              {profile?.college || 'College Student'}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
