import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal';
import img1 from '../assets/img1.JPG';
import img2 from '../assets/img2.JPG';
import img3 from '../assets/img3.JPG';

const projects = [
  {
    title: 'INNOVATORS',
    description: 'A full-featured learning platform with interactive courses, student login, video lessons, and AI-powered personalized learning paths.',
    image: img1,
    tags: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://mrinal7850.github.io/saurabhisgreat/',
  },
  {
    title: 'Two Good Co.',
    description: 'A beautifully crafted website for a social enterprise brand with smooth scroll animations, bold typography, and immersive storytelling.',
    image: img2,
    tags: ['HTML', 'CSS', 'GSAP'],
    url: 'https://mrinalpesce-dotcom.github.io/firstproject/',
  },
  {
    title: 'Rejouice',
    description: 'A premium branding agency site featuring cinematic reel playback, dynamic scroll-driven animations, and sleek dark UI design.',
    image: img3,
    tags: ['HTML', 'CSS', 'JavaScript'],
    url: 'https://rad-pavlova-efc000.netlify.app/',
  },
];

const Projects = () => {
  const sectionRef = useScrollReveal();

  return (
    <section className="section" id="projects" ref={sectionRef}>
      <div className="section-header reveal">
        <p className="section-label">My Work</p>
        <h2 className="section-title shimmer-text">Featured Projects</h2>
        <p className="section-subtitle">
          Each project is a unique piece of development, designed to solve real problems.
        </p>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className={`project-card reveal-scale stagger-${(index + 1) * 2}`}
            key={index}
          >
            <div className="project-image">
              <img src={project.image} alt={project.title} />
              <div className="project-overlay">
                <span className="project-overlay-text">Visit Site →</span>
              </div>
            </div>
            <div className="project-info">
              <div className="project-tags">
                {project.tags.map((tag, i) => (
                  <span className="project-tag" key={i}>{tag}</span>
                ))}
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-view-btn">
                <span>View Project →</span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};

export default Projects;
