import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import API from '../services/api';
import { Search, Filter, BookOpen, Bookmark, Check } from 'lucide-react';

const Resources = () => {
  const [resources, setResources] = useState([]);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const [bookmarkedMap, setBookmarkedMap] = useState({});

  useEffect(() => {
    const fetchResources = async () => {
      setLoading(true);
      try {
        const res = await API.get('/resources', {
          params: { search, category }
        });
        setResources(res.data);
      } catch (err) {
        console.error('Error fetching learning library:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchResources();
  }, [search, category]);

  const handleBookmark = async (resItem) => {
    try {
      const response = await API.post('/bookmarks', {
        resourceId: resItem._id,
        title: resItem.title,
        category: resItem.category,
        description: resItem.description
      });
      setBookmarkedMap({ ...bookmarkedMap, [resItem._id]: response.data.bookmarked });
    } catch (err) {
      console.error('Error toggling bookmark:', err);
    }
  };

  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Navbar pageTitle="Extracted Learning Library & Guide Hub" />

        {/* SEARCH & FILTER BAR */}
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', flex: 1, minWidth: '260px' }}>
            <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input
              type="text"
              className="form-input"
              style={{ paddingLeft: '2.5rem' }}
              placeholder="Search aptitude, STAR interview, RentMate, HFT, Free certifications..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            className="form-select"
            style={{ width: '220px' }}
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            <option value="">All Categories</option>
            <option value="Aptitude">Aptitude</option>
            <option value="Resume">Resume & Off-Campus</option>
            <option value="HR Interview">HR Interview</option>
            <option value="DSA">DSA & Projects</option>
            <option value="Quant/HFT">Quant & HFT</option>
            <option value="Free Course">Free Certifications</option>
          </select>
        </div>

        {/* RESOURCE CARDS */}
        {loading ? (
          <div>Loading Library Items...</div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
            {resources.map((item) => (
              <div key={item._id} className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                    <span className="badge badge-primary" style={{ fontSize: '0.7rem' }}>{item.category}</span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.sourceGuide}</span>
                  </div>
                  <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>{item.title}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                    {item.description}
                  </p>
                  <div style={{ background: 'rgba(15,23,42,0.6)', padding: '0.85rem', borderRadius: 'var(--radius-sm)', fontSize: '0.82rem', whiteSpace: 'pre-line', color: '#E2E8F0', maxHeight: '180px', overflowY: 'auto' }}>
                    {item.content}
                  </div>
                </div>

                <div style={{ marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', gap: '0.3rem', flexWrap: 'wrap' }}>
                    {item.tags?.map((t) => (
                      <span key={t} className="badge badge-secondary" style={{ fontSize: '0.65rem' }}>#{t}</span>
                    ))}
                  </div>
                  <button
                    onClick={() => handleBookmark(item)}
                    className="btn btn-secondary"
                    style={{ fontSize: '0.75rem', padding: '0.3rem 0.6rem' }}
                  >
                    <Bookmark size={14} /> {bookmarkedMap[item._id] ? 'Saved' : 'Save'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

      </main>
    </div>
  );
};

export default Resources;
