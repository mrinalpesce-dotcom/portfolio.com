import React, { useEffect, useRef } from 'react';
import useScrollReveal from '../hooks/useScrollReveal';

const experiences = [
  {
    date: '2025',
    title: 'Hacksprint 5.0 — 24hr Hackathon',
    company: 'PES College of Engineering',
    description: 'Developed a full frontend project using HTML, CSS, JavaScript, and React.js within 24 hours. Leveraged AI tools like Claude AI and Cursor to accelerate development and deliver a polished, functional product under tight deadlines.',
  },
  {
    date: '2024',
    title: 'FIN-A-THON Hackathon — 24hr Hackathon',
    company: 'PES College of Engineering',
    description: 'Created a website for rural entrepreneurs using HTML, CSS, and AI-powered assistance. Focused on accessible design and practical utility to empower small business owners in underserved communities.',
  },
  {
    date: '2024 — Present',
    title: 'Freelance Web Developer',
    company: 'Self-Employed',
    description: 'Designing and developing modern, responsive web applications for clients. Specializing in React-based projects with a focus on clean UI, performance optimization, and pixel-perfect designs.',
  },
  {
    date: '2024 — Present',
    title: 'B.Tech Computer Science',
    company: 'PES College of Engineering, Mandya',
    description: 'Pursuing a Bachelor of Technology in Computer Science (Batch of 2028). Building a strong foundation in programming, data structures, and web technologies while actively participating in hackathons and tech communities.',
  },
];

const Experience = () => {
  const sectionRef = useScrollReveal();
  const timelineRef = useRef(null);

  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;

    const dots = Array.from(timeline.querySelectorAll('.timeline-dot'));
    const cards = Array.from(timeline.querySelectorAll('.timeline-card'));
    const line = timeline.querySelector('.timeline-line-fill');


    // --- Line animation ---
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const timelineHeight = timeline.scrollHeight;
            const dotPositions = dots.map((dot) => dot.offsetTop + dot.offsetHeight / 2);

            // Immediately glow first bulb + show first card
            line.style.transition = 'height 0.5s ease';
            line.style.height = dotPositions[0] + 'px';
            setTimeout(() => {
              dots[0].classList.add('ignited');
              cards[0].classList.add('card-visible');
            }, 400);

            // Then step through remaining dots slowly
            let step = 1;

            const revealNext = () => {
              if (step >= dots.length) {
                line.style.transition = 'height 0.8s ease';
                line.style.height = timelineHeight + 'px';
                return;
              }

              const distance = dotPositions[step] - dotPositions[step - 1];
              const duration = Math.max(2, distance / 50);
              line.style.transition = `height ${duration}s ease-in-out`;
              line.style.height = dotPositions[step] + 'px';

              setTimeout(() => {
                dots[step].classList.add('ignited');
                cards[step].classList.add('card-visible');
                step++;
                setTimeout(revealNext, 800);
              }, duration * 1000);
            };

            // Start the train after the first bulb glows
            setTimeout(revealNext, 1200);

            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    observer.observe(timeline);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section" id="experience" ref={sectionRef}>
      <div className="section-header reveal">
        <p className="section-label">Experience</p>
        <h2 className="section-title shimmer-text">My Journey So Far</h2>
        <p className="section-subtitle">
          From hackathons to freelance projects — building expertise through hands-on experience.
        </p>
      </div>

      <div className="experience-timeline" ref={timelineRef}>
        <div className="timeline-line-fill"></div>

        {experiences.map((exp, index) => (
          <div className="timeline-item" key={index}>
            <div className="timeline-dot">
              <div className="timeline-dot-ring"></div>
              <div className="timeline-dot-ring ring-2"></div>
            </div>

            <div className="timeline-card">
              <span className="timeline-date">{exp.date}</span>
              <h3>{exp.title}</h3>
              <h4>{exp.company}</h4>
              <p>{exp.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Experience;
