import React from 'react';
import { personalInfo } from '../data/portfolioData';

const Footer = () => {
  return (
    <footer className="container" style={{ padding: '4rem 0', marginTop: '4rem', borderTop: '1px solid var(--surface-border)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '2rem' }}>
        <div>
          <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', background: 'none', webkitTextFillColor: 'initial' }}>Get in Touch</h2>
          <p style={{ color: 'var(--text-muted)' }}>{personalInfo.email}</p>
        </div>
        <div style={{ display: 'flex', gap: '2rem' }}>
          <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)' }}>LinkedIn</a>
          <a href={personalInfo.github} target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)' }}>GitHub</a>
          <a href={personalInfo.kaggle} target="_blank" rel="noreferrer" style={{ color: 'var(--text-muted)' }}>Kaggle</a>
        </div>
      </div>
      <p style={{ marginTop: '3rem', fontSize: '0.8rem', color: 'rgba(255,255,255,0.2)' }}>
        &copy; {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
