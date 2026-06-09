import React, { useState, useEffect } from 'react';
import './Portfolio.css';
 
const Portfolio = () => {
  const [isVisible, setIsVisible]     = useState({});
  const [showForm, setShowForm]       = useState(false);
  const [form, setForm]               = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus]   = useState('idle'); // idle | sending | sent | error
 
  // ── Replace with your actual Google Form values ────────────────────────
  const GOOGLE_FORM_ACTION = 'https://docs.google.com/forms/d/e/YOUR_FORM_ID/formResponse';
  const ENTRY_NAME         = 'entry.000000001';
  const ENTRY_EMAIL        = 'entry.000000002';
  const ENTRY_MESSAGE      = 'entry.000000003';
  // ───────────────────────────────────────────────────────────────────────
 
  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
 
  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) return;
    setFormStatus('sending');
    try {
      const body = new FormData();
      body.append(ENTRY_NAME,    form.name);
      body.append(ENTRY_EMAIL,   form.email);
      body.append(ENTRY_MESSAGE, form.message);
      await fetch(GOOGLE_FORM_ACTION, { method: 'POST', body, mode: 'no-cors' });
      setFormStatus('sent');
      setForm({ name: '', email: '', message: '' });
    } catch {
      setFormStatus('error');
    }
  };
 
  const closeForm = () => {
    setShowForm(false);
    setFormStatus('idle');
    setForm({ name: '', email: '', message: '' });
  };
 
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach((card) => observer.observe(card));
    return () => observer.disconnect();
  }, []);
 
  // Lock body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = showForm ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [showForm]);
 
  const projects = [
    {
      id: 1, number: '01', title: 'Customer Support Chatbot', category: 'NLP Application',
      description: 'An intelligent conversational AI that leverages Natural Language Processing to understand user intent, extract entities, and provide contextual responses for comprehensive customer support.',
      features: ['Intent recognition & entity extraction', 'Sentiment analysis', 'Smart fallback responses', 'Context management', 'FAQ system', 'Order tracking'],
      techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'node-nlp'],
    },
    {
      id: 2, number: '02', title: 'Support Dashboard', category: 'Web Application',
      description: 'A comprehensive ticket management system with role-based access control, enabling efficient customer support operations with real-time updates and status tracking.',
      features: ['Ticket creation & tracking', 'Status management', 'Role-based access', 'Real-time updates', 'Clean modern UI'],
      techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    },
    {
      id: 3, number: '03', title: 'E-commerce Website', category: 'MERN Stack',
      description: 'A full-featured online shopping platform with secure authentication, dynamic cart management, seamless checkout process, and comprehensive order history tracking.',
      features: ['User authentication', 'Product catalog', 'Cart management', 'Secure checkout', 'Order history', 'Responsive design'],
      techStack: ['React.js', 'Node.js', 'Express.js', 'MongoDB'],
    },
    {
      id: 4, number: '04', title: 'Currency Converter', category: 'React & API',
      description: 'A streamlined currency conversion tool powered by real-time exchange rate APIs, delivering instant and accurate conversions with elegant error handling.',
      features: ['Live conversion', 'API integration', 'Responsive UI', 'Error handling'],
      techStack: ['React.js', 'JavaScript', 'REST API', 'CSS'],
    },
  ];
 
  const techItems = [
    { icon: '⚛️', name: 'React.js' },
    { icon: '🟢', name: 'Node.js' },
    { icon: '🍃', name: 'MongoDB' },
    { icon: '🚂', name: 'Express.js' },
    { icon: '🧠', name: 'NLP' },
    { icon: '🔌', name: 'REST API' },
  ];
 
  const skills = [
    { label: 'HTML',       logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
    { label: 'CSS',        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
    { label: 'JavaScript', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
    { label: 'React',      logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
    { label: 'Node.js',    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
    { label: 'MongoDB',    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
    { label: 'Express',    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg' },
    { label: 'Python',     logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
    { label: 'Java',       logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
    { label: 'Docker',     logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
  ];
 
  const skillsLooped = [...skills, ...skills, ...skills];
 
  const scrollToContact = (e) => {
    e.preventDefault();
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };
 
  const inputStyle = {
    background: 'rgba(255,255,255,0.05)',
    border: '1px solid rgba(255,255,255,0.13)',
    borderRadius: '12px',
    padding: '13px 16px',
    color: '#e2e8f0',
    fontSize: '14px',
    outline: 'none',
    width: '100%',
    boxSizing: 'border-box',
    fontFamily: 'inherit',
    transition: 'border 0.2s',
  };
 
  const labelStyle = {
    fontSize: '11px',
    fontWeight: 700,
    letterSpacing: '1px',
    color: 'rgba(148,163,184,0.7)',
    textTransform: 'uppercase',
    marginBottom: '6px',
    display: 'block',
  };
 
  return (
    <div className="portfolio-container">
 
      {/* ── Global styles ─────────────────────────────────────────────────── */}
      <style>{`
        @keyframes marquee-left {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
        .marquee-track-left {
          display: flex;
          width: max-content;
          animation: marquee-left 28s linear infinite;
        }
        .marquee-track-left:hover { animation-play-state: paused; }
 
        .skill-pill {
          display: inline-flex; align-items: center; gap: 10px;
          padding: 10px 22px; margin: 0 10px; border-radius: 999px;
          font-size: 14px; font-weight: 500; white-space: nowrap;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.12);
          backdrop-filter: blur(8px);
          transition: transform 0.2s ease, background 0.2s ease;
          cursor: default; color: #e2e8f0;
        }
        .skill-pill:hover { transform: scale(1.06); background: rgba(255,255,255,0.14); }
 
        .skill-logo { width: 24px; height: 24px; object-fit: contain; flex-shrink: 0;
          filter: drop-shadow(0 0 4px rgba(255,255,255,0.15)); }
        .skill-logo-express { filter: invert(1) drop-shadow(0 0 4px rgba(255,255,255,0.15)); }
 
        .skills-fade-left {
          position: absolute; left: 0; top: 0; bottom: 0; width: 80px;
          background: linear-gradient(to right, var(--skills-bg, #0a0a1a), transparent);
          z-index: 2; pointer-events: none;
        }
        .skills-fade-right {
          position: absolute; right: 0; top: 0; bottom: 0; width: 80px;
          background: linear-gradient(to left, var(--skills-bg, #0a0a1a), transparent);
          z-index: 2; pointer-events: none;
        }
 
        /* ── Modal ── */
        @keyframes modal-in {
          from { opacity: 0; transform: translateY(32px) scale(0.97); }
          to   { opacity: 1; transform: translateY(0)    scale(1);    }
        }
        .contact-modal-overlay {
          position: fixed; inset: 0; z-index: 1000;
          background: rgba(0,0,0,0.65);
          backdrop-filter: blur(6px);
          display: flex; align-items: center; justify-content: center;
          padding: 20px;
        }
        .contact-modal {
          width: 100%; max-width: 500px;
          background: rgba(15,15,30,0.85);
          border: 1px solid rgba(255,255,255,0.13);
          border-radius: 24px;
          backdrop-filter: blur(24px);
          padding: 40px 36px;
          box-shadow: 0 24px 64px rgba(0,0,0,0.5), 0 0 0 1px rgba(139,92,246,0.1);
          animation: modal-in 0.3s cubic-bezier(0.34,1.56,0.64,1) both;
          position: relative;
        }
        .modal-close-btn {
          position: absolute; top: 16px; right: 20px;
          background: rgba(255,255,255,0.07);
          border: 1px solid rgba(255,255,255,0.12);
          color: #94a3b8; width: 32px; height: 32px; border-radius: 50%;
          cursor: pointer; font-size: 16px;
          display: flex; align-items: center; justify-content: center;
          transition: background 0.2s, color 0.2s;
        }
        .modal-close-btn:hover { background: rgba(255,255,255,0.14); color: #e2e8f0; }
 
        .form-field input:focus,
        .form-field textarea:focus {
          border-color: rgba(139,92,246,0.6) !important;
        }
        .submit-btn {
          width: 100%; padding: 14px;
          border-radius: 12px; border: none;
          background: linear-gradient(135deg, #7c3aed, #4f46e5);
          color: #fff; font-size: 15px; font-weight: 600;
          cursor: pointer; letter-spacing: 0.4px;
          transition: opacity 0.2s, transform 0.15s;
          box-shadow: 0 4px 24px rgba(124,58,237,0.35);
          margin-top: 8px;
        }
        .submit-btn:hover:not(:disabled) { transform: translateY(-2px); opacity: 0.92; }
        .submit-btn:disabled { opacity: 0.5; cursor: not-allowed; }
      `}</style>
 
      {/* ── Contact Modal ──────────────────────────────────────────────────── */}
      {showForm && (
        <div className="contact-modal-overlay" onClick={closeForm}>
          <div className="contact-modal" onClick={(e) => e.stopPropagation()}>
 
            {/* Close button */}
            <button className="modal-close-btn" onClick={closeForm}>✕</button>
 
            {formStatus === 'sent' ? (
              /* Success */
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <div style={{
                  width: 64, height: 64, borderRadius: '50%', margin: '0 auto 20px',
                  background: 'linear-gradient(135deg,rgba(34,197,94,.25),rgba(16,185,129,.15))',
                  border: '1px solid rgba(34,197,94,.4)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 28,
                }}>✓</div>
                <h3 style={{ color: '#e2e8f0', margin: '0 0 8px' }}>Message Sent!</h3>
                <p style={{ color: 'rgba(148,163,184,.8)', fontSize: '0.9rem', margin: '0 0 28px' }}>
                  Thanks for reaching out. I'll get back to you soon.
                </p>
                <button onClick={closeForm} style={{
                  padding: '10px 32px', borderRadius: '999px',
                  background: 'rgba(255,255,255,0.08)',
                  border: '1px solid rgba(255,255,255,0.15)',
                  color: '#e2e8f0', cursor: 'pointer', fontSize: '14px', fontWeight: 500,
                }}>Close</button>
              </div>
            ) : (
              /* Form */
              <>
                <div style={{ marginBottom: 28 }}>
                  <h2 style={{ margin: '0 0 6px', fontSize: '1.6rem', fontWeight: 700, color: '#e2e8f0' }}>
                    Let's Build Together
                  </h2>
                  <p style={{ margin: 0, color: 'rgba(148,163,184,.75)', fontSize: '0.9rem' }}>
                    Fill in the details and I'll get back to you.
                  </p>
                </div>
 
                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
 
                  {/* Name */}
                  <div className="form-field">
                    <label style={labelStyle}>Name</label>
                    <input
                      type="text" name="name" value={form.name}
                      onChange={handleChange} placeholder="Your full name"
                      style={inputStyle}
                    />
                  </div>
 
                  {/* Email */}
                  <div className="form-field">
                    <label style={labelStyle}>Email</label>
                    <input
                      type="email" name="email" value={form.email}
                      onChange={handleChange} placeholder="your@email.com"
                      style={inputStyle}
                    />
                  </div>
 
                  {/* Message */}
                  <div className="form-field">
                    <label style={labelStyle}>Message</label>
                    <textarea
                      name="message" value={form.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project or opportunity..."
                      rows={4}
                      style={{ ...inputStyle, resize: 'vertical' }}
                    />
                  </div>
 
                  {formStatus === 'error' && (
                    <p style={{ margin: 0, color: '#f87171', fontSize: '13px', textAlign: 'center' }}>
                      Something went wrong. Please try again.
                    </p>
                  )}
 
                  <button
                    className="submit-btn"
                    onClick={handleSubmit}
                    disabled={formStatus === 'sending'}
                  >
                    {formStatus === 'sending' ? 'Sending…' : 'Send Message →'}
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
      {/* ── End Modal ─────────────────────────────────────────────────────── */}
 
      {/* Mesh Background */}
      <div className="mesh-bg">
        <div className="mesh-gradient"></div>
      </div>
 
      <div className="container">
 
        {/* Hero */}
        <header className="hero-section">
          <div className="hero-container">
            <div className="hero-text">
              <h1>Full Stack Developer</h1>
              <p className="subtitle">Building Scalable Digital Solutions</p>
              <p className="hero-description">
                Specialized in creating elegant, performant web applications
                using the MERN stack. Passionate about clean architecture,
                intuitive UX, and cutting-edge technologies.
              </p>
              <div className="hero-stats">
                <div className="stat">
                  <div className="stat-number">4+</div>
                  <div className="stat-label">Projects</div>
                </div>
                <div className="stat">
                  <div className="stat-number">6+</div>
                  <div className="stat-label">Technologies</div>
                </div>
              </div>
              <a href="#contact" className="cta-primary" onClick={scrollToContact}>
                Get In Touch
              </a>
            </div>
 
            <div className="glass hero-glass-card">
              <div className="tech-grid">
                {techItems.map((tech, index) => (
                  <div key={index} className="tech-item">
                    <div className="tech-icon">{tech.icon}</div>
                    <div className="tech-name">{tech.name}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </header>
 
        {/* Skills Marquee */}
        <section id="skills" style={{ padding: '60px 0 40px', overflow: 'hidden' }}>
          <div style={{ textAlign: 'center', marginBottom: '36px' }}>
            <h2 style={{
              fontSize: 'clamp(1.6rem, 4vw, 2.4rem)', fontWeight: 700, margin: 0,
              background: 'linear-gradient(135deg, #e2e8f0 30%, #94a3b8)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>
              Skills &amp; Technologies
            </h2>
            <p style={{ color: 'rgba(148,163,184,0.8)', marginTop: '10px', fontSize: '1rem' }}>
              Tools I work with across the full stack
            </p>
          </div>
 
          <div style={{ position: 'relative' }}>
            <div className="skills-fade-left" />
            <div className="skills-fade-right" />
            <div style={{ overflow: 'hidden' }}>
              <div className="marquee-track-left">
                {skillsLooped.map((skill, i) => (
                  <span key={i} className="skill-pill">
                    <img
                      src={skill.logo} alt={skill.label}
                      className={`skill-logo${skill.label === 'Express' ? ' skill-logo-express' : ''}`}
                    />
                    {skill.label}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
 
        {/* Projects */}
        <section className="section-header" id="projects">
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-description">
            A collection of work that demonstrates my technical expertise and problem-solving approach
          </p>
        </section>
 
        <div className="projects-container">
          {projects.map((project) => (
            <article
              key={project.id}
              id={`project-${project.id}`}
              className={`glass project-card ${isVisible[`project-${project.id}`] ? 'visible' : ''}`}
            >
              <div className="project-top">
                <div className="project-meta">
                  <div className="project-number">{project.number}</div>
                  <div className="project-info"><h3>{project.title}</h3></div>
                </div>
                <span className="project-category">{project.category}</span>
              </div>
              <p className="project-description">{project.description}</p>
              <div className="features-grid">
                {project.features.map((feature, index) => (
                  <div key={index} className="feature-item">{feature}</div>
                ))}
              </div>
              <div className="tech-stack">
                {project.techStack.map((tech, index) => (
                  <span key={index} className="tech-badge">{tech}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
 
        {/* Contact Section — button only, form opens as modal */}
        <section className="contact-section" id="contact">
          <div className="glass contact-glass">
            <h2>Let's Build Together</h2>
            <p>
              Have an exciting project or opportunity? I'm always open to
              discussing new ideas and collaborating on innovative solutions.
            </p>
            <div className="contact-methods">
              {/* ← clicking this now opens the glass modal form */}
              <button
                className="contact-btn btn-gradient"
                onClick={() => setShowForm(true)}
                style={{ cursor: 'pointer', border: 'none' }}
              >
                Send Message
              </button>
              <a
                href="resume.pdf"
                download="Dinesh_Resume.pdf"
                className="contact-btn btn-outline"
              >
                Resume
              </a>
            </div>
          </div>
          <p className="footer-text">
            © 2026 Full Stack Developer. Designed with attention to detail.
          </p>
        </section>
 
      </div>
    </div>
  );
};
 
export default Portfolio;