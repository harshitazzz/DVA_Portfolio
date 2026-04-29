import React from 'react';

const ProjectCard = ({ project }) => {
  return (
    <div className="glass project-card" style={{ 
      overflow: 'hidden', 
      display: 'flex', 
      flexDirection: 'column',
      transition: 'transform 0.3s ease'
    }}>
      <div style={{ height: '200px', overflow: 'hidden' }}>
        <img 
          src={project.image} 
          alt={project.title} 
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>
      <div style={{ padding: '1.5rem', flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
          <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--primary)', fontWeight: 600, letterSpacing: '1px' }}>
            {project.category}
          </span>
          <a href={project.link} target="_blank" rel="noreferrer" style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            View Repo ↗
          </a>
        </div>
        <h3 style={{ fontSize: '1.25rem', marginBottom: '0.75rem' }}>{project.title}</h3>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>{project.description}</p>
        
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginTop: 'auto' }}>
          {project.tech.map(t => (
            <span key={t} style={{ 
              fontSize: '0.7rem', 
              padding: '0.2rem 0.6rem', 
              borderRadius: '2rem', 
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid var(--surface-border)'
            }}>{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
