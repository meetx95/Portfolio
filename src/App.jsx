import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDown,
  ArrowDownRight,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  Code2,
  Sparkles,
  ExternalLink,
  FlameIcon,
} from "lucide-react";
// import { FaCode } from "react-icons/fa";
import { profile, skills, projects, education } from "./data";
import RevealText from "./components/RevealText";

const navItems = [
  ["About", "#about"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Journey", "#journey"],
  ["Contact", "#contact"],
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
  },
};

function SectionHeading({ eyebrow, title, number }) {
  return (
    <motion.div
      className="section-heading"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
    >
      <div className="eyebrow">
        <span>{number}</span>
        <i />
        {eyebrow}
      </div>
      <h2>{title}</h2>
    </motion.div>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = ["home", ...navItems.map(([, href]) => href.slice(1))];
    const updateActive = () => {
      const marker = window.scrollY + 150;
      let current = "home";
      sections.forEach((id) => {
        const section = document.getElementById(id);
        if (section && section.offsetTop <= marker) current = id;
      });
      setActive(current);
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive);
    window.addEventListener("keydown", closeOnEscape);
    updateActive();
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, []);

  const closeMenu = () => setOpen(false);

  return (
    <header className={`site-header ${open ? "menu-open" : ""}`}>
      <nav className="nav shell" aria-label="Main navigation">
        <a
          className="brand"
          href="#home"
          onClick={closeMenu}
          aria-label="Go to home"
        >
          <span className="brand-mark">
            <b>{"</>"}</b>
          </span>
          <span>
            Meet<span className="brand-dot">.</span>
          </span>
        </a>

        <button
          className="menu-toggle"
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          aria-controls="primary-navigation"
        >
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={open ? "close" : "menu"}
              initial={{ opacity: 0, rotate: -35, scale: 0.7 }}
              animate={{ opacity: 1, rotate: 0, scale: 1 }}
              exit={{ opacity: 0, rotate: 35, scale: 0.7 }}
              transition={{ duration: 0.16 }}
              className="menu-icon-wrap"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </motion.span>
          </AnimatePresence>
        </button>

        <div
          id="primary-navigation"
          className={`nav-links ${open ? "is-open" : ""}`}
        >
          {navItems.map(([label, href]) => {
            const sectionId = href.slice(1);
            return (
              <a
                key={label}
                href={href}
                className={active === sectionId ? "active" : ""}
                aria-current={active === sectionId ? "location" : undefined}
                onClick={closeMenu}
              >
                {label}
              </a>
            );
          })}
          <a className="nav-contact" href="#contact" onClick={closeMenu}>
            Let's talk <ArrowUpRight size={15} />
          </a>
        </div>
      </nav>
      {open && (
        <button
          className="nav-backdrop"
          aria-label="Close navigation menu"
          onClick={closeMenu}
        />
      )}
    </header>
  );
}

function Hero() {
  return (
    <section className="hero shell" id="home">
      <div className="hero-grid">
        <div className="hero-copy">
          <motion.div
            className="availability"
            initial={{ opacity: 0, x: -15 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <span className="status-dot" /> OPEN TO INTERNSHIP OPPORTUNITIES
          </motion.div>
          <motion.p
            className="hero-kicker"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
          >
            HELLO, I'M {profile.name.toUpperCase()}
          </motion.p>
          <motion.h1
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ delay: 0.12 }}
          >
            Turning ideas
            <br />
            into <span className="gradient-text">Digital</span>
            <br />
            <span className="outline-text">experiences.</span>
          </motion.h1>
          <motion.p
            className="hero-description"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ delay: 0.25 }}
          >
            {profile.intro}
          </motion.p>
          <motion.div
            className="hero-actions"
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ delay: 0.35 }}
          >
            <a className="button button-primary" href="#projects">
              Explore my work <ArrowUpRight size={17} />
            </a>
            <a className="button button-ghost" href="/resume.pdf" download>
              Download CV <ArrowDown size={16} />
            </a>
          </motion.div>
          <motion.div
            className="hero-socials"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65 }}
          >
            <span>FIND ME ON</span>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github size={18} />
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin size={18} />
            </a>
            <a href={`mailto:${profile.email}`} aria-label="Email">
              <Mail size={18} />
            </a>
          </motion.div>
        </div>
        <motion.div
          className="hero-art"
          initial={{ opacity: 0, scale: 0.86, rotate: 5 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.25 }}
        >
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-glow" />
          <div className="code-card">
            <div className="code-top">
              <div>
                <i />
                <i />
                <i />
              </div>
              <span>developer.js</span>
              <Code2 size={15} />
            </div>
            <div className="code-lines">
              <p>
                <span className="code-purple">const</span> developer = {"{"}
              </p>  
              <p className="indent">
                <span className="code-blue">name</span>:{" "}
                <span className="code-green">'{profile.name}'</span>,
              </p>
              <p className="indent">
                <span className="code-blue">role</span>:{" "}
                <span className="code-green">'{profile.role}'</span>,
              </p>
              <p className="indent">
                <span className="code-blue">passion</span>:{" "}
                <span className="code-green">'building'</span>,
              </p>
              <p className="indent">
                <span className="code-blue">coffee</span>:{" "}
                <span className="code-orange">true</span>
              </p>
              <p>{"};"}</p>
              <p className="code-comment">// still learning...</p>
            </div>
            <div className="code-card-footer">
              <span className="status-dot" /> AVAILABLE FOR NEW IDEAS
            </div>
          </div>
          <div className="floating-chip chip-top">
            <Sparkles size={15} /> Create Something
          </div>
          <div className="floating-chip chip-bottom">
            <span className="chip-bracket">{"</>"}</span> Building with code
          </div>
          <div className="hero-stamp">
            MAKE
            <br />
            IT
            <br />
            <b>MATTER</b>
          </div>
        </motion.div>
      </div>
      <a className="scroll-cue" href="#about">
        <span>SCROLL TO EXPLORE</span>
        <ArrowDown size={15} />
      </a>
    </section>
  );
}

function About() {
  return (
    <section className="section shell" id="about">
      <SectionHeading
        number="01"
        eyebrow="A LITTLE ABOUT ME"
        title={
          <>
            Curious by nature.
            <br />
            <span className="muted-heading">Developer by choice.</span>
          </>
        }
      />
      <div className="about-grid">
        <motion.div
          className="about-main"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <RevealText>
            <p className="big-copy">
              I enjoy creating things for the web from thoughtful interfaces
              to practical applications.
            </p>
          </RevealText>
          <RevealText delay={0.12}>
            <p className="body-copy">{profile.about}</p>
          </RevealText>
          <a className="text-link" href={`mailto:${profile.email}`}>
            Let's connect <ArrowUpRight size={16} />
          </a>
        </motion.div>
        <motion.div
          className="about-note"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <div className="note-icon">
            <Code2 size={25} />
          </div>
          <span className="note-label">CURRENT FOCUS</span>
          <h3>
            Learning.
            <br />
            Building.
            <br />
            <em>Improving.</em>
          </h3>
          <p>One project, one concept, and one better version at a time.</p>
          <div className="note-bottom">
            <span>{profile.location}</span>
            <span>INDIA · {new Date().getFullYear()}</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <div className="shell">
        <SectionHeading
          number="02"
          eyebrow="MY TOOLKIT"
          title={
            <>
              Tools I use to
              <br />
              <span className="muted-heading">bring ideas to life.</span>
            </>
          }
        />
        <div className="skills-grid">
          {skills.map((skill, index) => (
            <motion.div
              className="skill-card"
              key={skill.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.055 }}
            >
              <span className="skill-index">0{index + 1}</span>
              <RevealText delay={index * 0.045}>
                <h3>{skill.name}</h3>
              </RevealText>
              <span className="skill-level">{skill.level}</span>
              <ArrowUpRight className="skill-arrow" size={17} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section shell" id="projects">
      <SectionHeading
        number="03"
        eyebrow="SELECTED WORK"
        title={
          <>
            A few things I've
            <br />
            <span className="muted-heading">worked on.</span>
          </>
        }
      />
      <div className="projects-list">
        {projects.map((project, index) => (
          <motion.article
            className={`project-card accent-${project.accent}`}
            key={project.number}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
          >
            <div className="project-visual">
              <span className="project-number">{project.number} / 03</span>
              <div className="project-visual-mark">
                {index === 0 ? (
                  <span className="music-mark">♫</span>
                ) : index === 1 ? (
                  <span className="book-mark">Aa</span>
                ) : (
                  <span className="web-mark">{"{ }"}</span>
                )}
              </div>
              <span className="project-visual-caption">PERSONAL PROJECT</span>
            </div>
            <div className="project-info">
              <span className="project-category">{project.category}</span>
              <RevealText>
                <h3>{project.title}</h3>
              </RevealText>
              <RevealText delay={0.12}>
                <p>{project.description}</p>
              </RevealText>
              <div className="tag-list">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <div className="project-links">
                <a href={project.github} target="_blank" rel="noreferrer">
                  <Github size={16} /> GitHub <ArrowUpRight size={14} />
                </a>
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noreferrer">
                    <ExternalLink size={15} /> Live demo
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section className="section journey-section" id="journey">
      <div className="shell">
        <SectionHeading
          number="04"
          eyebrow="THE JOURNEY SO FAR"
          title={
            <>
              Learning is a<br />
              <span className="muted-heading">work in progress.</span>
            </>
          }
        />
        <div className="timeline">
          {education.map((item, index) => (
            <motion.div
              className="timeline-item"
              key={item.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.12 }}
            >
              <div className="timeline-marker" />
              <div className="timeline-content">
                <span className="timeline-period">{item.period}</span>
                <RevealText>
                  <h3>{item.title}</h3>
                </RevealText>
                <RevealText delay={0.1}>
                  <h4>{item.place}</h4>
                </RevealText>
                <RevealText delay={0.18}>
                  <p>{item.detail}</p>
                </RevealText>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState("");
  const update = (event) =>
    setForm({ ...form, [event.target.name]: event.target.value });

  function submit(event) {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please complete all fields before sending.");
      return;
    }
    const subject = encodeURIComponent(`Portfolio enquiry from ${form.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setError("");
  }

  return (
    <section className="section contact-section" id="contact">
      <div className="shell">
        <SectionHeading
          number="05"
          eyebrow="HAVE A PROJECT IN MIND?"
          title={
            <>
              Let's make
              <br />
              <span className="gradient-text">something good.</span>
            </>
          }
        />
        <div className="contact-grid">
          <div className="contact-copy">
            <RevealText>
              <p>
                Have an opportunity, idea, or just want to say hello? My inbox
                is always open.
              </p>
            </RevealText>
            <a className="contact-email" href={`mailto:${profile.email}`}>
              {profile.email} <ArrowUpRight size={18} />
            </a>
            <div className="contact-socials">
              <a href={profile.github} target="_blank" rel="noreferrer">
                <Github size={18} /> GitHub
              </a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">
                <Linkedin size={18} /> LinkedIn
              </a>
            </div>
          </div>
          <form className="contact-form" onSubmit={submit}>
            <label>
              Your name
              <input
                name="name"
                value={form.name}
                onChange={update}
                placeholder="What should I call you?"
              />
            </label>
            <label>
              Email address
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={update}
                placeholder="you@example.com"
              />
            </label>
            <label>
              Your message
              <textarea
                name="message"
                rows="4"
                value={form.message}
                onChange={update}
                placeholder="Tell me a little about it..."
              />
            </label>
            {error && (
              <p className="form-error" role="alert">
                {error}
              </p>
            )}
            <button
              className="button button-primary submit-button"
              type="submit"
            >
              Send message <ArrowUpRight size={17} />
            </button>
            <span className="form-hint">
              This opens your email app with the message ready to send.
            </span>
          </form>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer shell">
      <a className="brand" href="#home">
        <span className="brand-mark">M.</span>
        <span>
          meet<span className="brand-dot">_</span>
        </span>
      </a>
      <span>DESIGNED & BUILT WITH CURIOSITY.</span>
      <a href="#home" className="back-top">
        BACK TO TOP <ArrowUpRight size={14} />
      </a>
      <span className="copyright">
        © {new Date().getFullYear()} {profile.name}
      </span>
    </footer>
  );
}

export default function App() {
  return (
    <div className="app">
      <div className="background-grid" />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
