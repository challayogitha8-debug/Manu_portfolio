import { useEffect, useState, type FormEvent } from "react";
import {
  ArrowDown,
  ArrowDownToLine,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  BarChart3,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Code2,
  CodeXml,
  Compass,
  ExternalLink,
  Globe2,
  GraduationCap,
  Heart,
  Lightbulb,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  MousePointer2,
  Navigation,
  Network,
  Puzzle,
  Send,
  ShieldPlus,
  Sparkles,
  Sun,
  Users,
  X,
  type LucideIcon,
} from "lucide-react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";

type Theme = "light" | "dark";
type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

const navigation = [
  ["About", "#about"],
  ["Education", "#education"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Journey", "#journey"],
  ["Contact", "#contact"],
];

const roles = [
  "Python Developer",
  "Data Science Enthusiast",
  "Frontend Developer",
  "Technology Explorer",
];

const skillGroups: {
  title: string;
  icon: LucideIcon;
  skills: { name: string; level: number; color: string }[];
}[] = [
  {
    title: "Programming",
    icon: Code2,
    skills: [
      { name: "Python", level: 78, color: "lilac" },
      { name: "MySQL", level: 68, color: "pink" },
    ],
  },
  {
    title: "Data & productivity",
    icon: BarChart3,
    skills: [
      { name: "Excel", level: 76, color: "mint" },
      { name: "Power BI", level: 66, color: "peach" },
      { name: "Jupyter Notebook", level: 73, color: "blue" },
    ],
  },
  {
    title: "Development tools",
    icon: CodeXml,
    skills: [
      { name: "GitHub", level: 71, color: "pink" },
      { name: "Visual Studio Code", level: 82, color: "blue" },
    ],
  },
  {
    title: "Technologies",
    icon: Network,
    skills: [
      { name: "Flutter", level: 67, color: "mint" },
      { name: "Firebase", level: 63, color: "peach" },
    ],
  },
];

const education = [
  {
    period: "2024 — 2028",
    degree: "B.Tech · CSE–DS",
    school: "Annamacharya Institute of Technology and Sciences",
    location: "Tirupati",
    score: "8.9 GPA",
    current: true,
  },
  {
    period: "2022 — 2024",
    degree: "Intermediate",
    school: "Nucleus",
    location: "Nandyal",
    score: "9.2 GPA",
    current: false,
  },
  {
    period: "2022",
    degree: "Secondary School Certificate",
    school: "Nehru School",
    location: "",
    score: "9.7 GPA",
    current: false,
  },
];

const activities: { title: string; subtitle: string; icon: LucideIcon }[] = [
  {
    title: "National Level Hackathon",
    subtitle: "Hackathon participant",
    icon: Sparkles,
  },
  {
    title: "Internal Hackathon",
    subtitle: "Siddhartha College, Pottor",
    icon: Lightbulb,
  },
  {
    title: "Replicode Hackathon",
    subtitle: "Frontend development",
    icon: CodeXml,
  },
  {
    title: "College Events",
    subtitle: "Participation & collaboration",
    icon: Users,
  },
];

const coreSkills = [
  "Problem solving",
  "Logical thinking",
  "Teamwork",
  "Communication",
  "Adaptability",
  "Collaboration",
];

function Reveal({ children, className = "", delay = 0 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 24 }}
      animate={inView || reduceMotion ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.65, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

function SectionHeading({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {children && <p>{children}</p>}
    </div>
  );
}

function Portrait() {
  return (
    <div className="portrait-scene" aria-label="Manogna's avatar">
      <motion.div
        className="orbit orbit-one"
        animate={{ rotate: 360 }}
        transition={{ duration: 34, repeat: Infinity, ease: "linear" }}
      >
        <span className="orbit-dot" />
      </motion.div>
      <motion.div
        className="orbit orbit-two"
        animate={{ rotate: -360 }}
        transition={{ duration: 46, repeat: Infinity, ease: "linear" }}
      >
        <span className="orbit-star">✳</span>
      </motion.div>
      <motion.div
        className="portrait-halo"
        animate={{ scale: [1, 1.035, 1] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="portrait-card">
        <img
          className="portrait-photo"
          src={`${import.meta.env.BASE_URL}manogna-avatar.png`}
          alt="Illustrated portrait of Manogna with a laptop and backpack"
        />
      </div>
      <motion.div
        className="floating-note note-code"
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
      >
        <Code2 size={17} /> <span>always learning</span>
      </motion.div>
      <motion.div
        className="floating-note note-heart"
        animate={{ y: [0, 7, 0], rotate: [0, 6, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
      >
        <Heart size={16} fill="currentColor" />
      </motion.div>
    </div>
  );
}

function App() {
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      return localStorage.getItem("manogna-theme") === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  });
  const [menuOpen, setMenuOpen] = useState(false);
  const [showTop, setShowTop] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [typedRole, setTypedRole] = useState("");
  const [deletingRole, setDeletingRole] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("manogna-theme", theme);
    } catch {
      // The selected theme still works when storage is unavailable.
    }
  }, [theme]);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 560);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    const currentRole = roles[roleIndex];
    const delay = !deletingRole && typedRole === currentRole
      ? 1300
      : deletingRole
        ? 38
        : 82;
    const timer = window.setTimeout(() => {
      if (!deletingRole && typedRole === currentRole) {
        setDeletingRole(true);
      } else if (deletingRole && typedRole.length === 0) {
        setDeletingRole(false);
        setRoleIndex((index) => (index + 1) % roles.length);
      } else {
        setTypedRole(currentRole.slice(0, typedRole.length + (deletingRole ? -1 : 1)));
      }
    }, delay);
    return () => window.clearTimeout(timer);
  }, [deletingRole, roleIndex, typedRole]);

  const handleContactSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();
    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);
    window.location.href = `mailto:manognamanu615@gmail.com?subject=${subject}&body=${body}`;
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("manognamanu615@gmail.com");
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 1800);
    } catch {
      window.location.href = "mailto:manognamanu615@gmail.com";
    }
  };

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Manogna Narapureddy home">
          <span className="brand-mark">M<span>.</span></span>
          <span className="brand-name">manogna<span>narapureddy</span></span>
        </a>
        <nav className={`main-nav ${menuOpen ? "nav-open" : ""}`} aria-label="Main navigation">
          {navigation.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a className="nav-connect" href="#contact" onClick={() => setMenuOpen(false)}>
            Let&apos;s talk <ArrowUpRight size={14} />
          </a>
        </nav>
        <div className="header-actions">
          <button
            className="theme-toggle icon-button"
            type="button"
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            onClick={() => setTheme(theme === "light" ? "dark" : "light")}
          >
            {theme === "light" ? <Moon size={18} /> : <Sun size={18} />}
          </button>
          <button
            className="menu-toggle icon-button"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      <main id="main">
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <motion.div
              className="availability-pill"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="live-dot" /> B.TECH STUDENT · TIRUPATI, INDIA
            </motion.div>
            <motion.p
              className="hero-greeting"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 }}
            >
              Hello, I&apos;m
            </motion.p>
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.75 }}
            >
              Manogna
              <br />
              <span>Narapureddy.</span>
            </motion.h1>
            <div className="hero-role" aria-label={`I'm a ${roles[roleIndex]}`}>
              <span className="role-prefix" aria-hidden="true">I&apos;m a</span>
              <motion.span
                key={roleIndex}
                className="role-value"
                aria-hidden="true"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                {typedRole}
              </motion.span>
              <span className="sr-only">I&apos;m a {roles[roleIndex]}</span>
            </div>
            <p className="hero-intro">
              Computer Science &amp; Data Science undergraduate drawn to thoughtful
              technology, meaningful problem-solving, and ideas that make a practical difference.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href={`${import.meta.env.BASE_URL}resume.pdf`} download>
                <ArrowDownToLine size={17} /> Download résumé
              </a>
              <a className="button button-secondary" href="#contact">
                Let&apos;s connect <ArrowUpRight size={17} />
              </a>
            </div>
            <div className="hero-socials" aria-label="Social profiles">
              <span>FIND ME ON</span>
              <a href="https://linkedin.com/in/Manogna-Narapureddy" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                <Linkedin size={17} />
              </a>
              <a href="mailto:manognamanu615@gmail.com" aria-label="Email">
                <Mail size={17} />
              </a>
              <i />
              <span className="scroll-cue"><ArrowDown size={14} /> SCROLL TO EXPLORE</span>
            </div>
          </div>
          <div className="hero-visual">
            <Portrait />
            <div className="hero-index"><span>01</span> / 06</div>
          </div>
          <div className="hero-decoration decor-a" />
          <div className="hero-decoration decor-b" />
        </section>

        <section className="intro-strip" aria-label="Personal motto">
          <div className="section-wrap strip-content">
            <span className="strip-label"><Sparkles size={15} /> A LITTLE ABOUT MY APPROACH</span>
            <p>Curiosity is where good questions begin. <em>Building is where they lead.</em></p>
            <a href="#about" aria-label="Read about Manogna"><ArrowDown size={18} /></a>
          </div>
        </section>

        <section className="content-section section-wrap about-section" id="about">
          <Reveal className="about-aside">
            <span className="eyebrow">01 — A LITTLE INTRO</span>
            <div className="about-stamp"><span>MADE OF</span><strong>curiosity</strong><Sparkles size={17} /></div>
          </Reveal>
          <Reveal className="about-main" delay={0.1}>
            <SectionHeading eyebrow="ABOUT ME" title="Learning with purpose.">
              I&apos;m a Computer Science and Data Science undergraduate at AITS Tirupati who loves exploring
              how technology can solve everyday problems in thoughtful, practical ways.
            </SectionHeading>
            <p className="about-description">
              I enjoy approaching challenges with a problem-solving mindset, learning by doing, and
              turning new ideas into useful experiences. Hackathons and collaborative projects have
              helped me step beyond the classroom, experiment with different perspectives, and keep
              growing as a developer. There&apos;s always something new to discover—and that&apos;s my favourite part.
            </p>
            <div className="about-facts">
              <div><Compass size={17} /><span>Curious explorer</span></div>
              <div><Puzzle size={17} /><span>Practical problem-solver</span></div>
              <div><Users size={17} /><span>Collaborative teammate</span></div>
            </div>
          </Reveal>
        </section>

        <section className="content-section education-section" id="education">
          <div className="section-wrap">
            <Reveal>
              <SectionHeading eyebrow="02 — THE LEARNING PATH" title="Education, so far.">
                A growing foundation in computer science, data, and the ideas that connect them.
              </SectionHeading>
            </Reveal>
            <div className="education-timeline">
              {education.map((item, index) => (
                <Reveal key={item.degree} className="education-row" delay={index * 0.09}>
                  <div className="timeline-marker"><span>{String(index + 1).padStart(2, "0")}</span></div>
                  <article className={`education-card glass-card ${item.current ? "current-education" : ""}`}>
                    <div className="education-topline">
                      <span className="education-period">{item.period}</span>
                      {item.current && <span className="current-tag"><span className="live-dot" /> IN PROGRESS</span>}
                    </div>
                    <div className="education-main">
                      <div>
                        <h3>{item.degree}</h3>
                        <p>{item.school}{item.location && <span> · {item.location}</span>}</p>
                      </div>
                      <div className="gpa-badge"><GraduationCap size={16} /><span>{item.score}</span></div>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="content-section skills-section section-wrap" id="skills">
          <Reveal>
            <SectionHeading eyebrow="03 — MY TOOLKIT" title="Skills in progress.">
              The tools I&apos;m learning and exploring as I build my foundation.
            </SectionHeading>
          </Reveal>
          <div className="skills-grid">
            {skillGroups.map((group, index) => {
              const GroupIcon = group.icon;
              return (
                <Reveal key={group.title} delay={index * 0.08}>
                  <article className="skill-card glass-card">
                    <div className="skill-card-heading">
                      <span className={`skill-icon skill-icon-${index}`}><GroupIcon size={20} /></span>
                      <h3>{group.title}</h3>
                    </div>
                    <div className="skill-list">
                      {group.skills.map((skill, skillIndex) => (
                        <div className="skill-item" key={skill.name}>
                          <div className="skill-name"><span>{skill.name}</span><span className="skill-level-label">Learning</span></div>
                          <div className="skill-track">
                            <motion.span
                              className={`skill-progress progress-${skill.color}`}
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.level}%` }}
                              viewport={{ once: true, amount: 0.7 }}
                              transition={{ duration: 1.05, delay: skillIndex * 0.12 + 0.15, ease: "easeOut" }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
          <div className="skills-note"><Sparkles size={15} /> Animated skill bars are visual accents, not proficiency ratings.</div>
        </section>

        <section className="project-section" id="projects">
          <div className="section-wrap project-wrap">
            <Reveal className="project-heading">
              <span className="eyebrow">04 — SOMETHING I BUILT</span>
              <div className="project-title-line">
                <h2>Small idea.<br /><span>Real-world purpose.</span></h2>
                <span className="project-count">FEATURED PROJECT <strong>01</strong></span>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <article className="project-card">
                <div className="project-art">
                  <div className="map-grid" />
                  <div className="map-route route-one" />
                  <div className="map-route route-two" />
                  <div className="map-road road-one" />
                  <div className="map-road road-two" />
                  <div className="map-road road-three" />
                  <div className="map-pin pin-main"><Navigation size={22} fill="currentColor" /></div>
                  <div className="map-pin pin-hospital"><ShieldPlus size={19} /></div>
                  <div className="map-pin pin-police"><MapPin size={18} /></div>
                  <div className="map-label label-you"><span /> YOU ARE HERE</div>
                  <div className="map-service service-hospital"><span className="service-icon"><ShieldPlus size={14} /></span><span><b>Hospital</b><small>Nearby service</small></span><ArrowUpRight size={14} /></div>
                  <div className="map-service service-police"><span className="service-icon police-icon"><ShieldPlus size={14} /></span><span><b>Police station</b><small>Nearby service</small></span><ArrowUpRight size={14} /></div>
                  <div className="map-legend"><span /> LIVE LOCATION <i /> SERVICE AREA</div>
                  <div className="map-stamp">ER<span>F</span></div>
                </div>
                <div className="project-info">
                  <div className="project-kicker"><span className="project-status"><span className="live-dot" /> PROJECT SPOTLIGHT</span><span>LOCATION · DISCOVERY</span></div>
                  <h3>Emergency<br />Resource Finder</h3>
                  <p className="project-description">
                    A location-based application designed to help people quickly find nearby
                    emergency services, including hospitals and police stations.
                  </p>
                  <div className="project-features">
                    <span><Check size={15} /> GPS-based discovery</span>
                    <span><Check size={15} /> Nearby emergency services</span>
                    <span><Check size={15} /> Search &amp; filtering</span>
                    <span><Check size={15} /> Real-time location results</span>
                    <span><Check size={15} /> User-friendly interface</span>
                  </div>
                  <div className="project-takeaways">
                    <div><b>OBJECTIVE</b><span>Make essential services easier to find when time matters.</span></div>
                    <div><b>CONTRIBUTION</b><span>Focused on location-aware discovery, clear results, and an approachable interface.</span></div>
                    <div><b>LEARNING</b><span>Exploring how location features can support practical, people-first solutions.</span></div>
                  </div>
                  <div className="project-footer"><span>PROJECT OVERVIEW</span><span className="project-footer-line" /><ArrowRight size={17} /></div>
                </div>
              </article>
            </Reveal>
            <p className="project-note"><MousePointer2 size={14} /> A concept focused on making nearby emergency resources easier to discover.</p>
          </div>
        </section>

        <section className="content-section journey-section section-wrap" id="journey">
          <Reveal>
            <SectionHeading eyebrow="05 — PEOPLE, IDEAS & INITIATIVE" title="Growing beyond the classroom.">
              New perspectives come from showing up, getting involved, and learning together.
            </SectionHeading>
          </Reveal>
          <div className="journey-grid">
            <Reveal className="leadership-card glass-card">
              <div className="leadership-top">
                <span className="leadership-icon"><BriefcaseBusiness size={22} /></span>
                <span className="leadership-label">CAMPUS LEADERSHIP</span>
              </div>
              <h3>GFG Campus<br /><span>Mantri</span></h3>
              <p>
                A campus leadership role centred on encouraging technical awareness and
                student engagement—bringing people together through communication and coordination.
              </p>
              <div className="leadership-tags">
                <span><Users size={13} /> Student engagement</span>
                <span><Globe2 size={13} /> Technical awareness</span>
                <span><Network size={13} /> Coordination</span>
              </div>
              <div className="leadership-mark">GFG</div>
            </Reveal>
            <div className="activity-area">
              <div className="activity-heading"><span className="eyebrow">HACKATHONS &amp; ACTIVITIES</span><span>LEARN BY DOING ↗</span></div>
              <div className="activity-grid">
                {activities.map((activity, index) => {
                  const ActivityIcon = activity.icon;
                  return (
                    <Reveal key={activity.title} delay={index * 0.07}>
                      <article className="activity-card glass-card">
                        <div className={`activity-icon activity-${index}`}><ActivityIcon size={19} /></div>
                        <span className="activity-number">0{index + 1}</span>
                        <h3>{activity.title}</h3>
                        <p>{activity.subtitle}</p>
                        <div className="activity-arrow"><ArrowUpRight size={15} /></div>
                      </article>
                    </Reveal>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="core-section">
          <div className="section-wrap core-content">
            <Reveal className="core-heading">
              <span className="eyebrow">HOW I WORK</span>
              <h2>Good work starts<br />with good people.</h2>
              <p>The habits I bring to a challenge, a team, and the next thing I learn.</p>
            </Reveal>
            <Reveal className="core-pills" delay={0.12}>
              {coreSkills.map((skill, index) => (
                <motion.span
                  key={skill}
                  className={`core-pill core-${index}`}
                  whileHover={{ y: -4, rotate: index % 2 ? 1 : -1 }}
                  transition={{ type: "spring", stiffness: 280, damping: 16 }}
                >
                  {index === 0 && <Puzzle size={15} />}
                  {index === 1 && <Lightbulb size={15} />}
                  {index === 2 && <Users size={15} />}
                  {index === 3 && <Mail size={15} />}
                  {index === 4 && <Compass size={15} />}
                  {index === 5 && <Heart size={15} />}
                  {skill}
                </motion.span>
              ))}
              <div className="core-sparkle sparkle-one">✳</div>
              <div className="core-sparkle sparkle-two">✦</div>
            </Reveal>
          </div>
        </section>

        <section className="contact-section section-wrap" id="contact">
          <Reveal className="contact-copy">
            <span className="eyebrow">06 — YOUR TURN</span>
            <h2>Have an idea?<br /><span>Let&apos;s talk.</span></h2>
            <p>
              Open to conversations, learning opportunities, and thoughtful collaborations.
              Send me a note—I&apos;d love to hear what you&apos;re working on.
            </p>
            <button type="button" className="email-copy" onClick={copyEmail}>
              <span className="email-icon"><Mail size={18} /></span>
              <span><small>DROP ME A LINE</small><strong>manognamanu615@gmail.com</strong></span>
              <span className="copy-state">{emailCopied ? <Check size={16} /> : <ArrowUpRight size={16} />}</span>
            </button>
            <div className="contact-meta">
              <span><MapPin size={15} /> Tirupati, Andhra Pradesh</span>
              <a href="https://linkedin.com/in/Manogna-Narapureddy" target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn <ExternalLink size={12} /></a>
            </div>
          </Reveal>
          <Reveal className="contact-form-wrap" delay={0.12}>
            <div className="form-topline"><span>WRITE A MESSAGE</span><span><i /> SAY HELLO ANYTIME</span></div>
            <form className="contact-form" onSubmit={handleContactSubmit}>
              <label>
                <span>Your name</span>
                <input type="text" name="name" placeholder="How should I address you?" autoComplete="name" required />
              </label>
              <label>
                <span>Email address</span>
                <input type="email" name="email" placeholder="you@example.com" autoComplete="email" required />
              </label>
              <label>
                <span>Your message</span>
                <textarea name="message" rows={4} placeholder="Tell me a little about it..." required />
              </label>
              <button className="button button-primary send-button" type="submit">
                Send message <Send size={16} />
              </button>
              <p className="form-hint">Opens your email app with your message ready to send.</p>
            </form>
          </Reveal>
        </section>

        <footer className="site-footer">
          <div className="section-wrap footer-content">
            <a className="brand footer-brand" href="#home"><span className="brand-mark">M<span>.</span></span><span className="brand-name">manogna<span>narapureddy</span></span></a>
            <p>Made with curiosity <Heart size={13} fill="currentColor" /> in Tirupati.</p>
            <div className="footer-links">
              <a href="mailto:manognamanu615@gmail.com" aria-label="Email"><Mail size={16} /></a>
              <a href="https://linkedin.com/in/Manogna-Narapureddy" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={16} /></a>
              <span>© {new Date().getFullYear()} MANOGNA</span>
            </div>
          </div>
        </footer>
      </main>

      <button
        className={`back-to-top ${showTop ? "back-to-top-visible" : ""}`}
        type="button"
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <ArrowUp size={18} />
      </button>
      <a className="mobile-scroll-indicator" href="#about"><ChevronDown size={16} /> Scroll to explore</a>
    </div>
  );
}

export default App;
