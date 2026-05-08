import { useState, useEffect, useRef } from 'react'
import './App.css'

// ── Data ──────────────────────────────────────────────────────────────────────

const skills = [
  {
    icon: '🌐',
    title: 'Full Stack Development',
    desc: 'Building end-to-end web applications with modern frameworks and clean architecture.',
    pills: ['React', 'Next.js', 'Node.js', 'PHP', 'REST APIs'],
  },
  {
    icon: '🔒',
    title: 'Cybersecurity',
    desc: 'Passionate about security principles, ethical hacking, and building secure systems.',
    pills: ['Network Security', 'Penetration Testing', 'OWASP', 'Linux'],
  },
  {
    icon: '⚙️',
    title: 'DevOps',
    desc: 'Learning CI/CD pipelines, containerization, and cloud infrastructure management.',
    pills: ['Docker', 'Git', 'CI/CD', 'Linux', 'Cloud'],
  },
  {
    icon: '🎨',
    title: 'UI/UX Design',
    desc: 'Crafting intuitive interfaces with a focus on user experience and visual flow.',
    pills: ['Figma', 'Responsive Design', 'Prototyping'],
  },
]

const projects = [
  {
    emoji: '🚗',
    title: 'Vehicle Recondition Workshop',
    desc: 'A full-featured workshop management system for vehicle reconditioning — handling job tracking, customer records, and service workflows.',
    tech: ['PHP', 'Next.js', 'MySQL'],
    link: null,
  },
  {
    emoji: '🌤️',
    title: 'Weather App',
    desc: 'A clean, real-time weather application that fetches live data and displays forecasts with a smooth, intuitive UI.',
    tech: ['React', 'Weather API', 'CSS'],
    link: null,
  },
  {
    emoji: '🅿️',
    title: 'Parking App Design',
    desc: 'A UI/UX design project for a smart parking management app — featuring slot booking, real-time availability, and a minimal interface.',
    tech: ['Figma', 'UI Design', 'Prototyping'],
    link: null,
  },
]

// ── Hooks ─────────────────────────────────────────────────────────────────────

function useScrolled(threshold = 50) {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > threshold)
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [threshold])
  return scrolled
}

function useInView(options = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true) },
      { threshold: 0.15, ...options }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])
  return [ref, inView]
}

// ── Components ────────────────────────────────────────────────────────────────

function Navbar() {
  const scrolled = useScrolled()
  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`} role="navigation" aria-label="Main navigation">
      <div className="nav-logo">
        Sudip<span>.</span>
      </div>
      <ul className="nav-links">
        {['About', 'Skills', 'Projects', 'Contact'].map((item) => (
          <li key={item}>
            <a href={`#${item.toLowerCase()}`}>{item}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function Hero() {
  return (
    <section className="hero" id="home" aria-label="Introduction">
      <div className="hero-bg" aria-hidden="true">
        <div className="hero-grid" />
        <div className="hero-orb hero-orb-1" />
        <div className="hero-orb hero-orb-2" />
        <div className="hero-orb hero-orb-3" />
      </div>

      <div className="hero-content">
        <div className="hero-badge" role="status">
          <span className="hero-badge-dot" aria-hidden="true" />
          Available for freelance work
        </div>

        <h1 className="hero-name">Sudip Dahal</h1>

        <p className="hero-title">
          <span>Freelance Developer</span> &amp; Student
        </p>

        <p className="hero-bio">
          Cybersecurity enthusiast building full-stack web apps with a vibe-first approach.
          Currently leveling up in DevOps while crafting clean, secure digital experiences.
        </p>

        <div className="hero-cta">
          <a href="#projects">
            <button className="btn-primary">View My Work</button>
          </a>
          <a href="#contact">
            <button className="btn-secondary">Get In Touch</button>
          </a>
        </div>
      </div>

      <div className="hero-scroll" aria-hidden="true">
        <div className="scroll-line" />
        <span>scroll</span>
      </div>
    </section>
  )
}

function About() {
  const [ref, inView] = useInView()
  return (
    <section className="about-section" id="about" aria-label="About me">
      <div
        className="section"
        ref={ref}
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'none' : 'translateY(30px)',
          transition: 'opacity 0.7s ease, transform 0.7s ease',
        }}
      >
        <div className="section-header">
          <p className="section-label">About Me</p>
          <h2 className="section-title">Who I Am</h2>
        </div>

        <div className="about-grid">
          <div className="about-avatar" aria-hidden="true">
            <div className="avatar-ring">
              <div className="avatar-inner">👨‍💻</div>
            </div>
            <div className="avatar-glow" />
          </div>

          <div className="about-text">
            <h3>Hey, I'm Sudip 👋</h3>
            <p>
              I'm a freelance developer and student with a deep passion for cybersecurity.
              I love building things that work beautifully — from full-stack web apps to
              thoughtful UI designs.
            </p>
            <p>
              Currently studying DevOps and exploring the intersection of security and
              modern infrastructure. I believe great software is both functional and secure.
            </p>
            <div className="about-tags" role="list" aria-label="Interests">
              {['🔒 Cybersecurity', '🌐 Full Stack', '⚙️ DevOps', '🎨 UI/UX', '📚 Student', '💼 Freelancer'].map((t) => (
                <span key={t} className="tag" role="listitem">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Skills() {
  const [ref, inView] = useInView()
  return (
    <section className="skills-section" id="skills" aria-label="Skills">
      <div className="section" ref={ref}>
        <div className="section-header">
          <p className="section-label">What I Do</p>
          <h2 className="section-title">Skills &amp; Expertise</h2>
          <p className="section-subtitle">A mix of technical depth and creative thinking.</p>
        </div>

        <div className="skills-grid">
          {skills.map((skill, i) => (
            <div
              key={skill.title}
              className="skill-card"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'none' : 'translateY(30px)',
                transition: `opacity 0.6s ease ${i * 0.1}s, transform 0.6s ease ${i * 0.1}s`,
              }}
            >
              <div className="skill-icon" aria-hidden="true">{skill.icon}</div>
              <h3>{skill.title}</h3>
              <p>{skill.desc}</p>
              <div className="skill-pills" role="list" aria-label={`${skill.title} technologies`}>
                {skill.pills.map((p) => (
                  <span key={p} className="skill-pill" role="listitem">{p}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Projects() {
  const [ref, inView] = useInView()
  return (
    <section className="projects-section" id="projects" aria-label="Projects">
      <div className="section" ref={ref}>
        <div className="section-header">
          <p className="section-label">My Work</p>
          <h2 className="section-title">Featured Projects</h2>
          <p className="section-subtitle">Things I've built — from real-world tools to design explorations.</p>
        </div>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <article
              key={project.title}
              className="project-card"
              style={{
                opacity: inView ? 1 : 0,
                transform: inView ? 'none' : 'translateY(30px)',
                transition: `opacity 0.6s ease ${i * 0.15}s, transform 0.6s ease ${i * 0.15}s`,
              }}
            >
              <div className="project-header">
                <span className="project-emoji" aria-hidden="true">{project.emoji}</span>
                <div className="project-links">
                  {project.link && (
                    <a
                      href={project.link}
                      className="project-link"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${project.title} on GitHub`}
                    >
                      ↗
                    </a>
                  )}
                </div>
              </div>
              <div className="project-body">
                <h3>{project.title}</h3>
                <p>{project.desc}</p>
                <div className="project-tech" role="list" aria-label="Technologies used">
                  {project.tech.map((t) => (
                    <span key={t} className="tech-tag" role="listitem">{t}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

function Contact() {
  const [ref, inView] = useInView()
  return (
    <section className="contact-section" id="contact" aria-label="Contact">
      <div
        className="section"
        ref={ref}
        style={{
          opacity: inView ? 1 : 0,
          transform: inView ? 'none' : 'translateY(30px)',
          transition: 'opacity 0.7s ease, transform 0.7s ease',
        }}
      >
        <div className="contact-wrapper">
          <h2>Let's Work Together</h2>
          <p>Have a project in mind or just want to say hi? My inbox is always open.</p>

          <div className="contact-links">
            <a
              href="mailto:sudeepdahal099@gmail.com"
              className="contact-link"
              aria-label="Send email to Sudip"
            >
              <span className="contact-link-icon" aria-hidden="true">✉️</span>
              sudeepdahal099@gmail.com
            </a>
            <a
              href="https://www.linkedin.com/in/sudip-dahal-9ab424344"
              className="contact-link"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Sudip's LinkedIn profile"
            >
              <span className="contact-link-icon" aria-hidden="true">💼</span>
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer" role="contentinfo">
      <p>
        Built with <span>♥</span> by Sudip Dahal &nbsp;·&nbsp; {new Date().getFullYear()}
      </p>
    </footer>
  )
}

// ── App ───────────────────────────────────────────────────────────────────────

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
