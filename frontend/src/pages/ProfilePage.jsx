import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { useAuth } from '../context/AuthContext';
import { User, Clock, Target, Save, CheckCircle2 } from 'lucide-react';

const ProfilePage = () => {
  const { user, profile, updateProfile } = useAuth();

  const [college, setCollege] = useState(profile?.college || '');
  const [department, setDepartment] = useState(profile?.department || '');
  const [year, setYear] = useState(profile?.year || '3rd Year');
  const [targetRole, setTargetRole] = useState(profile?.targetRole || 'Full Stack Developer');
  const [dailyStudyTimeHours, setDailyStudyTimeHours] = useState(profile?.dailyStudyTimeHours || 4);
  const [weakSubjectsStr, setWeakSubjectsStr] = useState(profile?.weakSubjects?.join(', ') || 'DBMS, Computer Networks');
  const [savedMessage, setSavedMessage] = useState(false);

  const handleSave = async (e) => {
    e.preventDefault();
    const weakSubjects = weakSubjectsStr.split(',').map((s) => s.trim()).filter(Boolean);
    try {
      await updateProfile({
        college,
        department,
        year,
        targetRole,
        dailyStudyTimeHours: Number(dailyStudyTimeHours),
        weakSubjects
      });
      setSavedMessage(true);
      setTimeout(() => setSavedMessage(false), 3000);
    } catch (err) {
      console.error('Error updating profile:', err);
    }
  };

  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Navbar pageTitle="Student Profile & Settings" />

        <div className="glass-card" style={{ maxWidth: '700px', margin: '0 auto', padding: '2rem' }}>
          <h2 style={{ fontSize: '1.4rem', marginBottom: '1.5rem' }}>Edit Career Profile</h2>

          {savedMessage && (
            <div className="badge badge-success" style={{ width: '100%', padding: '0.75rem', marginBottom: '1.25rem', justifyContent: 'center' }}>
              <CheckCircle2 size={16} /> Profile Updated Successfully!
            </div>
          )}

          <form onSubmit={handleSave}>
            <div className="form-group">
              <label className="form-label">Full Name</label>
              <input type="text" className="form-input" value={user?.name || ''} disabled style={{ opacity: 0.7 }} />
            </div>

            <div className="form-group">
              <label className="form-label">Email Address</label>
              <input type="email" className="form-input" value={user?.email || ''} disabled style={{ opacity: 0.7 }} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">College / University</label>
                <input type="text" className="form-input" value={college} onChange={(e) => setCollege(e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Department</label>
                <input type="text" className="form-input" value={department} onChange={(e) => setDepartment(e.target.value)} />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="form-group">
                <label className="form-label">Academic Year</label>
                <select className="form-select" value={year} onChange={(e) => setYear(e.target.value)}>
                  <option>1st Year</option>
                  <option>2nd Year</option>
                  <option>3rd Year</option>
                  <option>4th Year / Final Year</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Target Role</label>
                <input type="text" className="form-input" value={targetRole} onChange={(e) => setTargetRole(e.target.value)} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Daily Available Study Time (Hours)</label>
              <input type="number" min="1" max="12" className="form-input" value={dailyStudyTimeHours} onChange={(e) => setDailyStudyTimeHours(e.target.value)} />
            </div>

            <div className="form-group">
              <label className="form-label">Weak Subjects (Comma separated)</label>
              <input type="text" className="form-input" value={weakSubjectsStr} onChange={(e) => setWeakSubjectsStr(e.target.value)} />
            </div>

            <button type="submit" className="btn btn-gradient" style={{ width: '100%', marginTop: '1rem' }}>
              <Save size={18} /> Save Changes
            </button>
          </form>

        </div>

      </main>
    </div>
  );
};

export default ProfilePage;
