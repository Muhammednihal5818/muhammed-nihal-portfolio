"use client";

import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Download,
  Mail,
  Phone,
} from "lucide-react";

const projects = [
  {
    number: "01",
    title: "Amazon Review Intelligence Dashboard",
    description:
      "NLP dashboard for analyzing Amazon reviews using sentiment analysis and fake review detection.",
    tags: ["Python", "VADER", "Streamlit", "Plotly", "Scikit-learn"],
    link: "https://github.com/Muhammednihal5818",
    image: "/images/Amazon.jpg",
    featured: true,
  },
  {
    number: "02",
    title: "AI-Based Cashflow Forecasting",
    description:
      "Machine learning system that predicts future cashflow from historical financial transaction data.",
    tags: ["Python", "Pandas", "Scikit-learn", "Machine Learning"],
    link: "https://github.com/Muhammednihal5818",
    image: "/images/cashflow.jpg",
    featured: false,
  },
  {
    number: "03",
    title: "TalentLens AI",
    description:
      "AI-powered candidate screening platform with resume parsing, job matching, candidate scoring and an AI interview system.",
    tags: ["Python", "SpaCy", "Gemini API", "Scikit-learn", "Streamlit"],
    link: "https://github.com/Muhammednihal5818",
    image: "/images/talentlens.jpg",
    featured: false,
  },
];

const skills = [
  "Python",
  "SQL",
  "Machine Learning",
  "Artificial Intelligence",
  "Pandas",
  "NumPy",
  "Scikit-learn",
  "TensorFlow",
  "PySpark",
  "Django",
  "Streamlit",
  "FastAPI",
  "Power BI",
  "Matplotlib",
  "Seaborn",
  "Git & GitHub",
];

export default function Home() {
  return (
    <main className="portfolio">

      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo">
          MN<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="talk-button">
          Let's Talk
        </a>
      </nav>

      {/* HERO */}
      <section id="home" className="hero">
        <div className="hero-content">

          <div className="availability">
            <span />
            Available for opportunities
          </div>

          <p className="hello">Hello, I'm</p>

          <h1>
            Muhammed
            <br />
            <span>Nihal PP</span>
          </h1>

          <h2>
            AI &amp; Data Science <b>•</b> Developer
          </h2>

          <p className="hero-description">
            I build intelligent solutions using data, artificial
            intelligence, machine learning, and modern software technologies.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-button">
              Explore my work
              <ArrowUpRight size={18} />
            </a>

            <a
              href="/images/Nihalcvport.pdf"
              target="_blank"
              className="secondary-button"
            >
              <Download size={18} />
              View CV
            </a>
          </div>

          <div className="social-buttons">

            <a
              href="https://github.com/Muhammednihal5818"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              GH
            </a>

            <a
              href="https://www.linkedin.com/in/muhammed-nihal-pp-8095b3366"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              in
            </a>

            <a
              href="https://www.instagram.com/n1haaaaaaaaaaaal"
              target="_blank"
              rel="noreferrer"
              aria-label="Instagram"
            >
              IG
            </a>

          </div>
        </div>

        {/* ANIMATED PHOTO AREA */}
        <motion.div
          className="hero-image-area"
          initial={{ opacity: 0, x: 50 }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            duration: 0.8,
          }}
        >

          {/* WHOLE PHOTO CARD FLOATS */}
          <motion.div
            animate={{
              y: [0, -12, 0],
              rotate: [0, 0.4, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="image-card"
          >
            <img
              src="/images/photo_291@23-05-2026_19-12-49.jpg"
              alt="Muhammed Nihal PP"
            />
          </motion.div>

          {/* AI BADGE */}
          <motion.div
            className="ai-card"
            animate={{
              y: [0, -7, 0],
            }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <strong>AI</strong>
            <span>&amp; Data Science</span>
          </motion.div>

          {/* FOCUS BADGE */}
          <motion.div
            className="focus-card"
            animate={{
              y: [0, 7, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <small>Focus</small>
            <strong>AI • ML • Data</strong>
          </motion.div>

        </motion.div>

        <div className="scroll-indicator">
          <span>SCROLL</span>
          <ArrowDown size={18} />
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section about-section">
        <div className="section-label">ABOUT ME</div>

        <div className="about-grid">

          <div>
            <h2 className="section-title">
              Turning data into
              <br />
              <span>meaningful solutions.</span>
            </h2>
          </div>

          <div className="about-text">

            <p>
              I&apos;m Muhammed Nihal PP, an AI &amp; Data Science enthusiast
              and developer passionate about building intelligent and
              practical technology solutions.
            </p>

            <p>
              I enjoy working with data, machine learning, artificial
              intelligence, and modern software technologies.
            </p>

            <p>
              My goal is to transform complex problems into simple, useful,
              and data-driven solutions.
            </p>

            <p>
              I continuously improve my skills by learning new technologies,
              building projects, and exploring real-world applications of AI
              and data science.
            </p>

            <a href="#projects" className="text-link">
              Explore My Projects →
            </a>

          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section">
        <div className="section-label">SKILLS</div>

        <h2 className="section-title">
          Technologies I <span>work with.</span>
        </h2>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <motion.div
              className="skill-card"
              key={skill}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.03 }}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <strong>{skill}</strong>
            </motion.div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section">
        <div className="section-label">MY WORK</div>

        <div className="section-heading-row">
          <h2 className="section-title">
            Featured <span>Projects</span>
          </h2>
        </div>

        <p className="about-text" style={{ maxWidth: "700px", marginTop: "20px" }}>
          A selection of projects where I use data science, artificial
          intelligence, machine learning, and modern development
          technologies to solve practical problems.
        </p>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`project-card${project.featured ? " featured-project" : ""}`}
            >
              <div className="project-top">
                <span>{project.number}</span>
                <a href={project.link} target="_blank" rel="noreferrer">
                  ↗
                </a>
              </div>

              <img
                src={project.image}
                alt={project.title}
                className="project-image"
              />

              <h3>{project.title}</h3>
              <p>{project.description}</p>

              <div className="tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="section education-section">

        <div className="section-label">EDUCATION</div>

        <div className="education-card">

          <div className="education-year">
            2023 — 2026
          </div>

          <div>
            <h2>BCA — Artificial Intelligence and Data Science</h2>
            <p>Yenepoya University</p>
            <span>Kerala, India</span>
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="contact-section">

        <div className="section-label">CONTACT</div>

        <h2>
          Let&apos;s build something
          <br />
          <span>amazing.</span>
        </h2>

        <p>
          Interested in working together? Feel free to reach out.
        </p>

        <a
          href="mailto:nihalmhdnihal5@gmail.com"
          className="contact-button"
        >
          Let&apos;s Talk
          <ArrowUpRight size={20} />
        </a>

        <div className="contact-details">

          <a href="mailto:nihalmhdnihal5@gmail.com">
            <Mail size={18} />
            nihalmhdnihal5@gmail.com
          </a>

          <a href="tel:+918848497774">
            <Phone size={18} />
            +91 88484 97774
          </a>

        </div>

        <div className="contact-socials">

          <a
            href="https://github.com/Muhammednihal5818"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/muhammed-nihal-pp-8095b3366"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>

          <a
            href="https://www.instagram.com/n1haaaaaaaaaaaal"
            target="_blank"
            rel="noreferrer"
          >
            Instagram
          </a>

        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <span>Muhammed Nihal PP</span>
        <span>AI &amp; Data Science • Developer</span>
      </footer>

    </main>
  );
}
