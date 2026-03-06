import React from 'react';
import '../styles.css';

// Simple React wrapper that injects the main HTML body content.
// This provides a quick React entry if you want to mount the existing markup.

const html = `
<div>
  <header>
    <div class="nav-container">
      <a href="#home" class="logo" aria-label="Magdi Salih - Home"><i class="fas fa-code"></i><span>Magdi Salih</span></a>
      <nav class="desktop-nav" aria-label="Main Navigation">
        <ul class="nav-links">
          <li><a href="#home" class="active">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#experience">Experience</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#portfolio">Portfolio</a></li>
          <li><a href="#blog">Blog</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
      <a href="#contact" class="btn-hire">Hire Me</a>
      <button class="menu-btn" id="menuToggle" aria-label="Toggle mobile menu" aria-expanded="false" aria-controls="mobileMenu"><i class="fas fa-bars"></i></button>
    </div>
  </header>

  <main id="main-content">
    <section id="home">
      <div class="hero-content">
        <h1>Hello, I'm Magdi Salih</h1>
        <p class="subtitle">Full Stack Developer & UI/UX Designer</p>
        <p>I create beautiful, functional websites and applications.</p>
        <div class="hero-buttons">
          <a href="#portfolio" class="btn btn-primary"><i class="fas fa-eye"></i> View My Work</a>
          <a href="#contact" class="btn btn-secondary"><i class="fas fa-paper-plane"></i> Get In Touch</a>
          <a href="#contact" class="btn btn-accent" id="downloadCV"><i class="fas fa-download"></i> Download CV</a>
        </div>
      </div>
      <div class="hero-image">
        <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80" alt="Magdi Salih">
      </div>
    </section>
  </main>

  <footer>
    <div class="footer-content"><p>&copy; 2024 Magdi Salih. All rights reserved.</p></div>
  </footer>
</div>
`;

export default function App() {
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
