import React, { useEffect, useRef, useState } from 'react';
import profileImg from '../assets/profile.jpg';

const Home = () => {
  const statsRef = useRef(null);
  const [counted, setCounted] = useState(false);
  const [counts, setCounts] = useState({ years: 0, projects: 0, clients: 0 });

  // Animated counter effect
  useEffect(() => {
    const el = statsRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !counted) {
          setCounted(true);
          animateCount('years', 3, 1500);
          animateCount('projects', 25, 2000);
          animateCount('clients', 15, 1800);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.5 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [counted]);

  const animateCount = (key, target, duration) => {
    const start = performance.now();
    const step = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const ease = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(ease * target);
      setCounts((prev) => ({ ...prev, [key]: value }));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  return (
    <section className="home-section" id="home">
      <div className="home-content">
        <div className="home-text">
          <div className="home-badge hero-animate hero-animate-delay-1">
            <span>●</span> Available for Work
          </div>
          <h1 className="home-title hero-animate hero-animate-delay-2">
            Hi, I'm <span className="accent">Mrinal</span><br />
            Creative Developer
          </h1>
          <p className="home-description hero-animate hero-animate-delay-3">
            I craft stunning digital experiences through elegant code and creative design.
            Specializing in modern web applications that leave a lasting impression.
          </p>
          <div className="home-buttons hero-animate hero-animate-delay-4">
            <a href="#projects"><button className="btn-primary">View Projects</button></a>
            <a href="https://drive.google.com/file/d/1V79Z176PuqclZmOIdeCVL08aUZ8DqdO3/view?usp=sharing" target="_blank" rel="noopener noreferrer"><button className="btn-secondary btn-resume">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              Download CV
            </button></a>
            <a href="https://github.com/mrinalpesce-dotcom" target="_blank" rel="noopener noreferrer"><button className="btn-github">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
              </svg>
              GitHub
            </button></a>
          </div>
          <div className="home-stats hero-animate hero-animate-delay-5" ref={statsRef}>
            <div className="stat">
              <h3>{counts.years}+</h3>
              <p>Years Exp.</p>
            </div>
            <div className="stat">
              <h3>{counts.projects}+</h3>
              <p>Projects</p>
            </div>
            <div className="stat">
              <h3>{counts.clients}+</h3>
              <p>Happy Clients</p>
            </div>
          </div>
        </div>
        <div className="home-image hero-animate hero-animate-delay-3">
          <div className="home-image-wrapper float-animation">
            <img src={profileImg} alt="Mrinal Kumar - Creative Developer" />
            <div className="home-image-glow glow-animate"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
