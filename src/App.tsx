import { Suspense, lazy, useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  BriefcaseBusiness,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Sparkles,
} from "lucide-react";
import { SECTION_WAYPOINTS } from "./components/3d/ScrollCameraRig";
import { ContactForm } from "./components/ui/ContactForm";
import { MetricPill } from "./components/ui/MetricPill";
import { Section } from "./components/ui/Section";
import { SplineToolbar } from "./components/ui/SplineToolbar";
import { TypingRole } from "./components/ui/TypingRole";
import { resumeData } from "./data/resumeData";

gsap.registerPlugin(ScrollTrigger);

const PortfolioCanvas = lazy(() =>
  import("./components/3d/PortfolioCanvas").then((module) => ({ default: module.PortfolioCanvas })),
);

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

function App() {
  const [splineUrl, setSplineUrl] = useState<string>("");
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [activeSectionIndex, setActiveSectionIndex] = useState<number>(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
        gsap.fromTo(
          element,
          { opacity: 0, y: 36 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: element,
              start: "top 82%",
            },
          },
        );
      });
    });

    return () => ctx.revert();
  }, []);

  const handleSectionChange = useCallback((sectionId: string, index: number) => {
    setActiveSection(sectionId);
    setActiveSectionIndex(index);
  }, []);

  const handleJumpToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    } else {
      const idx = SECTION_WAYPOINTS.findIndex((w) => w.id === sectionId);
      if (idx !== -1) {
        const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        const targetY = (idx / (SECTION_WAYPOINTS.length - 1)) * docHeight;
        window.scrollTo({ top: targetY, behavior: "smooth" });
      }
    }
  };

  const handleResetCamera = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main>
      <Suspense fallback={<div className="canvas-fallback" />}>
        <PortfolioCanvas splineUrl={splineUrl} onSectionChange={handleSectionChange} />
      </Suspense>

      <SplineToolbar
        activeSection={activeSection}
        activeSectionIndex={activeSectionIndex}
        splineUrl={splineUrl}
        onSplineUrlChange={setSplineUrl}
        onJumpToSection={handleJumpToSection}
        onResetCamera={handleResetCamera}
      />

      <div className="noise-layer" />
      <nav className="top-nav">
        <a href="#hero" className="brand-mark" aria-label="Amit Kumar home">
          AK
        </a>
        <div className="nav-links">
          <a href="#about" className={activeSection === "about" ? "active-link" : ""}>
            About
          </a>
          <a href="#skills" className={activeSection === "skills" ? "active-link" : ""}>
            Skills
          </a>
          <a href="#experience" className={activeSection === "experience" ? "active-link" : ""}>
            Experience
          </a>
          <a href="#projects" className={activeSection === "projects" ? "active-link" : ""}>
            Projects
          </a>
          <a href="#contact" className={activeSection === "contact" ? "active-link" : ""}>
            Contact
          </a>
        </div>
      </nav>

      <section id="hero" className="hero-section">
        <motion.div
          initial="hidden"
          animate="visible"
          transition={{ staggerChildren: 0.12 }}
          className="hero-content"
        >
          <motion.p variants={fadeUp} className="eyebrow-line">
            <Sparkles size={16} />
            {resumeData.location}
          </motion.p>
          <motion.h1 variants={fadeUp}>{resumeData.fullName}</motion.h1>
          <motion.div variants={fadeUp} className="role-line">
            <TypingRole roles={resumeData.roles} />
          </motion.div>
          <motion.p variants={fadeUp} className="hero-copy">
            {resumeData.summary}
          </motion.p>
          <motion.div variants={fadeUp} className="hero-actions">
            <a className="primary-button" href="#projects">
              View Work
              <ArrowUpRight size={18} />
            </a>
            <a className="secondary-button" href={`mailto:${resumeData.contact.email}`}>
              Contact
              <Mail size={18} />
            </a>
          </motion.div>
          <motion.div variants={fadeUp} className="metrics-row">
            <MetricPill value="3 yrs" label="Frontend engineering" />
            <MetricPill value="40+" label="Shared UI components" />
            <MetricPill value="90+" label="Lighthouse scores" />
          </motion.div>
        </motion.div>
      </section>

      <Section id="about" eyebrow="About" title="Architecture-minded frontend engineer">
        <div className="about-grid reveal">
          <div className="glass-panel about-copy">
            <p>{resumeData.summary}</p>
            <div className="contact-strip">
              <span>
                <Mail size={16} />
                {resumeData.contact.email}
              </span>
              <span>
                <Phone size={16} />
                {resumeData.contact.phone}
              </span>
              <span>
                <MapPin size={16} />
                {resumeData.location}
              </span>
            </div>
          </div>
          <div className="strength-grid">
            {resumeData.strengths.map((strength) => (
              <div className="strength-card glass-panel" key={strength}>
                {strength}
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section id="skills" eyebrow="Skills" title="Production-ready stack">
        <div className="skills-grid reveal">
          {resumeData.skills.map((group) => (
            <article className="skill-card glass-panel" key={group.category}>
              <h3>{group.category}</h3>
              <div>
                {group.items.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="experience" eyebrow="Timeline" title="Impact across SaaS and consumer platforms">
        <div className="timeline reveal">
          {resumeData.experience.map((item) => (
            <article className="timeline-item" key={`${item.company}-${item.role}`}>
              <div className="timeline-dot">
                <BriefcaseBusiness size={18} />
              </div>
              <div className="glass-panel timeline-card">
                <p className="timeline-period">{item.period}</p>
                <h3>{item.role}</h3>
                <p className="company-line">
                  {item.company} - {item.context} | {item.location}
                </p>
                <ul>
                  {item.achievements.map((achievement) => (
                    <li key={achievement}>{achievement}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <Section id="projects" eyebrow="Featured Work" title="Projects and product stories">
        <div className="projects-grid reveal">
          {resumeData.projects.map((project) => (
            <article className="project-card glass-panel" key={project.name}>
              <div>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <p className="project-impact">{project.impact}</p>
              </div>
              <div className="tech-stack">
                {project.stack.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
              {project.links.live && project.links.live.startsWith("http") && (
                <div className="project-links">
                  <a href={project.links.live} target="_blank" rel="noreferrer">
                    {project.links.live.includes("springer") ? "Springer Paper" : "Live Demo"}
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              )}
            </article>
          ))}
        </div>
      </Section>

      <Section id="contact" eyebrow="Contact" title="Build something fast, resilient and polished">
        <div className="contact-grid reveal">
          <div className="glass-panel contact-card">
            <h3>{resumeData.fullName}</h3>
            <p>{resumeData.title}</p>
            <div className="quick-links">
              <a href={resumeData.contact.github} target="_blank" rel="noreferrer">
                <Github size={18} />
                GitHub
              </a>
              <a href={resumeData.contact.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={18} />
                LinkedIn
              </a>
              <a href={`mailto:${resumeData.contact.email}`}>
                <Mail size={18} />
                Email
              </a>
            </div>
          </div>
          <ContactForm />
        </div>
      </Section>
    </main>
  );
}

export default App;
