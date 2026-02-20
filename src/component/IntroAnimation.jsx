import React, { useState, useEffect } from 'react';
import logo from '../assets/Logo.png';

const IntroAnimation = () => {
  const [phase, setPhase] = useState('loading'); // 'loading' | 'done' | 'exit'

  useEffect(() => {
    // Show intro for 2.2 seconds, then begin exit
    const timer1 = setTimeout(() => setPhase('done'), 2200);
    const timer2 = setTimeout(() => setPhase('exit'), 2800);
    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  if (phase === 'exit') return null;

  return (
    <div className={`intro-overlay ${phase === 'done' ? 'intro-exit' : ''}`}>
      <div className="intro-content">
        <div className="intro-logo-wrapper">
          <img src={logo} alt="Logo" className="intro-logo" />
        </div>
        <div className="intro-text">
          <span className="intro-name">Mrinal Kumar</span>
          <span className="intro-role">Creative Developer</span>
        </div>
        <div className="intro-loader">
          <div className="intro-loader-bar"></div>
        </div>
      </div>
    </div>
  );
};

export default IntroAnimation;
