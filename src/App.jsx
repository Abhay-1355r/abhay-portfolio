import React, { useEffect, useState } from "react";
import { LazyMotion, domMax, m, MotionConfig, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  FileText,
  Code2,
  Database,
  Network,
  Binary,
  BookOpen,
  Sparkles,
  Layers3,
  Server,
  Wrench,
  MoveUpRight,
  ExternalLink,
  Award,
  Briefcase,
  Expand,
  Terminal,
} from "lucide-react";
import Navbar from "./components/Navbar";
import { ProjectVisual } from "./components/ProjectVisuals";
import ProjectModal from "./components/ProjectModal";
import Lightbox from "./components/Lightbox";
import ResumeSection from "./components/ResumeSection";
import ContactSection from "./components/ContactSection";
import {
  profile,
  aboutPrinciples,
  educationRecord,
  skillCategories,
  projects,
  verifiedAchievements,
  experiences,
  codingProfiles,
  isValidHttpUrl,
  journeyTimeline,
  nowItems,
  galleryMoments,
} from "./data/portfolioData";
import "./App.css";

const PAGE_SPRING = { type: "spring", stiffness: 280, damping: 30 };
const UI_SPRING = { type: "spring", stiffness: 400, damping: 28 };
const TAP_SPRING = { type: "spring", duration: 0.22, bounce: 0 };
const LIFE_CARD_VARIANTS = {
  rest: { y: 0, rotate: 1.3, scale: 1 },
  hover: {
    y: -6,
    rotate: 0,
    transition: {
      y: { type: "spring", duration: 0.4, bounce: 0 },
      rotate: { type: "spring", duration: 0.4, bounce: 0.2 },
    },
  },
  tap: {
    scale: 0.96,
    transition: TAP_SPRING,
  },
};
const LIFE_IMAGE_VARIANTS = {
  rest: { scale: 1 },
  hover: {
    scale: 1.03,
    transition: { type: "spring", duration: 0.4, bounce: 0 },
  },
  tap: {
    scale: 1.01,
    transition: TAP_SPRING,
  },
};

const ICON_MAP = {
  code: Code2,
  layers: Layers3,
  server: Server,
  database: Database,
  book: BookOpen,
  wrench: Wrench,
  network: Network,
  binary: Binary,
};

function SectionTitle({ eyebrow, children, description }) {
  return (
    <div className="section-title">
      <p className="section-eyebrow">{eyebrow}</p>
      <h2>{children}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function Hero() {
  return (
    <section className="hero-wrap paper-grid" id="home">
      <div className="hero-layout">
        <m.div
          className="hero-copy"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={PAGE_SPRING}
        >
          <p className="handwritten intro-note">Hey, my name is</p>
          <h1 className="name-frame">
            <span>
              ABHAY
              <br className="name-break" /> PRATAP SINGH
            </span>
          </h1>
          <div className="tag-list">
            {profile.heroTags.map((tag) => (
              <span key={tag.label} className={`paper-tag tag-${tag.tone}`}>
                {tag.label}
              </span>
            ))}
          </div>
          <p className="hero-role">
            {profile.institution} <span>·</span> {profile.degree} ({profile.duration})
          </p>
          <h2>{profile.headline}</h2>
          <p className="hero-description">{profile.intro}</p>
          <div className="hero-buttons">
            <m.a
              className="paper-button paper-button-primary"
              href="#resume"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={TAP_SPRING}
            >
              <FileText size={16} /> View Resume
            </m.a>
            <m.a
              className="paper-button paper-button-outline"
              href="#projects"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={TAP_SPRING}
            >
              Explore Projects <ArrowUpRight size={16} />
            </m.a>
            <m.a
              className="paper-button paper-button-outline"
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={TAP_SPRING}
            >
              <Github size={16} /> GitHub
            </m.a>
            <m.a
              className="paper-button paper-button-outline"
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              transition={TAP_SPRING}
            >
              <Linkedin size={16} /> LinkedIn
            </m.a>
          </div>
          <p className="hero-aside handwritten">
            Curious mind. Strong fundamentals. Consistent builder. <span>✦</span>
          </p>
        </m.div>

        <m.div
          className="portrait-stage"
          initial={{ opacity: 0, rotate: 3, y: 12 }}
          animate={{ opacity: 1, rotate: 0, y: 0 }}
          transition={{ ...PAGE_SPRING, delay: 0.08 }}
        >
          <div className="tape" aria-hidden="true" />
          <div className="portrait-frame">
            <img
              className="portrait-photo"
              src={`${import.meta.env.BASE_URL}images/portfolio/hero-portrait.jpg`}
              alt="Abhay Pratap Singh smiling in a relaxed portrait"
              width="752"
              height="960"
              fetchPriority="high"
              decoding="async"
            />
          </div>
          <p className="handwritten portrait-caption">
            a little slice of life <span>✎</span>
          </p>
          <div className="float-sticker sticker-code" aria-hidden="true">
            <Code2 size={17} />
            <span>keep building</span>
          </div>
          <div className="float-sticker sticker-star" aria-hidden="true">
            ✳
          </div>
        </m.div>
      </div>
      <a className="hero-scroll" href="#about" aria-label="Scroll to About section">
        <span aria-hidden="true" /> Scroll to explore
      </a>
    </section>
  );
}

function About() {
  return (
    <section className="content-section about-section" id="about">
      <SectionTitle
        eyebrow="ABOUT ME"
        description="A computer science student driven by curiosity, clean fundamentals, and learning by building."
      >
        How I think about
        <br />
        solving problems.
      </SectionTitle>

      <div className="about-columns">
        <figure className="about-photo paper-card">
          <img
            src={`${import.meta.env.BASE_URL}images/portfolio/about-portrait.jpg`}
            alt="Abhay Pratap Singh standing beside a college event poster"
            width="675"
            height="900"
            loading="lazy"
            decoding="async"
          />
          <figcaption>on campus at IIIT Allahabad</figcaption>
        </figure>

        <div className="about-card paper-card">
          <Sparkles size={22} aria-hidden="true" />
          <h3>Hi, I’m Abhay.</h3>
          <p>
            I’m pursuing a B.Tech in Information Technology at IIIT Allahabad (graduating in 2029).
            What drew me to software engineering is the process of taking an ambiguous problem,
            breaking it down into clear logical steps, and turning it into something genuinely
            useful.
          </p>
          <p className="about-second-para">
            Right now, I’m investing deeply in computer science fundamentals—data structures,
            algorithms, operating systems, computer networks, and databases—while applying what I
            learn through hands-on frontend and full-stack projects. I value steady progress,
            honest self-assessment, and writing code that’s easy to understand and improve.
          </p>
          <div className="about-links-row">
            <a href="#projects" className="text-arrow">
              Selected projects <MoveUpRight size={15} />
            </a>
            <a href="#education" className="text-arrow">
              Academic record <MoveUpRight size={15} />
            </a>
          </div>
        </div>

        <div className="about-notes paper-card">
          {aboutPrinciples.map((item) => (
            <div className="note-row" key={item.number}>
              <span className="note-number">{item.number}</span>
              <div>
                <strong>{item.title}</strong>
                <p>{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="desk-note paper-card">
        <img
          src={`${import.meta.env.BASE_URL}images/portfolio/desk.jpg`}
          alt="Abhay studying at his desk with a notebook and keyboard"
          width="290"
          height="420"
          loading="lazy"
          decoding="async"
        />
        <div className="desk-note-copy">
          <span>FROM MY DESK</span>
          <strong>
            Lecture notes, algorithm practice, side projects, and a running list of concepts I want
            to understand more deeply.
          </strong>
        </div>
        <span className="note-doodle" aria-hidden="true">
          ✳
        </span>
      </div>
    </section>
  );
}

function Projects({ onSelectProject }) {
  return (
    <section className="content-section projects-section paper-grid" id="projects">
      <SectionTitle
        eyebrow="PROJECTS"
        description="Selected builds and active prototypes presented with honest scope, real stacks, and full problem-to-solution case studies."
      >
        Selected work.
      </SectionTitle>

      <div className="projects-stack">
        {projects.map((project, index) => (
          <m.article
            className="project-feature paper-card"
            key={project.id}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ ...PAGE_SPRING, delay: index * 0.06 }}
          >
            <ProjectVisual project={project} />

            <div className="project-content">
              <div className="project-meta-top">
                <span className="project-number">
                  {project.index} / {project.category}
                </span>
                <span className={`status-pill status-${project.statusTone}`}>{project.status}</span>
              </div>

              <h3>{project.title}</h3>
              <p>{project.tagline}</p>

              <div className="project-problem-snippet">
                <strong>Problem:</strong> {project.problem}
              </div>

              <div className="project-tech-list">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-actions-row">
                <m.button
                  type="button"
                  className="paper-button paper-button-primary"
                  onClick={(event) => onSelectProject(project, event.currentTarget)}
                  whileTap={{ scale: 0.96 }}
                  transition={TAP_SPRING}
                >
                  View case study <ArrowUpRight size={15} />
                </m.button>
                <m.a
                  className="paper-button paper-button-outline"
                  href={project.repoUrl || project.fallbackGithub}
                  target="_blank"
                  rel="noreferrer"
                  whileTap={{ scale: 0.96 }}
                  transition={TAP_SPRING}
                >
                  <Github size={15} /> {project.repoUrl ? "Repository" : "GitHub"}
                </m.a>
                {project.liveUrl && (
                  <a
                    className="project-live-link"
                    href={project.liveUrl}
                    target={project.isSelf ? undefined : "_blank"}
                    rel={project.isSelf ? undefined : "noreferrer"}
                  >
                    <ExternalLink size={14} /> {project.liveLabel}
                  </a>
                )}
              </div>
            </div>
          </m.article>
        ))}
      </div>

      <p className="project-footnote handwritten">
        Dedicated repo links &amp; deployed demos will be added as each build is ready to publish.{" "}
        <span>✦</span>
      </p>
    </section>
  );
}

function Education() {
  return (
    <section className="content-section subjects-section" id="education">
      <SectionTitle
        eyebrow="EDUCATION"
        description={`${educationRecord.program} · IIIT Allahabad (${profile.duration})`}
      >
        Academic foundations.
      </SectionTitle>

      <div className="education-summary paper-card">
        <div className="education-summary-heading">
          <span className="subject-kind">ACADEMIC DASHBOARD</span>
          <span className="education-program">{educationRecord.institution}</span>
        </div>

        <div className="education-record-grid">
          <article className="jee-feature">
            <div className="jee-feature-top">
              <span>JEE MAIN</span>
              <span className="jee-mark">01</span>
            </div>
            <div className="jee-percentile">
              <strong>{educationRecord.jeePercentile}</strong>
              <span>percentile</span>
            </div>
            <div className="jee-feature-bottom">
              <span>Percentile band</span>
              <strong>{educationRecord.jeePercentileBand}</strong>
            </div>
          </article>

          <div className="education-metrics">
            {educationRecord.metrics.map((metric) => (
              <article className="education-metric" key={metric.label}>
                <span>{metric.label}</span>
                <strong>{metric.value}</strong>
                <small>{metric.note}</small>
              </article>
            ))}
          </div>
        </div>

        <div className="completed-coursework-bar">
          <span className="subject-kind">COMPLETED COURSEWORK</span>
          <div className="coursework-chip-list">
            {educationRecord.completedCoursework.map((course) => (
              <span key={course} className="coursework-chip">
                {course}
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="course-group current-course-group">
        <div className="course-group-heading">
          <h3>Current Semester 4 Coursework</h3>
          <p>In progress at IIIT Allahabad</p>
        </div>
        <div className="subject-grid">
          {educationRecord.currentCoursework.map((course, i) => {
            const Icon = ICON_MAP[course.icon] || BookOpen;
            return (
              <m.article
                className="subject-card paper-card"
                key={course.name}
                whileHover={{ y: -4 }}
                transition={UI_SPRING}
              >
                <div className="subject-card-top">
                  <span className="subject-icon">
                    <Icon size={19} aria-hidden="true" />
                  </span>
                  <span className="subject-index">{String(i + 1).padStart(2, "0")}</span>
                </div>
                <span className="subject-kind">{course.semester}</span>
                <h3>{course.name}</h3>
                <p>{course.summary}</p>
              </m.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function getLevelClass(level) {
  const normalized = level.toLowerCase();
  if (normalized.includes("learning") || normalized.includes("in progress")) return "level-learning";
  if (normalized.includes("intermediate") || normalized.includes("project")) return "level-mid";
  return "level-base";
}

function Skills() {
  return (
    <section className="content-section skills-section paper-grid" id="skills">
      <SectionTitle
        eyebrow="TECHNICAL SKILLS"
        description="Grouped honestly by category and current comfort level—no inflated expert ratings or made-up percentages."
      >
        Tools &amp; fundamentals.
      </SectionTitle>

      <div className="skills-legend" aria-label="Skill level legend">
        <span className="skill-badge level-mid">Intermediate / Project use</span>
        <span className="skill-badge level-base">Coursework / Foundations</span>
        <span className="skill-badge level-learning">Learning / In progress</span>
      </div>

      <div className="skills-grid">
        {skillCategories.map((group, i) => {
          const Icon = ICON_MAP[group.icon] || Code2;
          return (
            <m.article
              className="skill-card paper-card"
              key={group.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ ...PAGE_SPRING, delay: i * 0.04 }}
            >
              <div className="skill-card-heading">
                <span className="skill-icon">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <span className="skill-index">{group.index}</span>
              </div>
              <p className="skill-cat-label">{group.category}</p>
              <p className="skill-cat-summary">{group.summary}</p>
              <ul className="skill-items-list">
                {group.skills.map((skill) => (
                  <li key={skill.name}>
                    <span className="skill-item-name">{skill.name}</span>
                    <span className={`skill-badge ${getLevelClass(skill.level)}`}>
                      {skill.level}
                    </span>
                  </li>
                ))}
              </ul>
            </m.article>
          );
        })}
      </div>
    </section>
  );
}

function Experience() {
  const validProfiles = codingProfiles.filter((item) => isValidHttpUrl(item.url));

  return (
    <section className="content-section experience-section" id="experience">
      <SectionTitle
        eyebrow="MILESTONES & PROFILES"
        description="Verified academic achievements, competitive programming profiles, and engineering work."
      >
        Achievements &amp; coding profiles.
      </SectionTitle>

      <div className="experience-subsection">
        <div className="subsection-header">
          <Award size={18} aria-hidden="true" />
          <h3>Verified Achievements</h3>
        </div>
        <div className="achievements-grid">
          {verifiedAchievements.map((item) => (
            <article className="achievement-card paper-card" key={item.title}>
              <div className="achievement-top">
                <span className="subject-kind">{item.badge}</span>
                <strong className="achievement-value">{item.value}</strong>
              </div>
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </div>

      {validProfiles.length > 0 && (
        <div className="experience-subsection">
          <div className="subsection-header">
            <Terminal size={18} aria-hidden="true" />
            <h3>Problem Solving Profiles</h3>
          </div>
          <div className="coding-profiles-grid">
            {validProfiles.map((item) => (
              <m.a
                key={item.platform}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="coding-profile-card paper-card"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={TAP_SPRING}
              >
                <div className="coding-profile-main">
                  <span className="coding-profile-icon" aria-hidden="true">
                    <Code2 size={17} />
                  </span>
                  <div>
                    <strong>{item.platform}</strong>
                    <small>{item.handle || item.url}</small>
                  </div>
                </div>
                <ArrowUpRight size={16} aria-hidden="true" />
              </m.a>
            ))}
          </div>
        </div>
      )}

      {experiences.length > 0 && (
        <div className="experience-subsection">
          <div className="subsection-header">
            <Briefcase size={18} aria-hidden="true" />
            <h3>Experience &amp; Hackathons</h3>
          </div>
          <div className="achievements-grid">
            {experiences.map((item) => (
              <article className="achievement-card paper-card" key={item.id || item.role}>
                <div className="achievement-top">
                  <span className="subject-kind">{item.type}</span>
                  <span className="resume-date">{item.period}</span>
                </div>
                <h4>{item.role}</h4>
                <p className="experience-org">{item.organization}</p>
                <p>{item.summary}</p>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}

function Journey() {
  return (
    <section className="content-section journey-section paper-grid" id="journey">
      <SectionTitle
        eyebrow="ACADEMIC JOURNEY & FOCUS"
        description="Semester-by-semester progression at IIIT Allahabad, plus what I’m prioritizing right now."
      >
        Still learning.
        <br />
        Still building.
      </SectionTitle>
      <div className="timeline">
        {journeyTimeline.map((entry) => (
          <article className="timeline-item" key={entry.date}>
            <div className="timeline-date-col">
              <span className={`timeline-date date-${entry.tone}`}>{entry.date}</span>
              <small className="timeline-range">{entry.dateRange}</small>
            </div>
            <div className="timeline-card paper-card">
              <h3>{entry.title}</h3>
              <p>{entry.text}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="journey-now-panel paper-card" aria-label="Current focus">
        <div className="now-heading">
          <span className="now-indicator" aria-hidden="true" />
          <p className="section-eyebrow">CURRENTLY FOCUSED ON</p>
          <span className="now-label">SEMESTER 4 · ACTIVE</span>
        </div>
        <div className="now-focus-grid">
          {nowItems.map((item) => (
            <article key={item.label}>
              <span>{item.label}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function LifeGallery({ onOpenPhoto }) {
  const shouldReduceMotion = useReducedMotion();
  const [canHover, setCanHover] = useState(true);

  useEffect(() => {
    const hoverQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const updateHover = () => setCanHover(hoverQuery.matches);
    updateHover();
    hoverQuery.addEventListener("change", updateHover);
    return () => hoverQuery.removeEventListener("change", updateHover);
  }, []);

  return (
    <section className="content-section life-section paper-grid" id="life">
      <SectionTitle
        eyebrow="PERSONAL LIFE & GALLERY"
        description="Between lectures, code, and problem sets—a few candid frames worth keeping. Click any photo to view larger."
      >
        Life, in little frames.
      </SectionTitle>

      <div className="life-gallery">
        {galleryMoments.map((moment, index) => (
          <m.button
            type="button"
            className={`life-card life-card-${moment.shape}`}
            key={moment.src}
            onClick={() => onOpenPhoto(index)}
            variants={LIFE_CARD_VARIANTS}
            initial={shouldReduceMotion ? false : "rest"}
            animate={shouldReduceMotion ? undefined : "rest"}
            whileHover={!shouldReduceMotion && canHover ? "hover" : undefined}
            whileTap={shouldReduceMotion ? undefined : "tap"}
            aria-label={`Open photo: ${moment.label} — ${moment.note}`}
          >
            <span className="life-tape" aria-hidden="true" />
            <div className="life-image-wrap">
              <m.img
                src={moment.src}
                alt={moment.alt}
                width={moment.width}
                height={moment.height}
                loading="lazy"
                decoding="async"
                style={{ objectPosition: moment.objectPosition }}
                variants={LIFE_IMAGE_VARIANTS}
              />
              <span className="life-zoom-hint" aria-hidden="true">
                <Expand size={14} />
              </span>
            </div>
            <div className="life-caption">
              <span className="life-card-label">{moment.label}</span>
              <span className="life-card-note">{moment.note}</span>
              <span className="life-card-number">0{index + 1}</span>
            </div>
          </m.button>
        ))}
      </div>

      <p className="life-footnote handwritten">
        Nothing staged, just real days along the way. <span>✦</span>
      </p>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <a className="wordmark" href="#home" aria-label="Back to top">
          {profile.shortMark}
          <span>.</span>
        </a>
        <p>Still learning. Still building. Still exploring.</p>
        <a className="back-top" href="#home">
          ↑ back to top
        </a>
      </div>
      <div className="footer-bottom">
        <span>
          Designed &amp; built by {profile.name} © {new Date().getFullYear()}.
        </span>
        <span>
          {profile.institution} · {profile.location}
        </span>
      </div>
    </footer>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  });
  const [selectedProject, setSelectedProject] = useState(null);
  const [modalOriginY, setModalOriginY] = useState(18);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const handleSelectProject = (project, triggerEl) => {
    if (triggerEl && typeof window !== "undefined") {
      const rect = triggerEl.getBoundingClientRect();
      const centerY = rect.top + rect.height / 2;
      const delta = (centerY - window.innerHeight / 2) * 0.08;
      setModalOriginY(Math.round(Math.max(-28, Math.min(28, delta))));
    } else {
      setModalOriginY(18);
    }
    setSelectedProject(project);
  };

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", theme === "dark" ? "#1b1a18" : "#f8f5eb");
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      /* Session theme still works if storage is blocked. */
    }
  }, [theme]);

  const toggleTheme = () => setTheme((current) => (current === "dark" ? "light" : "dark"));

  return (
    <LazyMotion features={domMax}>
      <MotionConfig reducedMotion="user">
        <Navbar theme={theme} onToggleTheme={toggleTheme} />
        <main id="main">
          <Hero />
          <About />
          <Projects onSelectProject={handleSelectProject} />
          <Education />
          <Skills />
          <Experience />
          <Journey />
          <ResumeSection />
          <LifeGallery onOpenPhoto={setLightboxIndex} />
          <ContactSection />
        </main>
        <Footer />

        <ProjectModal
          project={selectedProject}
          originOffsetY={modalOriginY}
          onClose={() => setSelectedProject(null)}
        />
        <Lightbox
          moments={galleryMoments}
          activeIndex={lightboxIndex}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      </MotionConfig>
    </LazyMotion>
  );
}
