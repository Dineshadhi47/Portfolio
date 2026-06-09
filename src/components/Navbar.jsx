import React, { useState, useEffect } from 'react';
import profileImg from './img/d1.jpeg';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };



  useEffect(() => {
    const handleMouseMove = (e) => {
      const particles = document.querySelectorAll('.particle');
      particles.forEach((particle, index) => {
        const speed = (index + 1) * 0.02;
        const x = (window.innerWidth - e.pageX * speed) / 100;
        const y = (window.innerHeight - e.pageY * speed) / 100;
        particle.style.transform = `translate(${x}px, ${y}px)`;
      });
    };

    document.addEventListener('mousemove', handleMouseMove);

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div className="portfolio-container">
      {/* Animated Background */}
      <div className="bg-animation">
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
      </div>

      {/* Navigation */}
      <nav className="navbar">
        <a href="#" className="logo" aria-label="Home">
          <span className="logo-mark">DK</span>
        </a>
        
        <ul className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
          <li><a href="#home" onClick={closeMenu}>Home</a></li>
          <li><a href="#about" onClick={closeMenu}>About</a></li>
          <li><a href="#projects" onClick={closeMenu}>Projects</a></li>
          <li><a href="#skills" onClick={closeMenu}>Skills</a></li>
          <li><a href="#contact" className="cta-button" onClick={closeMenu}>Contact Me</a></li>
        </ul>

        <div 
          className={`menu-toggle ${isMenuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="demo-content">
        <img src={profileImg} alt="Dinesh Kumar K" className="profile-image" />
        <div className="hero-text">
          <h1>Hi I'm Dinesh Kumar k</h1>
          <p>MERN Stack Developer | React • Node.js • MongoDB I build scalable, real-world web applications with clean UI & solid backend.</p>
          <div className="hero-buttons">
            <button className="btn btn-projects">Projects</button>
            <button className="btn btn-contact">Contact</button>
          </div>
        </div>
        <div className="scroll-indicator"></div>
      </div>

      {/* Feature Cards */}
      <div className="features">
        <div className="feature-card">
          <h3>🚀 Fast Learner</h3>
          <p>Quickly adapt to new tech</p>
        </div>
        <div className="feature-card">
          <h3>🎯 Problem Solver</h3>
          <p>Real-world project experience</p>
        </div>
        <div className="feature-card">
          <h3>🤝 Team Player</h3>
          <p>Clean code + collaboration</p>
        </div>
      </div>

      {/* About Section */}
      <section id="about" className="about-section">
        <div className="container">
          <div className="about-header">
            <h2>About Me</h2>
            <div className="header-accent"></div>
          </div>

          <div className="about-main">
            <div className="about-intro-card">
              <p className="role">MERN Stack Developer</p>
              <p className="intro-description">
                MSc Computer Science graduate with a passion for building scalable web applications
                that deliver exceptional user experiences and solve real-world problems.
              </p>
            </div>

            <div className="about-stats">
              <div className="stat-item">
                <div className="stat-number">3+</div>
                <div className="stat-label">Projects</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">1+</div>
                <div className="stat-label">Years Experience</div>
              </div>
              <div className="stat-item">
                <div className="stat-number">MSc</div>
                <div className="stat-label">Degree</div>
              </div>
            </div>
          </div>

          <div className="about-details">
            <div className="detail-card">
              <div className="card-icon">⚡</div>
              <h4>Technical Skills</h4>
              <p>React, Node.js, Express, MongoDB</p>
              <p className="card-subtitle">Full-Stack Expertise</p>
            </div>

            <div className="detail-card">
              <div className="card-icon">🚀</div>
              <h4>Projects</h4>
              <p>Chatbot, E-commerce, Admin Dashboards</p>
              <p className="card-subtitle">Real-World Applications</p>
            </div>

            <div className="detail-card">
              <div className="card-icon">🎓</div>
              <h4>Education</h4>
              <p>Master of Science in Computer Science</p>
              <p className="card-subtitle">Academic Foundation</p>
            </div>

            <div className="detail-card">
              <div className="card-icon">🎯</div>
              <h4>Career Focus</h4>
              <p>Junior Software Developer / MERN Stack Roles</p>
              <p className="card-subtitle">Professional Growth</p>
            </div>
          </div>
        </div>
      </section>
    </div>
 
);
};

export default Navbar;