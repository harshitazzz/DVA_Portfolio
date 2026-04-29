import React from 'react';
import { personalInfo } from '../data/portfolioData';

const Hero = () => {
  return (
    <section id="hero" className="container animate-in" style={{ 
      minHeight: '80vh', 
      display: 'flex', 
      flexDirection: 'column', 
      justifyContent: 'center',
      paddingTop: '8rem'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginBottom: '2rem', flexWrap: 'wrap' }}>
        <img 
          src={personalInfo.avatar} 
          alt={personalInfo.name} 
          style={{ width: '120px', height: '120px', borderRadius: '50%', border: '4px solid var(--surface-border)' }}
        />
        <div>
          <h1 style={{ fontSize: '4rem', fontWeight: 700, lineHeight: 1.1 }}>
            Hi, I'm <span style={{ color: 'var(--primary)' }}>{personalInfo.name.split(' ')[0]}</span>
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', marginTop: '0.5rem' }}>
            {personalInfo.title}
          </p>
        </div>
      </div>
      
      <p style={{ fontSize: '1.4rem', maxWidth: '800px', color: 'var(--text-main)', opacity: 0.9 }}>
        {personalInfo.bio}
      </p>

      <div style={{ display: 'flex', gap: '1.5rem', marginTop: '3rem' }}>
        <a href={personalInfo.github} target="_blank" rel="noreferrer" className="glass" style={{ padding: '0.8rem 1.5rem', fontWeight: 600 }}>GitHub</a>
        <a href={personalInfo.linkedin} target="_blank" rel="noreferrer" className="glass" style={{ padding: '0.8rem 1.5rem', fontWeight: 600, border: '1px solid var(--primary)', color: 'var(--primary)' }}>LinkedIn</a>
      </div>
    </section>
  );
};

export default Hero;
