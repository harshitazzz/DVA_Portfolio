import React from 'react';
import { skills } from '../data/portfolioData';

const Skills = () => {
  return (
    <section id="skills" className="container">
      <h2>Expertise</h2>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
        {Object.entries(skills).map(([category, items]) => (
          <div key={category} className="glass" style={{ padding: '2rem' }}>
            <h3 style={{ 
              fontSize: '1rem', 
              textTransform: 'uppercase', 
              letterSpacing: '2px', 
              color: 'var(--primary)',
              marginBottom: '1.5rem'
            }}>
              {category.replace(/([A-Z])/g, ' $1').trim()}
            </h3>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              {items.map(skill => (
                <span key={skill} style={{ 
                  fontSize: '0.9rem',
                  padding: '0.4rem 1rem',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid var(--surface-border)',
                  borderRadius: '0.5rem'
                }}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
