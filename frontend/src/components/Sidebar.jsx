import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  LayoutDashboard,
  GraduationCap,
  Trophy,
  BookOpen,
  Briefcase,
  FolderOpen,
  Calculator,
  MessageSquareCode,
  MapPin,
  BarChart3,
  Bot,
  TrendingUp,
  Bookmark,
  User,
  ShieldCheck,
  LogOut
} from 'lucide-react';

const Sidebar = () => {
  const { user, logout } = useAuth();

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/placements', label: 'Placements', icon: GraduationCap },
    { path: '/hackathons', label: 'Hackathons', icon: Trophy },
    { path: '/gate', label: 'GATE Prep', icon: BookOpen },
    { path: '/internships', label: 'Internships', icon: Briefcase },
    { path: '/skill-analysis', label: 'Skill Gap Analysis', icon: BarChart3 },
    { path: '/roadmap', label: 'Career Roadmap', icon: MapPin },
    { path: '/ai-assistant', label: 'AI Assistant', icon: Bot, badge: 'AI' },
    { path: '/aptitude', label: 'Aptitude Hub', icon: Calculator },
    { path: '/interviews', label: 'Interview Prep', icon: MessageSquareCode },
    { path: '/resources', label: 'Learning Library', icon: FolderOpen },
    { path: '/progress', label: 'My Progress', icon: TrendingUp },
    { path: '/bookmarks', label: 'Saved Items', icon: Bookmark },
    { path: '/profile', label: 'Student Profile', icon: User }
  ];

  if (user && user.role === 'admin') {
    navItems.push({ path: '/admin', label: 'Admin Portal', icon: ShieldCheck });
  }

  return (
    <aside className="sidebar">
      <div style={{ padding: '1.5rem 1.25rem', borderBottom: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{
          width: '38px',
          height: '38px',
          borderRadius: '10px',
          background: 'linear-gradient(135deg, #6366F1 0%, #38BDF8 100%)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 12px rgba(99, 102, 241, 0.4)'
        }}>
          <Bot size={22} color="#FFF" />
        </div>
        <div className="logo-text">
          <div style={{ fontWeight: '800', fontSize: '1.05rem', letterSpacing: '-0.02em', background: 'linear-gradient(90deg, #FFF 0%, #94A3B8 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            CareerNav <span style={{ fontSize: '0.7rem', background: '#6366F1', color: '#fff', padding: '2px 6px', borderRadius: '4px', textTransform: 'uppercase', WebkitTextFillColor: 'initial' }}>AI</span>
          </div>
          <div style={{ fontSize: '0.72rem', color: 'var(--text-muted)' }}>Student Success Engine</div>
        </div>
      </div>

      <nav style={{ flex: 1, padding: '1rem 0.75rem', overflowY: 'auto' }}>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => `btn ${isActive ? 'btn-primary' : 'btn-secondary'}`}
              style={({ isActive }) => ({
                width: '100%',
                justifyContent: 'flex-start',
                marginBottom: '0.4rem',
                padding: '0.65rem 1rem',
                fontSize: '0.9rem',
                border: isActive ? 'none' : '1px solid transparent',
                background: isActive ? 'linear-gradient(135deg, rgba(99, 102, 241, 0.25) 0%, rgba(6, 182, 212, 0.2) 100%)' : 'transparent',
                color: isActive ? '#FFF' : 'var(--text-secondary)',
                borderLeft: isActive ? '3px solid var(--primary)' : '3px solid transparent'
              })}
            >
              <Icon size={18} />
              <span className="link-text" style={{ flex: 1 }}>{item.label}</span>
              {item.badge && (
                <span className="badge badge-primary" style={{ fontSize: '0.65rem', padding: '2px 6px' }}>
                  {item.badge}
                </span>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div style={{ padding: '1rem', borderTop: '1px solid var(--border-color)' }}>
        <button
          onClick={logout}
          className="btn btn-secondary"
          style={{ width: '100%', justifyContent: 'flex-start', color: '#FB7185', borderColor: 'rgba(244, 63, 94, 0.2)' }}
        >
          <LogOut size={18} />
          <span className="link-text">Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
