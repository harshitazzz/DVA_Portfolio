import React, { useState } from 'react';
import { projects } from '../data/portfolioData';
import ProjectCard from './ProjectCard';

const ProjectSection = () => {
  const [filter, setFilter] = useState('all');
  
  const categories = ['all', ...new Set(projects.map(p => p.category))];
  
  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="container">
      <h2>Featured Work</h2>
      
      <div style={{ display: 'flex', gap: '1rem', marginBottom: '3rem', flexWrap: 'wrap' }}>
        {categories.map(cat => (
          <button 
            key={cat}
            onClick={() => setFilter(cat)}
            className="glass"
            style={{ 
              padding: '0.5rem 1.5rem', 
              textTransform: 'capitalize',
              color: filter === cat ? 'var(--primary)' : 'var(--text-main)',
              border: filter === cat ? '1px solid var(--primary)' : '1px solid var(--surface-border)',
              fontWeight: 500
            }}
          >
            {cat}
          </button>
        ))}
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', 
        gap: '2rem' 
      }}>
        {filteredProjects.map(project => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
};

export default ProjectSection;
