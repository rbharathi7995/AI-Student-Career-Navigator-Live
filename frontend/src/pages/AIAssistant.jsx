import React, { useState, useEffect, useRef } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import API from '../services/api';
import { useAuth } from '../context/AuthContext';
import { Bot, Send, User, Sparkles, Trash2, RefreshCw } from 'lucide-react';

const AIAssistant = () => {
  const { profile } = useAuth();
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const suggestedQuestions = [
    "What should I learn next?",
    "I am weak in DSA. Give me a 30-day plan.",
    "Which GATE subject should I focus on?",
    "How should I prepare for a hackathon?",
    "Am I ready for a technical interview?"
  ];

  const fetchChatHistory = async () => {
    try {
      const res = await API.get('/ai/history');
      if (res.data && res.data.length > 0) {
        setMessages(res.data);
      } else {
        // Default welcoming message incorporating student's context
        const initialMsg = {
          sender: 'ai',
          message: `Hello ${profile?.name || 'Student'}! 👋 I am your personalized AI Career Navigator.\n\nI have loaded your profile:\n• Target Role: ${profile?.targetRole || 'Full Stack Developer'}\n• Daily Study Time: ${profile?.dailyStudyTimeHours || 4} hrs/day\n• Weak Subjects: ${profile?.weakSubjects?.join(', ') || 'DBMS, Computer Networks'}\n\nHow can I help you accelerate your preparation today?`
        };
        setMessages([initialMsg]);
      }
    } catch (err) {
      console.error('Error fetching chat history:', err);
    }
  };

  useEffect(() => {
    fetchChatHistory();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSendMessage = async (textToSend) => {
    const text = textToSend || inputMessage;
    if (!text.trim() || loading) return;

    const userMsgObj = { sender: 'user', message: text };
    setMessages((prev) => [...prev, userMsgObj]);
    setInputMessage('');
    setLoading(true);

    try {
      const res = await API.post('/ai/chat', { message: text });
      setMessages((prev) => [...prev, { sender: 'ai', message: res.data.message }]);
    } catch (err) {
      console.error('Chat error:', err);
      setMessages((prev) => [
        ...prev,
        { sender: 'ai', message: 'Sorry, I encountered an issue retrieving recommendations. Please try again.' }
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleClearHistory = async () => {
    try {
      await API.delete('/ai/clear');
      setMessages([]);
      fetchChatHistory();
    } catch (err) {
      console.error('Error clearing chat history:', err);
    }
  };

  return (
    <div className="app-container">
      <Sidebar />
      <main className="main-content">
        <Navbar pageTitle="Interactive AI Career Assistant" />

        <div className="glass-card" style={{ height: 'calc(100vh - 160px)', display: 'flex', flexDirection: 'column' }}>
          
          {/* CHAT HEADER */}
          <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <div style={{
                width: '36px', height: '36px', borderRadius: '10px',
                background: 'linear-gradient(135deg, #6366F1, #38BDF8)',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <Bot size={20} color="#FFF" />
              </div>
              <div>
                <h3 style={{ fontSize: '1.05rem', color: '#F8FAFC' }}>Personalized AI Career Coach</h3>
                <div style={{ fontSize: '0.78rem', color: '#34D399', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                  <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#34D399', display: 'inline-block' }}></span> Context Aware (Profile Loaded)
                </div>
              </div>
            </div>

            <button onClick={handleClearHistory} className="btn btn-secondary" style={{ fontSize: '0.8rem', color: '#FB7185' }}>
              <Trash2 size={16} /> Clear Chat
            </button>
          </div>

          {/* CHAT MESSAGES AREA */}
          <div style={{ flex: 1, padding: '1.5rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {messages.map((msg, idx) => {
              const isUser = msg.sender === 'user';
              return (
                <div key={idx} style={{
                  display: 'flex',
                  justifyContent: isUser ? 'flex-end' : 'flex-start',
                  gap: '0.75rem'
                }}>
                  {!isUser && (
                    <div style={{
                      width: '32px', height: '32px', borderRadius: '8px',
                      background: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                    }}>
                      <Bot size={18} color="#FFF" />
                    </div>
                  )}

                  <div style={{
                    maxWidth: '75%',
                    padding: '0.85rem 1.15rem',
                    borderRadius: '16px',
                    background: isUser
                      ? 'linear-gradient(135deg, #6366F1 0%, #4F46E5 100%)'
                      : 'rgba(15, 23, 42, 0.85)',
                    border: isUser ? 'none' : '1px solid var(--border-color)',
                    color: '#F8FAFC',
                    fontSize: '0.92rem',
                    lineHeight: '1.6',
                    whiteSpace: 'pre-line',
                    boxShadow: isUser ? '0 4px 15px rgba(99, 102, 241, 0.3)' : 'none'
                  }}>
                    {msg.message}
                  </div>

                  {isUser && (
                    <div style={{
                      width: '32px', height: '32px', borderRadius: '50%',
                      background: 'rgba(255,255,255,0.1)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                    }}>
                      <User size={16} color="#FFF" />
                    </div>
                  )}
                </div>
              );
            })}

            {loading && (
              <div style={{ display: 'flex', gap: '0.75rem', alignItems: 'center' }}>
                <div style={{
                  width: '32px', height: '32px', borderRadius: '8px',
                  background: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}>
                  <Bot size={18} color="#FFF" />
                </div>
                <div className="badge badge-primary" style={{ padding: '0.6rem 1rem' }}>
                  <Sparkles size={14} className="animate-spin" /> AI is generating personalized response...
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* SUGGESTED QUESTIONS */}
          <div style={{ padding: '0.75rem 1.5rem', borderTop: '1px solid var(--border-color)', display: 'flex', gap: '0.5rem', overflowX: 'auto' }}>
            {suggestedQuestions.map((q) => (
              <button
                key={q}
                onClick={() => handleSendMessage(q)}
                className="btn btn-secondary"
                style={{ fontSize: '0.78rem', whiteSpace: 'nowrap', padding: '0.35rem 0.75rem' }}
              >
                {q}
              </button>
            ))}
          </div>

          {/* INPUT BAR */}
          <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid var(--border-color)' }}>
            <form onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }} style={{ display: 'flex', gap: '0.75rem' }}>
              <input
                type="text"
                className="form-input"
                placeholder="Ask AI Career Navigator anything (e.g., What should I learn next?)..."
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
              />
              <button type="submit" className="btn btn-gradient" disabled={loading} style={{ padding: '0.75rem 1.5rem' }}>
                <Send size={18} />
              </button>
            </form>
          </div>

        </div>

      </main>
    </div>
  );
};

export default AIAssistant;
