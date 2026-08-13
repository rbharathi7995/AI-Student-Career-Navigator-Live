import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import API from '../services/api';
import { Bookmark, Trash2, ExternalLink } from 'lucide-react';

const Bookmarks = () => {
  const [bookmarks, setBookmarks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookmarks = async () => {
      try {
        const res = await API.get('/bookmarks');
        setBookmarks(res.data);
      } catch (err) {
        console.error('Error fetching bookmarks:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchBookmarks();
  }, []);

  const removeBookmark = async (resourceId) => {
    try {
      await API.post('/bookmarks', { resourceId });
      setBookmarks(bookmarks.filter((b) => b.resourceId !== resourceId));
    } catch (err) {
      console.error('Error removing bookmark:', err);
    }
  };

  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Navbar pageTitle="Saved & Bookmarked Resources" />

        {loading ? (
          <div>Loading Saved Items...</div>
        ) : bookmarks.length === 0 ? (
          <div className="glass-card" style={{ padding: '3rem', textAlign: 'center' }}>
            <Bookmark size={40} color="var(--text-muted)" style={{ marginBottom: '1rem' }} />
            <h3>No Bookmarked Items Yet</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.4rem' }}>
              Explore the Learning Library, Aptitude, or Interview sections and save topics for quick revision.
            </p>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.25rem' }}>
            {bookmarks.map((b) => (
              <div key={b._id} className="glass-card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                <div>
                  <span className="badge badge-primary" style={{ fontSize: '0.7rem', marginBottom: '0.5rem' }}>{b.category}</span>
                  <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem' }}>{b.title}</h3>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{b.description}</p>
                </div>
                <div style={{ marginTop: '1rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-color)', display: 'flex', justifyContent: 'flex-end' }}>
                  <button onClick={() => removeBookmark(b.resourceId)} className="btn btn-secondary" style={{ fontSize: '0.75rem', color: '#FB7185' }}>
                    <Trash2 size={14} /> Remove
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

export default Bookmarks;
