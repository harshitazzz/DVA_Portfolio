import React from 'react';
import { personalInfo } from '../data/portfolioData';

const Navbar = () => {
  return (
    <nav className="glass" style={{
      position: 'fixed',
      top: '1.5rem',
      left: '50%',
      transform: 'translateX(-50%)',
      width: 'max-content',
      padding: '0.75rem 2rem',
      zIndex: 1000,
      display: 'flex',
      gap: '2rem',
      alignItems: 'center'
    }}>
      <a href="#hero" style={{ fontWeight: 600, color: 'var(--primary)' }}>{personalInfo.username}</a>
      <div style={{ display: 'flex', gap: '1.5rem', fontSize: '0.9rem', fontWeight: 500 }}>
        <a href="#projects" className="nav-link">Projects</a>
        <a href="#skills" className="nav-link">Skills</a>
        <a href="#education" className="nav-link">Education</a>
      </div>
    </nav>
  );
};

export default Navbar;
