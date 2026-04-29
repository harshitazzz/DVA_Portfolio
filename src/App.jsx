import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectSection from './components/ProjectSection';
import Skills from './components/Skills';
import Footer from './components/Footer';
import { education } from './data/portfolioData';

function App() {
  return (
    <div className="App">
      <Navbar />
      <main>
        <Hero />
        <ProjectSection />
        <Skills />
        <section id="education" className="container">
          <h2>Education</h2>
          {education.map((edu, index) => (
            <div key={index} className="glass" style={{ padding: '2.5rem', marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.5rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>{edu.degree}</h3>
              <p style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>{edu.school}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
                <span>{edu.duration}</span>
                <span style={{ fontWeight: 600, color: 'var(--secondary)' }}>{edu.details}</span>
              </div>
            </div>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
