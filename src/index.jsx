import { render } from 'preact';
import { useState, useEffect, useRef } from 'preact/hooks';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import ContactForm from './ContactForm.jsx';
import './style.css';

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    title: 'BaseLine Okinawa',
    role: 'Product · Frontend',
    summary:
      'QR-powered off-base newcomer guide for U.S. military families in Okinawa.',
    link: '#',
  },
  {
    title: 'Project #2',
    role: 'Founder · Fullstack',
    summary: 'Summary of project #2 and all the cool stuff I did on it.',
    link: '#',
  },
  {
    title: 'Personal Portfolio',
    role: 'Design · Frontend',
    summary:
      'Minimalist, monochrome portfolio focused on clarity and performance.',
    link: '#',
  },
];

export function App() {
  const rootRef = useRef(null);
  const heroRef = useRef(null);
  const headerRef = useRef(null);
  const projectCardsRef = useRef([]);
  const [formOpen, setFormOpen] = useState(false);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header slides in from top
      gsap.from(headerRef.current, {
        y: -20,
        opacity: 0,
        duration: 0.6,
        ease: 'power2.out',
      });

      // Hero content fade/slide on load
      gsap.from(heroRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        delay: 0.1,
      });

      // Project cards stagger in when section scrolls into view
      if (projectCardsRef.current.length > 0) {
        gsap.from(projectCardsRef.current, {
          y: 24,
          opacity: 0,
          duration: 0.6,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '#projects',
            start: 'top 80%',
          },
        });
      }
    }, rootRef);

    // Cleanup when component unmounts or hot-reloads
    return () => ctx.revert();
  }, []);

  const setProjectRef = (el, index) => {
    if (el) {
      projectCardsRef.current[index] = el;
    }
  };

  return (
    <div ref={rootRef} class="page">
      <header class="site-header" ref={headerRef}>
        <div class="brand">
          <span class="brand-mark" />
          <span class="brand-text">Ryan Parker</span>
        </div>
        <nav class="nav">
          <a href="#projects">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main class="main">
        {/* Hero */}
        <section class="hero" ref={heroRef}>
          <p class="eyebrow">Minimalist portfolio · Monochrome</p>
          <h1 class="hero-title">
            I build calm, focused interfaces
            <span class="hero-title-accent"> that stay out of the way.</span>
          </h1>
          <p class="hero-subtitle">
            Frontend-leaning full-stack dev focused on fast, legible products.
            Currently in Okinawa, building BaseLine and map-driven tools.
          </p>

          <div class="hero-actions">
            <a href="#projects" class="button primary">
              View selected work
            </a>
            <a class="button ghost" onClick={() => setFormOpen(true)}>
              Get in touch
            </a>
            <ContactForm open={formOpen} onClose={() => setFormOpen(false)} />
          </div>
        </section>

        {/* Projects */}
        <section id="projects" class="section">
          <div class="section-header">
            <h2>Selected work</h2>
            <p>Compact snapshots of current and recent projects.</p>
          </div>

          <div class="projects-grid">
            {PROJECTS.map((project, index) => (
              <article
                key={project.title}
                class="project-card"
                ref={(el) => setProjectRef(el, index)}
              >
                <header class="project-header">
                  <h3>{project.title}</h3>
                  <span class="project-role">{project.role}</span>
                </header>
                <p class="project-summary">{project.summary}</p>
                <a href={project.link} class="project-link">
                  View details
                  <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>
        </section>

        {/* About */}
        <section id="about" class="section">
          <div class="section-header">
            <h2>About</h2>
          </div>
          <p class="about-text">
            I like building small, opinionated tools that feel obvious to use.
            Most of my work sits at the intersection of mapping, onboarding
            flows, and clean interfaces. I care about fast initial load,
            readable typography, and designs that don&apos;t punish people on
            slow connections or small screens.
          </p>
        </section>

        {/* Contact */}
        <section id="contact" class="section">
          <div class="section-header">
            <h2>Contact</h2>
            <p>
              Best way to reach me is email; I&apos;m also active on GitHub.
            </p>
          </div>
          <div class="contact-row">
            <a href="mailto:ryan.jos.parker@gmail.com" class="button primary">
              Email
            </a>
            <a
              href="https://github.com/ryan-j-parker"
              target="_blank"
              rel="noreferrer"
              class="button ghost"
            >
              GitHub
            </a>
          </div>
        </section>
      </main>

      <footer class="site-footer">
        <span>© {new Date().getFullYear()} Ryan Joseph Parker</span>
        <span class="muted">Built with Preact · GSAP · Vite</span>
      </footer>
    </div>
  );
}

render(<App />, document.getElementById('app'));
