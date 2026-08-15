import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import { GraduationCap, Calculator, Code, MessageSquare, FileText, CheckCircle, ArrowRight, Copy, Check, ExternalLink, Sparkles, Send, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Placements = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [copiedIdx, setCopiedIdx] = useState(null);

  const emailTemplates = [
    {
      id: 'job-inquiry',
      title: '📧 Job Inquiry Email (to Hiring Manager / Recruiter)',
      subject: 'Inquiry About [Job Title] Position at [Company Name]',
      body: `Dear [Hiring Manager's Name],

I hope you're well. I'm [Your Name], and I'm excited about the [Job Title] position at [Company Name] that I found on [Job Board / Company Website]. With my experience in [Your Field] and hands-on skills in [Specific Tech Stacks, e.g., React, Node.js, MongoDB], I believe I can be a valuable addition to your team.

I'm particularly impressed by [Company Name]'s [specific reason, e.g., innovative products or culture]. My expertise aligns well with the role's requirements, and I'm eager to contribute to your organization's success.

I've attached my resume for your review and have deployed live projects on my GitHub ([GitHub Link]). Thank you for considering my application.

Best regards,
[Your Full Name]
[Phone Number] | [LinkedIn Profile Link] | [Portfolio Link]`
    },
    {
      id: 'internship-inquiry',
      title: '🎓 Internship Inquiry Email',
      subject: 'Inquiry About [Internship Title] Opportunity at [Company Name]',
      body: `Dear [Hiring Manager's Name],

I hope this message finds you well. My name is [Your Name], and I am currently a [Year, e.g., 3rd Year] student at [Your University], majoring in [Computer Science / IT]. I am reaching out to express my strong interest in an [Internship Title, e.g., Frontend / Full Stack Intern] role at [Company Name].

I have been actively building full-stack applications ([Project 1 Name] and [Project 2 Name]) and practicing DSA. I have developed solid proficiency in [Tech Stack], which I believe aligns closely with your team's objectives.

I have attached my resume for your review. I would be thrilled to discuss how I can contribute during [Target Duration, e.g., Summer 2026].

Best regards,
[Your Full Name]
[Contact Information] | [LinkedIn Profile]`
    },
    {
      id: 'referral-request',
      title: '🤝 Referral Request Email (to Employee on LinkedIn / Topmate)',
      subject: 'Request for Referral — [Job Title] (Job ID: [12345]) at [Company Name]',
      body: `Hi [Referrer's Name],

I hope you're doing well! I'm reaching out because I noticed that [Company Name] has an opening for a [Job Title] position (Job ID: [Job ID]). Given your great experience at [Company Name], I was wondering if you would be open to referring me for this position?

I'm particularly excited about [1-2 specific things about the team/product] and believe my background in [relevant technical skills, e.g., MERN stack, DSA problem solving] would be a strong fit.

I have attached my updated resume and live portfolio for your review: [Portfolio/GitHub Link].

No pressure at all if you're not comfortable — I completely understand! Thank you so much for your time and guidance.

Best regards,
[Your Name]
[LinkedIn Profile Link]`
    }
  ];

  const offCampusPortals = [
    { name: 'LinkedIn Jobs', url: 'https://www.linkedin.com/jobs/', type: 'Professional Networking' },
    { name: 'Naukri.com', url: 'https://www.naukri.com', type: "India's Largest Job Portal" },
    { name: 'Wellfound (AngelList)', url: 'https://wellfound.com', type: 'High Growth Startup Ecosystem' },
    { name: 'Cuvette Tech', url: 'https://cuvette.tech', type: 'Verified Fresher Internships' },
    { name: 'Unstop', url: 'https://unstop.com', type: 'Hackathons & Direct Hiring Challenges' },
    { name: 'Instahyre', url: 'https://www.instahyre.com', type: 'Curated AI Job Matches' },
    { name: 'Indeed India', url: 'https://in.indeed.com', type: 'Global Job Listings' },
    { name: 'Glassdoor', url: 'https://www.glassdoor.co.in', type: 'Company Reviews & Salaries' }
  ];

  const handleCopy = (text, id) => {
    navigator.clipboard.writeText(text);
    setCopiedIdx(id);
    setTimeout(() => setCopiedIdx(null), 2000);
  };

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
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: '#F8FAFC' }}>Quantitative & Verbal Aptitude</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                100% of IT screening rounds begin with online objective aptitude tests. Master percentages, profit & loss, and logical puzzles.
              </p>
              <button onClick={() => navigate('/aptitude')} className="btn btn-gradient" style={{ width: '100%', fontSize: '0.85rem' }}>
                Start Aptitude Practice <ArrowRight size={16} />
              </button>
            </div>

            <div className="glass-card" style={{ padding: '1.5rem' }}>
              <div className="badge badge-success" style={{ marginBottom: '0.5rem' }}>Step 2</div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: '#F8FAFC' }}>Technical & HR STAR Prep</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                Prepare technical problem solving along with behavioral answers using our STAR Method Personal Story Bank toolkit.
              </p>
              <button onClick={() => navigate('/interviews')} className="btn btn-gradient" style={{ width: '100%', fontSize: '0.85rem' }}>
                Open Interview Coach <ArrowRight size={16} />
              </button>
            </div>

            <div className="glass-card" style={{ padding: '1.5rem' }}>
              <div className="badge badge-warning" style={{ marginBottom: '0.5rem' }}>Step 3</div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem', color: '#F8FAFC' }}>Off-Campus Referrals & ATS Resume</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '1rem' }}>
                Learn how to customize your resume per JD, write referral emails, and use the 1-hour LinkedIn job filter hack.
              </p>
              <button onClick={() => setActiveTab('resume')} className="btn btn-secondary" style={{ width: '100%', fontSize: '0.85rem' }}>
                View Resume & Referral Tools <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* CORE CS TAB */}
        {activeTab === 'cs' && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
            {['DBMS', 'Operating Systems', 'Computer Networks', 'Object Oriented Programming'].map((subject) => (
              <div key={subject} className="glass-card" style={{ padding: '1.5rem' }}>
                <h3 style={{ fontSize: '1.15rem', marginBottom: '0.5rem', color: '#F8FAFC' }}>{subject}</h3>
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

        {/* RESUME & REFERRALS TAB (FROM PDF 2 & 4) */}
        {activeTab === 'resume' && (
          <div>
            {/* ATS RESUME GUIDELINES */}
            <div className="glass-card" style={{ padding: '2rem', marginBottom: '2rem', borderLeft: '4px solid #8B5CF6' }}>
              <span className="badge badge-primary" style={{ marginBottom: '0.5rem' }}>Off-Campus Job Strategy Guide</span>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: '#F8FAFC' }}>ATS Resume Rules & Recruiter Expectations</h2>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginBottom: '1.25rem' }}>
                Companies use Applicant Tracking Systems (ATS) to filter resumes based on keywords. Follow these proven principles from the Off-Campus Placement Guide:
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem' }}>
                <div style={{ background: 'rgba(15,23,42,0.7)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                  <div style={{ fontWeight: '700', fontSize: '0.9rem', color: '#38BDF8', marginBottom: '0.3rem' }}>1. Tailor Per Job Description</div>
                  <div style={{ fontSize: '0.82rem', color: '#CBD5E1' }}>Copy the JD into ChatGPT: "Update my resume with relevant keywords and impact points for this role."</div>
                </div>

                <div style={{ background: 'rgba(15,23,42,0.7)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                  <div style={{ fontWeight: '700', fontSize: '0.9rem', color: '#34D399', marginBottom: '0.3rem' }}>2. Metrics Over Buzzwords</div>
                  <div style={{ fontSize: '0.82rem', color: '#CBD5E1' }}>Use action verbs: "Reduced API response time by 40%" instead of vague descriptions like "Worked on backend".</div>
                </div>

                <div style={{ background: 'rgba(15,23,42,0.7)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                  <div style={{ fontWeight: '700', fontSize: '0.9rem', color: '#FBBF24', marginBottom: '0.3rem' }}>3. Minimum 2 Full-Stack Projects</div>
                  <div style={{ fontSize: '0.82rem', color: '#CBD5E1' }}>Must have live deployed URLs and active GitHub links (e.g. RentMate, FluxPay, or Car Rental App).</div>
                </div>

                <div style={{ background: 'rgba(15,23,42,0.7)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
                  <div style={{ fontWeight: '700', fontSize: '0.9rem', color: '#FB7185', marginBottom: '0.3rem' }}>4. 1-Page Format for Freshers</div>
                  <div style={{ fontSize: '0.82rem', color: '#CBD5E1' }}>Keep font clean, no multi-column tables or graphics that confuse ATS parsers (use Harvard or Jake's template).</div>
                </div>
              </div>
            </div>

            {/* LINKEDIN 1-HOUR JOB HACK */}
            <div className="glass-card" style={{ padding: '1.75rem', marginBottom: '2rem', borderLeft: '4px solid #38BDF8' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <Sparkles size={20} color="#38BDF8" />
                <h3 style={{ fontSize: '1.25rem', color: '#F8FAFC' }}>LinkedIn Job Hack: Find Jobs Posted Within the Last 1 Hour</h3>
              </div>
              <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                Applying within the first hour of a job posting dramatically improves recruiter response rates (especially for Google, Microsoft, Startups).
              </p>
              <div style={{ background: 'rgba(15,23,42,0.7)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', fontSize: '0.85rem', color: '#E2E8F0', lineHeight: '1.7' }}>
                <strong>Step-by-step Execution:</strong><br />
                1. Go to LinkedIn Jobs and search for your role (e.g. <em>"Software Engineer Intern"</em>).<br />
                2. Set the "Date Posted" filter to <strong>"Past 24 hours"</strong>.<br />
                3. In the browser URL bar, locate: <code style={{ color: '#FB7185', background: 'rgba(0,0,0,0.5)', padding: '0.2rem 0.4rem', borderRadius: '4px' }}>f_TPR=r86400</code><br />
                4. Change <code style={{ color: '#FB7185' }}>86400</code> to <code style={{ color: '#34D399', fontWeight: '700' }}>3600</code> (3600 seconds = 1 hour) and hit Enter.<br />
                5. Bookmark this URL and refresh daily to be among the first 5 applicants!
              </div>
            </div>

            {/* PROFESSIONAL EMAIL & REFERRAL TEMPLATES (WITH COPY) */}
            <div style={{ marginBottom: '2.5rem' }}>
              <h2 style={{ fontSize: '1.35rem', marginBottom: '1rem' }}>Professional Referral & Cold Email Templates</h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {emailTemplates.map((template) => (
                  <div key={template.id} className="glass-card" style={{ padding: '1.5rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem', flexWrap: 'wrap', gap: '0.5rem' }}>
                      <div>
                        <h3 style={{ fontSize: '1.1rem', color: '#F8FAFC' }}>{template.title}</h3>
                        <div style={{ fontSize: '0.82rem', color: '#818CF8', marginTop: '0.2rem' }}>
                          <strong>Subject:</strong> {template.subject}
                        </div>
                      </div>
                      <button
                        onClick={() => handleCopy(`Subject: ${template.subject}\n\n${template.body}`, template.id)}
                        className="btn btn-secondary"
                        style={{ fontSize: '0.78rem', padding: '0.35rem 0.8rem' }}
                      >
                        {copiedIdx === template.id ? <Check size={14} color="#34D399" /> : <Copy size={14} />}
                        {copiedIdx === template.id ? 'Copied to Clipboard!' : 'Copy Template'}
                      </button>
                    </div>

                    <div style={{ background: 'rgba(15,23,42,0.75)', padding: '1.25rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', fontSize: '0.85rem', color: '#CBD5E1', whiteSpace: 'pre-line', lineHeight: '1.6' }}>
                      {template.body}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* APPLICATION TRACKING & OFF-CAMPUS DIRECTORY */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '2rem' }}>
              <div className="glass-card" style={{ padding: '1.5rem' }}>
                <h3 style={{ fontSize: '1.15rem', color: '#F8FAFC', marginBottom: '0.75rem' }}>📊 Notion & Google Sheets Tracking Template</h3>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                  Target 5–10 daily applications and track them using this standardized schema:
                </p>
                <div style={{ background: 'rgba(15,23,42,0.6)', padding: '1rem', borderRadius: 'var(--radius-md)', fontSize: '0.82rem', color: '#E2E8F0', lineHeight: '1.8' }}>
                  • <strong>Columns:</strong> Company | Role | Date Applied | Status (Applied/Interview/Offer) | Job Portal | Contact Person | Follow-up Date | Notes<br />
                  • <strong>Volume Target:</strong> 35–50 applications per week.<br />
                  • <strong>Follow-up Strategy:</strong> Send polite email after 7–10 days if no response.
                </div>
              </div>

              <div className="glass-card" style={{ padding: '1.5rem' }}>
                <h3 style={{ fontSize: '1.15rem', color: '#F8FAFC', marginBottom: '0.75rem' }}>🌐 Verified Off-Campus Job Portals</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem' }}>
                  {offCampusPortals.map((p) => (
                    <a
                      key={p.name}
                      href={p.url}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-secondary"
                      style={{ fontSize: '0.75rem', padding: '0.4rem 0.6rem', textDecoration: 'none', justifyContent: 'space-between' }}
                    >
                      <span>{p.name}</span>
                      <ExternalLink size={12} />
                    </a>
                  ))}
                </div>
              </div>
            </div>

          </div>
        )}

      </main>
    </div>
  );
};

export default Placements;
