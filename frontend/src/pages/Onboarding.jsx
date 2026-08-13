import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  GraduationCap,
  Target,
  Code2,
  BrainCircuit,
  Clock,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Building,
  BookOpen
} from 'lucide-react';

const Onboarding = () => {
  const { user, submitOnboarding } = useAuth();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Form State
  const [formData, setFormData] = useState({
    college: 'National Institute of Technology (NIT)',
    department: 'Computer Science & Engineering',
    year: '3rd Year',
    dailyStudyTimeHours: 4,
    goals: ['Placements', 'Hackathons', 'GATE'],
    programmingLanguages: ['JavaScript', 'C++', 'Python'],
    technicalSkills: ['React', 'Node.js', 'MongoDB', 'DSA', 'SQL'],
    areasOfInterest: ['Web Development', 'Full-Stack Apps', 'Algorithms'],
    targetRole: 'Full Stack Developer',
    targetCompanies: ['Google', 'Adobe', 'TCS', 'Goldman Sachs', 'IMC Trading'],
    currentPrepLevel: 'Intermediate',
    strongSubjects: ['JavaScript', 'HTML/CSS', 'DSA Basics'],
    weakSubjects: ['DBMS', 'Operating Systems', 'Computer Networks']
  });

  const availableGoals = [
    { id: 'Placements', label: 'Placement Preparation', desc: 'Aptitude, DSA, Tech & HR Interviews' },
    { id: 'Internships', label: 'Internship Opportunities', desc: 'Summer tech internships & referrals' },
    { id: 'Hackathons', label: 'Hackathon Guidance', desc: 'Idea validation, MVP building, pitching' },
    { id: 'GATE', label: 'GATE Preparation', desc: 'CSE subject-wise revision & practice' },
    { id: 'Skill development', label: 'Skill Development', desc: 'Full-stack & AI/ML tech stack mastery' },
    { id: 'Quant/HFT', label: 'Quant & HFT Roles', desc: 'High-frequency trading math & C++' },
    { id: 'Higher studies', label: 'Higher Studies', desc: 'MS / M.Tech preparation roadmap' }
  ];

  const availableLanguages = ['C++', 'Java', 'Python', 'JavaScript', 'TypeScript', 'C', 'Go', 'Rust'];
  const availableTechSkills = ['React', 'Node.js', 'Express.js', 'MongoDB', 'SQL/PostgreSQL', 'DSA', 'REST APIs', 'System Design', 'Git/GitHub', 'Docker', 'PyTorch/TensorFlow'];
  const availableCSCore = ['DBMS', 'Operating Systems', 'Computer Networks', 'OOP', 'Theory of Computation', 'Compiler Design', 'Digital Logic', 'Engineering Mathematics'];
  const availableRoles = ['Full Stack Developer', 'Frontend Developer', 'Backend Developer', 'AI/ML Engineer', 'Data Analyst', 'Software Developer', 'Quant Engineer'];

  const toggleItem = (field, item) => {
    setFormData((prev) => {
      const currentList = prev[field] || [];
      const updated = currentList.includes(item)
        ? currentList.filter((i) => i !== item)
        : [...currentList, item];
      return { ...prev, [field]: updated };
    });
  };

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      await submitOnboarding(formData);
      navigate('/dashboard');
    } catch (err) {
      console.error('Onboarding submit error:', err);
      alert('Failed to save onboarding data: ' + (err.response?.data?.message || err.message));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', padding: '2rem 1rem', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      <div className="glass-card" style={{ width: '100%', maxWidth: '800px', padding: '2.5rem' }}>
        
        {/* Step Indicator */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
          <div>
            <span className="badge badge-primary">Step {step} of 4</span>
            <h2 style={{ fontSize: '1.6rem', marginTop: '0.4rem' }}>
              {step === 1 && 'Academic & Time Commitment'}
              {step === 2 && 'Your Career Goals & Focus Areas'}
              {step === 3 && 'Current Skills & Technology Stack'}
              {step === 4 && 'Career Targets & Weak Subjects'}
            </h2>
          </div>
          <div style={{ display: 'flex', gap: '0.4rem' }}>
            {[1, 2, 3, 4].map((i) => (
              <div key={i} style={{
                width: '32px',
                height: '8px',
                borderRadius: '4px',
                background: i <= step ? 'linear-gradient(90deg, #6366F1, #38BDF8)' : 'rgba(255,255,255,0.1)'
              }} />
            ))}
          </div>
        </div>

        {/* STEP 1 */}
        {step === 1 && (
          <div>
            <div className="form-group">
              <label className="form-label">College / University Name</label>
              <input
                type="text"
                className="form-input"
                value={formData.college}
                onChange={(e) => setFormData({ ...formData, college: e.target.value })}
                placeholder="e.g. NIT Jalandhar / IIT Bombay"
              />
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Department / Branch</label>
                <input
                  type="text"
                  className="form-input"
                  value={formData.department}
                  onChange={(e) => setFormData({ ...formData, department: e.target.value })}
                  placeholder="e.g. Computer Science"
                />
              </div>
              <div className="form-group">
                <label className="form-label">Current Academic Year</label>
                <select
                  className="form-select"
                  value={formData.year}
                  onChange={(e) => setFormData({ ...formData, year: e.target.value })}
                >
                  <option>1st Year</option>
                  <option>2nd Year</option>
                  <option>3rd Year</option>
                  <option>4th Year / Final Year</option>
                  <option>Postgraduate / M.Tech</option>
                </select>
              </div>
            </div>

            <div className="form-group" style={{ marginTop: '1rem' }}>
              <label className="form-label">Daily Available Study Time for Career Prep</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={formData.dailyStudyTimeHours}
                  onChange={(e) => setFormData({ ...formData, dailyStudyTimeHours: Number(e.target.value) })}
                  style={{ flex: 1, accentColor: '#6366F1' }}
                />
                <span className="badge badge-primary" style={{ fontSize: '1rem', padding: '0.4rem 1rem' }}>
                  <Clock size={16} /> {formData.dailyStudyTimeHours} Hours / Day
                </span>
              </div>
            </div>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
              Select all primary objectives you want to target (Multiple selection enabled):
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
              {availableGoals.map((g) => {
                const isSelected = formData.goals.includes(g.id);
                return (
                  <div
                    key={g.id}
                    onClick={() => toggleItem('goals', g.id)}
                    style={{
                      padding: '1rem',
                      borderRadius: 'var(--radius-md)',
                      background: isSelected ? 'rgba(99, 102, 241, 0.15)' : 'rgba(255,255,255,0.03)',
                      border: isSelected ? '1.5px solid #6366F1' : '1px solid var(--border-color)',
                      cursor: 'pointer',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontWeight: '700' }}>
                      <span>{g.label}</span>
                      {isSelected && <CheckCircle2 size={18} color="#6366F1" />}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-muted)', marginTop: '0.3rem' }}>
                      {g.desc}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <div>
            <div className="form-group">
              <label className="form-label">Programming Languages You Know</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {availableLanguages.map((lang) => {
                  const sel = formData.programmingLanguages.includes(lang);
                  return (
                    <button
                      key={lang}
                      type="button"
                      onClick={() => toggleItem('programmingLanguages', lang)}
                      className={`btn ${sel ? 'btn-primary' : 'btn-secondary'}`}
                      style={{ fontSize: '0.85rem', padding: '0.4rem 0.9rem' }}
                    >
                      {lang}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="form-group" style={{ marginTop: '1.5rem' }}>
              <label className="form-label">Technical & Web/App Skills</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {availableTechSkills.map((tech) => {
                  const sel = formData.technicalSkills.includes(tech);
                  return (
                    <button
                      key={tech}
                      type="button"
                      onClick={() => toggleItem('technicalSkills', tech)}
                      className={`btn ${sel ? 'btn-gradient' : 'btn-secondary'}`}
                      style={{ fontSize: '0.85rem', padding: '0.4rem 0.9rem', opacity: sel ? 1 : 0.7 }}
                    >
                      {tech}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* STEP 4 */}
        {step === 4 && (
          <div>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Target Job Role</label>
                <select
                  className="form-select"
                  value={formData.targetRole}
                  onChange={(e) => setFormData({ ...formData, targetRole: e.target.value, careerGoal: e.target.value })}
                >
                  {availableRoles.map((r) => <option key={r}>{r}</option>)}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Current Preparation Level</label>
                <select
                  className="form-select"
                  value={formData.currentPrepLevel}
                  onChange={(e) => setFormData({ ...formData, currentPrepLevel: e.target.value })}
                >
                  <option>Beginner</option>
                  <option>Intermediate</option>
                  <option>Advanced</option>
                </select>
              </div>
            </div>

            <div className="form-group" style={{ marginTop: '1rem' }}>
              <label className="form-label">Weak Subjects / Areas You Need Guidance In</label>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {availableCSCore.map((subj) => {
                  const isWeak = formData.weakSubjects.includes(subj);
                  return (
                    <button
                      key={subj}
                      type="button"
                      onClick={() => toggleItem('weakSubjects', subj)}
                      className={`btn ${isWeak ? 'btn-secondary' : 'btn-secondary'}`}
                      style={{
                        fontSize: '0.85rem',
                        padding: '0.4rem 0.9rem',
                        borderColor: isWeak ? '#F43F5E' : 'var(--border-color)',
                        color: isWeak ? '#FB7185' : 'var(--text-secondary)',
                        background: isWeak ? 'rgba(244, 63, 94, 0.15)' : 'transparent'
                      }}
                    >
                      {subj} {isWeak ? '⚠️ Weak' : ''}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Navigation buttons */}
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
          {step > 1 ? (
            <button type="button" onClick={handleBack} className="btn btn-secondary">
              <ArrowLeft size={18} /> Back
            </button>
          ) : <div />}

          {step < 4 ? (
            <button type="button" onClick={handleNext} className="btn btn-primary">
              Next Step <ArrowRight size={18} />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              className="btn btn-gradient"
              disabled={isSubmitting}
              style={{ padding: '0.75rem 2rem' }}
            >
              {isSubmitting ? 'Saving Profile...' : 'Complete Onboarding'} <Sparkles size={18} />
            </button>
          )}
        </div>

      </div>
    </div>
  );
};

export default Onboarding;
