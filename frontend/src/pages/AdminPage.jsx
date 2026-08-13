import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import API from '../services/api';
import { ShieldCheck, Plus, CheckCircle2 } from 'lucide-react';

const AdminPage = () => {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Aptitude');
  const [description, setDescription] = useState('');
  const [content, setContent] = useState('');
  const [msg, setMsg] = useState('');

  const handleAddResource = async (e) => {
    e.preventDefault();
    try {
      await API.post('/admin/resources', {
        title,
        category,
        description,
        content
      });
      setMsg('Resource added successfully!');
      setTitle('');
      setDescription('');
      setContent('');
      setTimeout(() => setMsg(''), 3000);
    } catch (err) {
      setMsg('Error adding resource: ' + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Navbar pageTitle="Admin Resource Management Portal" />

        <div className="glass-card" style={{ maxWidth: '750px', margin: '0 auto', padding: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}>
            <ShieldCheck size={24} color="#818CF8" />
            <h2 style={{ fontSize: '1.4rem' }}>Add New Learning Resource</h2>
          </div>

          {msg && (
            <div className="badge badge-success" style={{ width: '100%', padding: '0.75rem', marginBottom: '1.25rem', justifyContent: 'center' }}>
              {msg}
            </div>
          )}

          <form onSubmit={handleAddResource}>
            <div className="form-group">
              <label className="form-label">Resource Title</label>
              <input type="text" className="form-input" value={title} onChange={(e) => setTitle(e.target.value)} required />
            </div>

            <div className="form-group">
              <label className="form-label">Category</label>
              <select className="form-select" value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="Aptitude">Aptitude</option>
                <option value="DSA">DSA</option>
                <option value="Core CS">Core CS</option>
                <option value="Technical Interview">Technical Interview</option>
                <option value="HR Interview">HR Interview</option>
                <option value="Resume">Resume</option>
                <option value="GATE">GATE</option>
                <option value="Hackathon">Hackathon</option>
                <option value="Free Course">Free Course</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Short Description</label>
              <input type="text" className="form-input" value={description} onChange={(e) => setDescription(e.target.value)} required />
            </div>

            <div className="form-group">
              <label className="form-label">Detailed Content / Notes</label>
              <textarea className="form-textarea" rows={4} value={content} onChange={(e) => setContent(e.target.value)} required />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: '100%', marginTop: '1rem' }}>
              <Plus size={18} /> Publish Resource to Platform
            </button>
          </form>

        </div>

      </main>
    </div>
  );
};

export default AdminPage;
