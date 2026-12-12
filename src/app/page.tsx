"use client";

import { useEffect, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Braces,
  Check,
  Code2,
  Command,
  Database,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Menu,
  Moon,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  Sun,
  X,
} from "lucide-react";

const links = [
  ["About", "about"],
  ["Work", "projects"],
  ["Experience", "experience"],
  ["Contact", "contact"],
] as const;

const skillGroups = [
  { name: "Languages", icon: Code2, items: ["JavaScript", "TypeScript", "SQL", "Java"] },
  { name: "Frontend", icon: Braces, items: ["React.js", "Next.js", "Tailwind CSS", "HTML5", "CSS3"] },
  { name: "Backend", icon: Command, items: ["Node.js", "Express.js", "REST APIs", "JWT Authentication"] },
  { name: "Databases", icon: Database, items: ["PostgreSQL", "MongoDB", "Database Design"] },
  { name: "Cloud & DevOps", icon: ArrowUpRight, items: ["AWS", "Docker", "Git", "GitHub"] },
  { name: "AI & Automation", icon: Sparkles, items: ["OpenAI API", "Google Gemini API", "AI / LLM Integration", "n8n", "Workflow Automation"] },
  { name: "Tools & Security", icon: ShieldCheck, items: ["Postman", "Cybersecurity", "API Security", "Authentication & Authorization", "JWT"] },
];

const projects = [
  {
    number: "01",
    category: "Cloud security · AI",
    name: "CloudGuard",
    subtitle: "AI Cloud Security Monitor",
    description:
      "A full-stack cloud security monitor that collects, validates, stores, and reviews events through a centralized dashboard.",
    details: ["CloudTrail and EventBridge event ingestion", "Validation, severity rules, and event deduplication", "AI event assessments, risk explanations, and investigation recommendations"],
    stack: ["React", "Node.js", "Express", "MongoDB", "AWS", "OpenAI API", "JWT"],
    demo: "https://ai-cloud-security-monitor-frontend.vercel.app/",
    repo: "https://github.com/nikhil7672/AI-Cloud-Security-Monitor",
    icon: ShieldCheck,
    tone: "mint",
  },
  {
    number: "02",
    category: "Generative AI · Full stack",
    name: "Thumblify",
    subtitle: "AI Thumbnail Generator",
    description:
      "A deployed, full-stack AI app that generates YouTube thumbnails from user prompts.",
    details: ["Gemini API for dynamic content generation", "Cloudinary image uploads and cloud storage", "REST APIs and MongoDB operations"],
    stack: ["MongoDB", "Express", "React", "Node.js", "Gemini API", "Cloudinary"],
    demo: "https://thumblify-umber-two.vercel.app/",
    repo: "https://github.com/nikhil7672/Thumblify",
    icon: Sparkles,
    tone: "violet",
  },
  {
    number: "03",
    category: "Security · Progressive web app",
    name: "URL Scanner",
    subtitle: "Phishing detection PWA",
    description:
      "A Progressive Web App for real-time detection of phishing and malicious URLs, with a responsive mobile experience.",
    details: ["URL security analysis with SSL validation", "IP origin tracking for enhanced security checks", "Performance optimized and mobile responsive"],
    stack: ["React", "JavaScript", "Tailwind CSS", "PWA"],
    demo: "https://urlscanneruat.vercel.app/",
    repo: "https://github.com/nikhil7672/mobile-url-scanner",
    icon: ShieldCheck,
    tone: "blue",
  },
];

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.58, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [light, setLight] = useState(false);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("portfolio-theme");
      if (savedTheme === "light") {
        setLight(true);
        document.documentElement.dataset.theme = "light";
      }
    } catch {}
  }, []);

  function toggleTheme() {
    const nextLight = !light;
    setLight(nextLight);
    document.documentElement.dataset.theme = nextLight ? "light" : "dark";
    try {
      localStorage.setItem("portfolio-theme", nextLight ? "light" : "dark");
    } catch {}
  }

  function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") ?? "");
    const email = String(form.get("email") ?? "");
    const message = String(form.get("message") ?? "");
    const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    window.location.href = `mailto:nikhilgurung170@gmail.com?subject=${subject}&body=${body}`;
    setSent(true);
  }

  return (
    <main className={light ? "site theme-light" : "site"}>
      <header className="site-header">
        <div className="nav-wrap shell">
          <a className="wordmark" href="#top" aria-label="Nikhil Gurung, home"><span className="wordmark-icon">ng</span><span>Nikhil Gurung<span className="wordmark-dot">.</span></span></a>
          <nav className={menuOpen ? "main-nav nav-open" : "main-nav"} aria-label="Main navigation">
            {links.map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
          </nav>
          <div className="nav-actions">
            <button className="icon-button theme-button" onClick={toggleTheme} aria-label={`Switch to ${light ? "dark" : "light"} theme`}>
              {light ? <Moon size={17} /> : <Sun size={17} />}
            </button>
            <a className="nav-cta" href="#contact">Let&apos;s talk <ArrowUpRight size={15} /></a>
            <button className="icon-button menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation" : "Open navigation"} aria-expanded={menuOpen}>
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </header>

      <section className="hero shell" id="top">
        <div className="hero-copy">
          <Reveal><p className="eyebrow"><span className="status-dot" /> SOFTWARE ENGINEER <span className="eyebrow-divider">/</span> FULL-STACK & AI</p></Reveal>
          <Reveal delay={0.06}><h1>Building useful software<br className="desktop-break" /> with <span className="serif-accent">thought &amp; care.</span></h1></Reveal>
          <Reveal delay={0.12}><p className="hero-summary">Software engineer with hands-on experience building full-stack web applications, AI-powered features, and security-focused solutions.</p></Reveal>
          <Reveal delay={0.18}>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">Explore my work <ArrowDownRight size={17} /></a>
          <a className="button button-quiet" href="/Nikhil%20Gurung%20Resume.pdf" download>Download résumé <ArrowDown size={16} /></a>
            </div>
            <div className="social-row">
              <a href="https://github.com/nikhil7672" target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={13} /></a>
              <a href="https://www.linkedin.com/in/nikhil-gurung" target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={13} /></a>
              <span className="social-divider" />
              <span className="location-label">Siliguri, India</span>
            </div>
          </Reveal>
        </div>

        <Reveal className="hero-art-wrap" delay={0.2}>
          <div className="portrait-stage">
            <Image className="portrait-image" src="/1001243832.png" alt="Portrait of Nikhil Gurung" width={1154} height={1363} priority sizes="(max-width: 700px) 82vw, 42vw" />
            <div className="portrait-shade" />
            <div className="portrait-label"><span className="portrait-monogram">NG</span><span>SOFTWARE ENGINEER<br /><strong>Full-stack &amp; AI integration</strong></span></div>
            <div className="portrait-stamp"><span className="status-dot" /> BUILT WITH CARE</div>
          </div>
        </Reveal>
        <div className="hero-index"><span>01</span><span className="index-line" /><span>SCROLL TO EXPLORE</span></div>
      </section>

      <div className="ticker" aria-label="Areas of focus"><div className="ticker-track">{[0, 1].map((i) => <span key={i}>FULL-STACK ENGINEERING <i>✳</i> AI INTEGRATION <i>✳</i> SECURE BY DESIGN <i>✳</i> HUMAN-CENTERED SOFTWARE <i>✳</i></span>)}</div></div>

      <section className="section shell" id="about">
        <Reveal className="section-heading"><p className="section-kicker">01 — A little about me</p><h2>Curious by nature.<br /><span className="serif-accent">Engineer by practice.</span></h2></Reveal>
        <div className="about-layout">
          <Reveal className="about-main"><p className="about-lead">I build full-stack web applications, AI-powered features, and security-focused solutions.</p><p>I work across frontend and backend development, APIs, databases, authentication, and cloud deployment. My cybersecurity studies inform how I approach application and API security.</p><p>I enjoy building scalable web applications with thoughtful details and clear, dependable foundations.</p><a className="text-link" href="#experience">A little more about my path <ArrowRight size={15} /></a></Reveal>
          <Reveal className="about-aside" delay={0.08}><div className="aside-rule" /><p className="aside-label">HOW I LIKE TO WORK</p><div className="principle"><span>01</span><p>Start with the real user need</p></div><div className="principle"><span>02</span><p>Keep the architecture clear</p></div><div className="principle"><span>03</span><p>Make security part of the build</p></div><div className="aside-bottom"><span>Currently</span><strong>Building &amp; learning</strong></div></Reveal>
        </div>
      </section>

      <section className="section section-skills" id="skills"><div className="shell">
        <Reveal className="section-heading section-heading-row"><div><p className="section-kicker">02 — My toolkit</p><h2>Tools for the <span className="serif-accent">whole stack.</span></h2></div><p className="heading-note">A practical toolkit for bringing products from interface to infrastructure.</p></Reveal>
        <div className="skills-grid">{skillGroups.map((group, index) => { const Icon = group.icon; return <Reveal key={group.name} delay={index * 0.045}><article className="skill-card"><div className="skill-card-top"><span className="skill-icon"><Icon size={17} /></span><span className="skill-index">0{index + 1}</span></div><h3>{group.name}</h3><div className="skill-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div></article></Reveal>; })}</div>
      </div></section>

      <section className="section" id="projects"><div className="shell">
        <Reveal className="section-heading section-heading-row"><div><p className="section-kicker">03 — Selected work</p><h2>Projects with a <span className="serif-accent">purpose.</span></h2></div><a className="text-link heading-link" href="https://github.com/nikhil7672" target="_blank" rel="noreferrer">More on GitHub <ArrowUpRight size={15} /></a></Reveal>
        <div className="projects-list">{projects.map((project, index) => { const Icon = project.icon; return <Reveal key={project.name} delay={index * 0.05}><article className={`project-card project-${project.tone}`}><div className="project-number">{project.number}</div><div className="project-content"><div className="project-meta"><span>{project.category}</span><span className="project-meta-dot">✳</span><span>{project.subtitle}</span></div><h3>{project.name}<span className="project-period"> / {project.subtitle}</span></h3><p className="project-description">{project.description}</p><ul className="project-details">{project.details.map((detail) => <li key={detail}><Check size={14} />{detail}</li>)}</ul><div className="project-footer"><div className="project-stack">{project.stack.map((tech) => <span key={tech}>{tech}</span>)}</div><div className="project-links"><a href={project.demo} target="_blank" rel="noreferrer" aria-label={`${project.name} live demo`} title="Live demo"><ExternalLink size={15} /><span>Live</span></a><a href={project.repo} target="_blank" rel="noreferrer" aria-label={`${project.name} GitHub repository`} title="GitHub repository"><Github size={15} /><span>Code</span></a></div></div></div><div className="project-emblem"><div className="emblem-ring"><Icon size={32} strokeWidth={1.25} /><span>{project.number}</span></div><div className="emblem-orbit" /></div></article></Reveal>; })}</div>
      </div></section>

      <section className="section section-experience" id="experience"><div className="shell">
        <Reveal className="section-heading"><p className="section-kicker">04 — Experience &amp; education</p><h2>Learning by <span className="serif-accent">building.</span></h2></Reveal>
        <div className="journey-grid"><Reveal className="journey-card"><div className="journey-label"><span className="timeline-dot" /> EXPERIENCE <span className="journey-date">JUN — NOV 2025</span></div><h3>Web Development &amp; AI Agent Intern</h3><a className="company-link" href="https://goxfused.com" target="_blank" rel="noreferrer">XFused <ArrowUpRight size={14} /></a><p className="journey-location">Remote, India</p><ul className="journey-list"><li>Developed and deployed a production skincare brand website using React.js and Tailwind CSS, with responsive design across devices.</li><li>Integrated REST APIs and contributed to AI-powered application features.</li><li>Built reusable UI components to improve maintainability and reduce duplication.</li><li>Collaborated with the team using Git and GitHub for version control and project management.</li></ul><p className="experience-stack"><strong>Technologies</strong> React.js · Tailwind CSS · REST APIs · Git · GitHub</p></Reveal>
          <div className="journey-side"><Reveal className="journey-card compact-card" delay={0.08}><div className="journey-label">EDUCATION <span className="journey-date">2023 — 2027</span></div><h3>B.Sc. in Cybersecurity</h3><p>Siliguri Institute of Technology</p><span className="journey-location">Siliguri, West Bengal</span></Reveal><Reveal className="journey-card compact-card" delay={0.12}><div className="journey-label">SCHOOLING <span className="journey-date">2013 — 2023</span></div><h3>VidyaVikash Academy</h3><p>Darjeeling, West Bengal</p><span className="journey-location">Physics, Chemistry, Mathematics &amp; Biology</span></Reveal><Reveal className="journey-card compact-card cert-card" delay={0.16}><div className="journey-label">CERTIFICATION</div><h3>Full Stack Web Development</h3><p>Udemy</p><a className="text-link" href="https://www.udemy.com/certificate/UC-cffb89a8-5b9e-4817-b9ee-2840d725fcd4/" target="_blank" rel="noreferrer">View certificate <ArrowUpRight size={14} /></a></Reveal></div>
        </div>
      </div></section>

        <section className="section contact-section" id="contact"><div className="shell"><Reveal className="contact-panel"><div className="contact-copy"><p className="section-kicker">05 — Get in touch</p><h2>Have something<br />good in <span className="serif-accent">mind?</span></h2><p>I&apos;m open to connecting about software engineering, full-stack development, and AI integration opportunities.</p><a className="contact-email" href="mailto:nikhilgurung170@gmail.com">nikhilgurung170@gmail.com <ArrowUpRight size={15} /></a><a className="contact-phone" href="tel:+918250547672"><Phone size={15} /> +91 82505 47672</a><div className="contact-socials"><a href="https://github.com/nikhil7672" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a><a href="https://www.linkedin.com/in/nikhil-gurung" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a><a href="https://my-portfolio-kenzo.netlify.app/" target="_blank" rel="noreferrer" aria-label="Current portfolio"><ExternalLink size={17} /></a></div></div><form className="contact-form" onSubmit={submitContact}><div className="form-heading"><span>Send a note</span><Mail size={17} /></div><label htmlFor="name">Your name</label><input id="name" name="name" autoComplete="name" required maxLength={80} /><label htmlFor="email">Email address</label><input id="email" type="email" name="email" autoComplete="email" required maxLength={254} /><label htmlFor="message">What&apos;s on your mind?</label><textarea id="message" name="message" required minLength={10} maxLength={3000} rows={4} /><button type="submit" className="button button-primary send-button">{sent ? "Opening your email app" : "Send message"} {sent ? <Check size={16} /> : <Send size={15} />}</button><p className="form-note">Your email app will open with the message ready to send.</p></form></Reveal></div></section>

      <footer className="site-footer shell"><a className="wordmark" href="#top"><span className="wordmark-icon">ng</span><span>Nikhil Gurung<span className="wordmark-dot">.</span></span></a><p>Designed &amp; built with care <span>© 2026</span></p><a className="back-top" href="#top">Back to top <ArrowUpRight size={14} /></a></footer>
    </main>
  );
}
