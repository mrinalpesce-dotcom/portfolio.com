import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import profileVideo from '../assets/Video_Editing_Request_Fulfilled.mp4';

const About = () => {
  const sectionRef = useScrollReveal();

  return (
    <section className="section" id="about" ref={sectionRef}>
      <div className="section-header reveal">
        <p className="section-label">About Me</p>
        <h2 className="section-title shimmer-text">Turning Vision Into Reality</h2>
        <p className="section-subtitle">
          A passionate Computer Science student who loves building beautiful and functional web experiences.
        </p>
      </div>

      <div className="about-content">
        <div className="about-image reveal-left stagger-2">
          <video src={profileVideo} autoPlay loop muted playsInline />
          <div className="about-image-decoration"></div>
        </div>
        <div className="about-text reveal-right stagger-3">
          <h3>A Developer Who Cares About Design</h3>
          <p>
            I'm Mrinal Kumar, a B.Tech Computer Science student at PES College of Engineering, Mandya
            (Batch of 2028), with a deep passion for frontend development and AI-driven solutions. I
            specialize in building responsive, modern web applications using React, JavaScript, HTML,
            and CSS — often leveraging cutting-edge AI tools like Claude AI and Cursor to accelerate
            innovation.
          </p>
          <p>
            As a frequent hackathon participant — including Hacksprint 5.0 and FIN-A-THON — I thrive
            in high-pressure, collaborative environments. Beyond coding, I enjoy exploring design
            trends, video editing, and staying on top of the latest web technologies.
          </p>
          <div className="about-info-grid">
            <div className="about-info-item">
              <span className="label">Name</span>
              <span className="value">Mrinal Kumar</span>
            </div>
            <div className="about-info-item">
              <span className="label">Email</span>
              <span className="value">sansay2468@gmail.com</span>
            </div>
            <div className="about-info-item">
              <span className="label">Location</span>
              <span className="value">Mandya, Karnataka</span>
            </div>
            <div className="about-info-item">
              <span className="label">Education</span>
              <span className="value">B.Tech CSE (2028)</span>
            </div>
            <div className="about-info-item about-info-item-wide">
              <span className="label">GitHub</span>
              <a
                href="https://github.com/mrinalpesce-dotcom"
                target="_blank"
                rel="noopener noreferrer"
                className="about-github-link"
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="currentColor"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
                </svg>
                <span>mrinalpesce-dotcom</span>
                <svg
                  viewBox="0 0 24 24"
                  width="14"
                  height="14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  xmlns="http://www.w3.org/2000/svg"
                  className="external-link-icon"
                >
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                  <polyline points="15 3 21 3 21 9" />
                  <line x1="10" y1="14" x2="21" y2="3" />
                </svg>
              </a>
            </div>
          </div>
          <a href="#contact"><button className="btn-primary">Get in Touch</button></a>
        </div>
      </div>
    </section>
  );
};

export default About;
