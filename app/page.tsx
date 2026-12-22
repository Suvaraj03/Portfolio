import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Braces,
  BriefcaseBusiness,
  Code2,
  Cpu,
  Mail,
  MapPin,
  Menu,
  MonitorCog,
  Terminal,
  Workflow,
} from "lucide-react";
import { GithubIcon, LinkedinIcon, PhoneIcon } from "./components/BrandIcons";

const navigation = [
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Skills", "#skills"],
  ["Projects", "#projects"],
  ["Contact", "#contact"],
];

const skills = [
  { name: "C# / .NET", group: "Backend", icon: Braces },
  { name: "ASP.NET Core", group: "Backend", icon: Code2 },
  { name: "REST APIs", group: "Backend", icon: Workflow },
  { name: "Java / Springboot", group: "Backend", icon: Code2 },
  { name: "TypeScript", group: "Frontend", icon: Code2 },
  { name: "React / Next.js / Angular JS", group: "Frontend", icon: MonitorCog },
  { name: "Databases", group: "Data", icon: Terminal },
  { name: "Git / GitHub", group: "Tools", icon: GithubIcon },
  { name: "Desktop automation", group: "Engineering", icon: Cpu },
];

const projects = [
  {
    number: "01",
    name: "Sentinel",
    type: "Development",
    description:
      "Developed Sentinel, a secure web-based access management platform featuring role-based authentication, OAuth/SSO integration, user approval workflows, and centralized website access control.",
    stack: ["C#", ".NET", "ASP.NET Core", "Identity", "SQLite"],
    icon: BriefcaseBusiness,
  },
  {
    number: "02",
    name: "FlexCell Automation (Robotics)",
    type: "Desktop engineering · Test automation",
    description:
      "Worked on FlexCell, an advanced robotic bending automation platform, developing and testing automated workflows for machine configuration, robot integration, and NC program generation.",
    stack: ["C#", "FlaUI", ".NET", "Automation"],
    icon: MonitorCog,
  },
  {
    number: "03",
    name: "Orbiter",
    type: "Development",
    description:
      "Developed Orbiter, a software platform focused on streamlining engineering workflows through efficient project management, and integrated development tools.",
    stack: ["C#", ".NET", "ASP.NET Core"],
    icon: Workflow,
  },
  {
    number: "04",
    name: "Apollo Data Syncronization",
    type: "Development",
    description:
      "Developed a data synchronization solution using C#, .NET, APIs, and SQL to ensure reliable data exchange, consistency, and seamless integration between multiple systems.",
    stack: ["C#", ".NET", "ASP.NET Core", "Dapper"],
    icon: Workflow,
  },
  {
    number: "05",
    name: "Digital On-Boarding",
    type: "Development",
    description:
      "Developed a full-stack digital onboarding application using ASP.NET Core, React, and Azure to streamline user registration and onboarding workflows.",
    stack: [
      "C#",
      ".NET",
      "ASP.NET Core",
      "Dapper",
      "Microsoft GraphQL",
      "Webhook (MeshID)",
    ],
    icon: Workflow,
  },
];

const experience = [
  {
    role: "Junior Programmer",
    company: "TRUMPF Metamation",
    period: "Current",
    description:
      "Working on software development and desktop automation in an engineering-focused product environment.",
  },
  {
    role: "Full Stack Developer",
    company: "RVS IT Solutions",
    period: "Previous experience",
    description: "Full-stack development experience with .NET technologies.",
  },
  {
    role: ".NET Full Stack Developer Intern",
    company: "Nexuit IT Solutions",
    period: "Internship",
    description:
      "Hands-on experience developing applications with the .NET stack.",
  },
  {
    role: "Java Full Stack Trainee",
    company: "Tata STRIVE",
    period: "Training",
    description: "Full-stack development training with Java technologies.",
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      {description ? (
        <p className="section-description">{description}</p>
      ) : null}
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Suvaraj home">
          SUVARAJ<span></span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigation.map(([label, href]) => (
            <a key={label} href={href}>
              {label}
            </a>
          ))}
        </nav>
        <a
          className="header-cta"
          href="https://wa.me/918754851882?text=Hi%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect."
          target="_blank"
          rel="noopener noreferrer"
        >
          Let&apos;s talk <ArrowUpRight size={15} />
        </a>
        <a className="mobile-menu" href="#contact" aria-label="Go to contact">
          <Menu size={21} />
        </a>
      </header>

      <section className="hero page-width" id="home">
        <div className="hero-copy">
          <div className="availability">
            <span className="availability-dot" />
            SOFTWARE DEVELOPER
          </div>
          <h1>
            I build digital
            <br />
            experiences that
            <br />
            <span className="gradient-text">make an impact.</span>
          </h1>
          <p className="hero-description">
            I&apos;m Suvaraj — Passionate software developer specializing in
            mobile, web, and desktop applications. Proficient in .NET and Azure,
            with a strong enthusiasm to explore new tech.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore my work <ArrowUpRight size={17} />
            </a>
            <a className="button button-quiet" href="#contact">
              Get in touch <ArrowRight size={16} />
            </a>
          </div>
          <div className="hero-meta">
            <span>
              <MapPin size={14} /> Singapore · Open to opportunities
            </span>
            <span className="meta-divider" />
            <span> C# · .NET · Modern Web</span>
          </div>
        </div>

        <div
          className="hero-art"
          aria-label="Abstract developer workspace illustration"
        >
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="orbit orbit-three" />
          <div className="core-card">
            <div className="core-top">
              <span className="window-dots">
                <i />
                <i />
                <i />
              </span>
              <span className="core-label">DEVELOPER_MODE</span>
            </div>
            <div className="code-lines" aria-hidden="true">
              <p>
                <span className="code-purple">const</span> developer = {"{"}
              </p>
              <p className="indent">
                <span className="code-blue">name</span>:{" "}
                <span className="code-green">&quot;Suvaraj&quot;</span>,
              </p>
              <p className="indent">
                <span className="code-blue">focus</span>: [
              </p>
              <p className="indent-more">
                <span className="code-green">&quot;Software&quot;</span>,
              </p>
              <p className="indent-more">
                <span className="code-green">&quot;Automation&quot;</span>,
              </p>
              <p className="indent-more">
                <span className="code-green">&quot;Innovation&quot;</span>
              </p>
              <p className="indent">],</p>
              <p className="indent">
                <span className="code-blue">status</span>:{" "}
                <span className="code-green">&quot;Building&quot;</span>
              </p>
              <p>{"};"}</p>
            </div>
            <div className="core-footer">
              <span>
                <span className="availability-dot" /> Available for great ideas
              </span>
              <Terminal size={15} />
            </div>
          </div>
          <div className="floating-chip chip-top">
            <Code2 size={16} /> Clean code
          </div>
          <div className="floating-chip chip-bottom">
            <Cpu size={16} /> Problem solver
          </div>
          <div className="hero-glow" />
        </div>
        <a href="#about" className="scroll-cue">
          <ArrowDown size={15} /> SCROLL TO EXPLORE
        </a>
      </section>

      <section className="intro-strip">
        <div className="page-width strip-inner">
          <span>ENGINEERING MINDED</span>
          <i />
          <span>ALWAYS LEARNING</span>
          <i />
          <span>BUILT WITH PURPOSE</span>
          <i />
          <span>DETAIL ORIENTED</span>
        </div>
      </section>

      <section className="section page-width" id="about">
        <SectionHeading
          eyebrow="01 / ABOUT ME"
          title="A little about my journey."
          description="Curiosity drives me. Engineering gives me a way to turn it into something useful."
        />
        <div className="about-grid">
          <div className="about-main">
            <p className="about-lead">
              I enjoy turning complex problems into{" "}
              <span>simple, dependable software.</span>
            </p>
            <p>
              My experience spans .NET application development, authentication
              and access management, and desktop test automation. I care about
              writing maintainable code, understanding the problem behind a
              feature, and delivering software people can rely on.
            </p>
            <p>
              I&apos;m continuing to expand my skills across modern web
              technologies while keeping a strong foundation in C# and the .NET
              ecosystem.
            </p>
          </div>
          <div className="about-facts">
            <div className="fact-card">
              <span className="fact-number">01</span>
              <strong>Backend engineering</strong>
              <p>APIs, application logic, authentication and data.</p>
            </div>
            <div className="fact-card">
              <span className="fact-number">02</span>
              <strong>Automation mindset</strong>
              <p>Reliable workflows, testing and engineering tools.</p>
            </div>
            <div className="fact-card">
              <span className="fact-number">03</span>
              <strong>Continuous growth</strong>
              <p>Learning modern frameworks and better ways to build.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-muted" id="experience">
        <div className="page-width">
          <SectionHeading
            eyebrow="02 / EXPERIENCE"
            title="Where I've been growing."
            description="A snapshot of my professional journey. Dates and detailed responsibilities can be added after verification."
          />
          <div className="timeline">
            {experience.map((item, index) => (
              <article className="timeline-item" key={item.company}>
                <div className="timeline-marker">
                  {String(index + 1).padStart(2, "0")}
                </div>
                <div className="timeline-content">
                  <div className="timeline-top">
                    <div>
                      <h3>{item.role}</h3>
                      <p className="company-name">{item.company}</p>
                    </div>
                    <span className="period">{item.period}</span>
                  </div>
                  <p className="timeline-description">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section page-width" id="skills">
        <SectionHeading
          eyebrow="03 / TOOLKIT"
          title="Technologies I work with."
          description="A growing toolkit across backend development, frontend experiences, data, and automation."
        />
        <div className="skills-grid">
          {skills.map((skill) => {
            const Icon = skill.icon;
            return (
              <div className="skill-card" key={skill.name}>
                <div className="skill-icon">
                  <Icon size={20} />
                </div>
                <div>
                  <h3>{skill.name}</h3>
                  <p>{skill.group}</p>
                </div>
                <ArrowUpRight className="skill-arrow" size={16} />
              </div>
            );
          })}
        </div>
      </section>

      <section className="section section-muted" id="projects">
        <div className="page-width">
          <SectionHeading
            eyebrow="04 / SELECTED WORK"
            title="Projects"
            description="A selection of engineering work and personal case studies. Each project will get a deeper technical breakdown."
          />
          <div className="projects-grid">
            {projects.map((project) => {
              const Icon = project.icon;
              return (
                <article className="project-card" key={project.number}>
                  <div className="project-card-top">
                    <span className="project-number">
                      {project.number} / 03
                    </span>
                    <span className="project-icon">
                      <Icon size={21} />
                    </span>
                  </div>
                  <p className="project-type">{project.type}</p>
                  <h3>{project.name}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="tag-list">
                    {project.stack.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <a className="project-link" href="#contact">
                    Discuss this project <ArrowUpRight size={16} />
                  </a>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section page-width" id="contact">
        <div className="contact-panel">
          <div className="contact-orb" />
          <div className="contact-content">
            <p className="eyebrow">05 / WHAT&apos;S NEXT?</p>
            <h2>
              Have a good idea?
              <br />
              <span>Let&apos;s build it.</span>
            </h2>
            <p>
              I&apos;m interested in meaningful engineering challenges,
              collaborative teams, and opportunities to keep growing.
            </p>
            <a
              className="button button-primary"
              href="mailto:suvarajbalakrishnan@gmail.com"
            >
              <Mail size={17} /> Email me <ArrowUpRight size={16} />
            </a>
            <p className="contact-note">
              Replace the placeholder email with your professional email before
              publishing.
            </p>
          </div>
          <div className="contact-decoration">
            <Braces size={150} strokeWidth={0.7} />
          </div>
        </div>
      </section>

      <footer className="site-footer page-width">
        <a className="brand" href="#home">
          suvaraj
        </a>
        <p>Designed & built with curiosity. © 2026 Suvaraj.</p>
        <div className="footer-links">
          <a href="tel:+918754851882" aria-label="Phone number">
            <PhoneIcon size={18} />
          </a>
          <a
            href="https://github.com/Suvaraj03/"
            aria-label="GitHub link placeholder"
          >
            <GithubIcon size={18} />
          </a>
          <a
            href="https://linkedin.com/in/suvaraj-b-724715201"
            aria-label="LinkedIn link placeholder"
          >
            <LinkedinIcon size={18} />
          </a>
          <a href="mailto:suvarajbalakrishnan@gmail.com" aria-label="Email">
            <Mail size={18} />
          </a>
        </div>
      </footer>
    </main>
  );
}
