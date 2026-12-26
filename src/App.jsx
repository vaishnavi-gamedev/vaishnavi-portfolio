import React, { useState } from 'react';

export default function App() {
  const [filter, setFilter] = useState('All');

  const projects = [
    {
      title: "Unreal Engine Gameplay & Blueprints",
      category: "Unreal",
      description: "3D character movement, door interaction, and enemy AI built using Unreal Engine Blueprints.",
      link: "https://drive.google.com/file/d/1bfJfNQWSFHIaS4nHy4K48zeFEa5RHnPU/view?usp=sharing",
      tech: "Unreal Engine 5 • Blueprints"
    },
    {
      title: "3D Environment & Lighting Showcase",
      category: "Unreal",
      description: "Realistic environment design and cinematic lighting walkthrough using Quixel Megascans.",
      link: "https://drive.google.com/file/d/1mj_fbkSbQtQ8Wwb19OvKBxTiiTGfAeBi/view?usp=sharing",
      tech: "Unreal Engine 5 • Level Design"
    },
    {
      title: "Full-Stack MERN Web Application",
      category: "MERN",
      description: "Responsive web application with REST APIs, user authentication, and database integration.",
      link: "https://github.com/vaishnavi-gamedev",
      tech: "MongoDB • Express • React • Node.js"
    }
  ];

  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter);

  return (
    <div style={{ backgroundColor: '#0f172a', color: '#f8fafc', minHeight: '100vh', fontFamily: 'sans-serif', padding: '40px 20px' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <header style={{ textAlign: 'center', marginBottom: '50px' }}>
          <h1 style={{ fontSize: '2.5rem', marginBottom: '10px', color: '#38bdf8' }}>vaishnavi S</h1>
          <p style={{ fontSize: '1.2rem', color: '#94a3b8' }}>Unreal Engine Developer & MERN Stack Intern</p>
          <p style={{ maxWidth: '600px', margin: '15px auto', color: '#cbd5e1', lineHeight: '1.6' }}>
            Passionate about building interactive 3D game mechanics in Unreal Engine and full-stack web applications using MERN stack.
          </p>
          <div style={{ marginTop: '20px', display: 'flex', justifyContent: 'center', gap: '15px' }}>
            <a href="mailto:vaishnavipullikkanakku@gmail.com" style={{ backgroundColor: '#38bdf8', color: '#0f172a', padding: '10px 20px', borderRadius: '8px', textDecoration: 'none', fontWeight: 'bold' }}>
              Email Me
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer" style={{ border: '1px solid #38bdf8', color: '#38bdf8', padding: '10px 20px', borderRadius: '8px', textDecoration: 'none' }}>
              GitHub
            </a>
          </div>
        </header>

        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '30px' }}>
          {['All', 'Unreal', 'MERN'].map(tab => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              style={{
                padding: '8px 18px',
                borderRadius: '20px',
                border: 'none',
                cursor: 'pointer',
                fontWeight: 'bold',
                backgroundColor: filter === tab ? '#38bdf8' : '#1e293b',
                color: filter === tab ? '#0f172a' : '#f8fafc'
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: '20px' }}>
          {filteredProjects.map((project, index) => (
            <div key={index} style={{ backgroundColor: '#1e293b', padding: '24px', borderRadius: '12px', border: '1px solid #334155' }}>
              <span style={{ fontSize: '0.8rem', backgroundColor: '#0284c7', padding: '4px 10px', borderRadius: '12px' }}>
                {project.category}
              </span>
              <h3 style={{ marginTop: '15px', fontSize: '1.3rem' }}>{project.title}</h3>
              <p style={{ color: '#94a3b8', fontSize: '0.95rem', lineHeight: '1.5', margin: '10px 0' }}>
                {project.description}
              </p>
              <p style={{ fontSize: '0.85rem', color: '#38bdf8', marginBottom: '15px' }}>{project.tech}</p>
              <a 
                href={project.link} 
                target="_blank" 
                rel="noreferrer"
                style={{ display: 'inline-block', backgroundColor: '#38bdf8', color: '#0f172a', padding: '8px 16px', borderRadius: '6px', textDecoration: 'none', fontWeight: 'bold', fontSize: '0.9rem' }}
              >
                Watch Demo / View Project →
              </a>
            </div>
          ))}
        </div>

        <footer style={{ textAlign: 'center', marginTop: '60px', color: '#64748b', fontSize: '0.9rem' }}>
          <p>Contact: +91 8136843380 | Kochi, Kerala</p>
        </footer>
      </div>
    </div>
  );
}