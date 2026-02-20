import React from 'react';
import useScrollReveal from '../hooks/useScrollReveal';

const skills = [
  { name: 'HTML5', icon: 'devicon-html5-plain colored', color: '#e34f26' },
  { name: 'CSS3', icon: 'devicon-css3-plain colored', color: '#1572b6' },
  { name: 'JavaScript', icon: 'devicon-javascript-plain colored', color: '#f7df1e' },
  { name: 'React', icon: 'devicon-react-original colored', color: '#61dafb' },
  { name: 'Python', icon: 'devicon-python-plain colored', color: '#3776ab' },
  { name: 'C', icon: 'devicon-c-plain colored', color: '#a8b9cc' },
  { name: 'C++', icon: 'devicon-cplusplus-plain colored', color: '#00599c' },
  { name: 'Git', icon: 'devicon-git-plain colored', color: '#f05032' },
  { name: 'Canva', icon: 'devicon-canva-original colored', color: '#00c4cc' },
  { name: 'Figma', icon: 'devicon-figma-plain colored', color: '#f24e1e' },
  { name: 'Hugo', icon: 'devicon-hugo-plain colored', color: '#ff4088' },
  { name: 'Jekyll', icon: 'devicon-jekyll-plain colored', color: '#cc0000' },
];

const Skills = () => {
  const sectionRef = useScrollReveal();

  // Duplicate the list for seamless infinite loop
  const marqueeItems = [...skills, ...skills];

  return (
    <section className="section" id="skills" ref={sectionRef}>
      <div className="section-header reveal">
        <p className="section-label">My Skills</p>
        <h2 className="section-title shimmer-text">Technologies I Work With</h2>
        <p className="section-subtitle">
          A diverse toolkit spanning web development, programming, and AI-powered design tools.
        </p>
      </div>

      {/* Infinite Marquee */}
      <div className="skills-marquee-wrapper">
        <div className="skills-marquee-track">
          {marqueeItems.map((skill, index) => (
            <div
              className="skill-chip"
              key={index}
              style={{ '--skill-color': skill.color }}
            >
              <i className={skill.icon}></i>
              <span>{skill.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Reverse direction marquee row */}
      <div className="skills-marquee-wrapper reverse">
        <div className="skills-marquee-track">
          {marqueeItems.map((skill, index) => (
            <div
              className="skill-chip"
              key={`rev-${index}`}
              style={{ '--skill-color': skill.color }}
            >
              <i className={skill.icon}></i>
              <span>{skill.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
