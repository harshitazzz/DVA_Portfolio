import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProjectSection from './components/ProjectSection';
import Skills from './components/Skills';
import Footer from './components/Footer';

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
          <div className="glass" style={{ padding: '2.5rem' }}>
            <h3 style={{ fontSize: '1.5rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>B.Tech in Computer Science / Data Science</h3>
            <p style={{ fontSize: '1.1rem', marginBottom: '1rem' }}>Rishihood University, Sonipat</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)' }}>
              <span>2024 – 2028</span>
              <span style={{ fontWeight: 600, color: 'var(--secondary)' }}>CGPA: 8.9 / 10.0</span>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App;
