import Image from "next/image";
import profileImage from "@/assets/ashish-profile-latest.jpg";

const resumeUrl = "/ashish-kumar-resume.pdf";

const experience = [
  {
    period: "JUL 2026 - PRESENT",
    role: "Software Engineer",
    company: "Abrya Consulting",
    location: "India",
    summary:
      "Deliver software for consulting engagements, from requirements and solution design through development, integration, testing, and release support.",
    points: [
      "Translate requirements for railway and metro projects into application features and validate deliverables against those requirements.",
      "Review technical documentation from equipment manufacturers to clarify system interfaces and support communications validation.",
      "Coordinate application changes, technical handoffs, and delivery priorities across client and engineering teams.",
    ],
    color: "pink",
  },
  {
    period: "NOV 2025 - JUN 2026",
    role: "Software Development Engineer",
    company: "Cloud Nexus",
    location: "Bhopal, Madhya Pradesh",
    summary:
      "Built and maintained enterprise backend services, microservices, REST APIs, React features, and database-backed workflows.",
    points: [
      "Investigated production issues across logs, code history, integrations, configuration, and user-reported defects.",
      "Shipped security patches, dependency upgrades, API fixes, and release validation with a strong focus on reliability.",
      "Worked across solution design, code review, Agile delivery, testing, and deployment-readiness checks.",
    ],
    color: "orange",
  },
  {
    period: "AUG 2025 - NOV 2025",
    role: "Junior Developer Intern",
    company: "JarNox",
    location: "India",
    summary:
      "Worked on a VS Code extension, webview architecture, developer tooling, and AI-assisted editor workflows.",
    points: [
      "Built extension-to-webview communication, multi-cursor insertion, automated file edits, and workspace-aware operations.",
      "Implemented CSP and nonce protections, utility modules, unit tests, and reliability improvements.",
      "Contributed to TradingFunda backend APIs, authentication, database design, troubleshooting, and deployment support.",
    ],
    color: "teal",
  },
  {
    period: "MAY 2025 - JUL 2025",
    role: "Freelance Web & E-commerce Support",
    company: "HerboCare",
    location: "Remote / USA",
    summary:
      "Supported the website and Amazon operations for a US-based medical brand.",
    points: [
      "Handled website updates, content checks, marketplace hygiene, troubleshooting, and daily digital operations.",
    ],
    color: "yellow",
  },
];

const projects = [
  {
    number: "01",
    title: "AssessHub",
    label: "AI TECHNICAL ASSESSMENT PLATFORM",
    description:
      "A role-based assessment system covering test creation, attempts, submissions, release workflows, analytics, and monitoring dashboards. Gemini 2.5 Flash generates tailored MCQs while fullscreen controls, timed submission, 2FA, JWT, and RBAC protect the exam flow.",
    stack: ["Java", "Spring Boot", "MySQL", "React", "Docker", "Gemini API"],
    href: "https://github.com/blazebomb/AssessHub",
    cta: "OPEN REPOSITORY",
    color: "orange",
  },
  {
    number: "02",
    title: "Planzee",
    label: "TRAVEL PLANNING WEB APP",
    description:
      "A full-stack travel planner with destination CRUD, trip management, location tracking, Google Maps and Geocoding APIs, GitHub OAuth, and image uploads. Built with a normalized PostgreSQL schema and end-to-end TypeScript.",
    stack: ["Next.js 15", "TypeScript", "PostgreSQL", "Prisma", "NextAuth.js"],
    href: "https://planzee-yr7j.vercel.app/",
    repo: "https://github.com/blazebomb/planzee",
    cta: "LAUNCH PROJECT",
    color: "teal",
  },
  {
    number: "03",
    title: "TrackSphere",
    label: "ISSUE TRACKING SYSTEM",
    description:
      "Issue management with assignment, role-based access, status workflows, markdown editing, and a focused team dashboard.",
    stack: ["Next.js", "TypeScript", "PostgreSQL", "Prisma"],
    href: "https://github.com/blazebomb/TrackSphere",
    cta: "OPEN REPOSITORY",
    color: "yellow",
  },
  {
    number: "04",
    title: "JarNox Copilot",
    label: "VS CODE DEVELOPER TOOL",
    description:
      "A Copilot-style extension workflow for prompt handling, model responses, code insertion, and editor-aware actions.",
    stack: ["TypeScript", "VS Code API", "Webviews", "CSP"],
    href: "https://github.com/blazebomb/jarnox-copilot",
    cta: "OPEN REPOSITORY",
    color: "pink",
  },
];

const skillGroups = [
  {
    index: "A",
    title: "LANGUAGES",
    items: ["Java", "TypeScript", "JavaScript ES6+", "Go", "Python", "SQL", "HTML5", "CSS3"],
  },
  {
    index: "B",
    title: "BACKEND / APIs",
    items: ["Spring Boot", "REST APIs", "Microservices", "Maven", "Node.js", "Express", "Kafka", "JWT", "RBAC"],
  },
  {
    index: "C",
    title: "FRONTEND",
    items: ["React", "Next.js", "Vite", "React Router", "Tailwind CSS", "Webviews", "Responsive UI"],
  },
  {
    index: "D",
    title: "DATA / CLOUD",
    items: ["MySQL", "PostgreSQL", "MongoDB", "Prisma", "Docker", "AWS", "Vercel", "CI/CD"],
  },
  {
    index: "E",
    title: "TOOLS / QA",
    items: ["Git", "GitHub", "GitLab", "Postman", "JUnit", "API Testing", "Regression Testing", "Static Analysis"],
  },
];

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function WindowBar({ title, dark = false }) {
  return (
    <div className={`window-bar${dark ? " window-bar-dark" : ""}`}>
      <div className="window-dots" aria-hidden="true">
        <span />
        <span />
        <span />
      </div>
      <span>{title}</span>
      <span className="window-code">AK-26</span>
    </div>
  );
}

export default function Home() {
  return (
    <main id="top">
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="Ashish Kumar, home">
          AK<span>®</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#about">ABOUT</a>
          <a href="#experience">EXPERIENCE</a>
          <a href="#work">WORK</a>
          <a href="#contact">CONTACT</a>
        </nav>
        <a className="header-resume" href={resumeUrl} target="_blank" rel="noreferrer">
          RESUME.PDF <Arrow />
        </a>
        <details className="mobile-menu">
          <summary>MENU</summary>
          <nav aria-label="Mobile navigation">
            <a href="#about">ABOUT</a>
            <a href="#experience">EXPERIENCE</a>
            <a href="#work">WORK</a>
            <a href="#contact">CONTACT</a>
            <a href={resumeUrl} target="_blank" rel="noreferrer">RESUME.PDF <Arrow /></a>
          </nav>
        </details>
      </header>

      <section className="hero section-shell" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span>AVAILABLE FOR THE RIGHT ROLE</span> DELHI, INDIA</p>
          <h1 id="hero-title">
            SOFTWARE
            <span>ENGINEER</span>
          </h1>
          <div className="hero-intro">
            <p className="hero-index">[01]</p>
            <p>
              I build Spring Boot APIs and React applications. At Abrya Consulting, I help deliver
              software for railway and metro projects from requirements through release.
            </p>
          </div>
          <div className="hero-actions">
            <a className="retro-button primary-button" href="#work">SEE SELECTED WORK <Arrow /></a>
            <a className="text-link" href="mailto:ashishkumar850601@gmail.com">EMAIL ME <Arrow /></a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="portrait-window">
            <WindowBar title="PROFILE_IMG.JPG" />
            <div className="portrait-frame">
              <Image
                src={profileImage}
                alt="Portrait of Ashish Kumar"
                priority
                sizes="(max-width: 800px) 88vw, 34vw"
              />
              <div className="scanlines" aria-hidden="true" />
              <span className="portrait-stamp">FULL-STACK<br />SINCE &apos;23</span>
            </div>
            <div className="portrait-caption">
              <span>ASHISH KUMAR</span>
              <span>BACKEND + FULL-STACK</span>
            </div>
          </div>
          <span className="burst burst-one" aria-hidden="true">✦</span>
          <span className="burst burst-two" aria-hidden="true">✦</span>
        </div>
      </section>

      <div className="ticker" aria-label="Core technologies">
        <div>
          JAVA / SPRING BOOT / REACT / NEXT.JS / REST APIS / MICROSERVICES / DOCKER / AWS / POSTGRESQL /&nbsp;
          JAVA / SPRING BOOT / REACT / NEXT.JS / REST APIS / MICROSERVICES / DOCKER / AWS / POSTGRESQL /
        </div>
      </div>

      <section className="about section-shell" id="about" aria-labelledby="about-title">
        <div className="section-kicker">01 / ABOUT</div>
        <div className="about-grid">
          <h2 id="about-title">ENGINEERING<br />WITHOUT THE<br /><em>HAND-WAVING.</em></h2>
          <div className="about-copy">
            <p className="lead">
              I am a software engineer who likes owning the whole path from a database row to the screen a user clicks.
            </p>
            <p>
              At Abrya Consulting, I turn project requirements into software features, support integration and functional
              testing, and coordinate technical handoffs with client and engineering teams.
            </p>
            <p>
              My background includes Java and Spring Boot services, React and Next.js interfaces, SQL data models,
              production troubleshooting, and release validation. I&apos;ve also built secure VS Code webviews and
              AI-assisted developer workflows.
            </p>
            <div className="quick-facts">
              <div><span>BASED IN</span><strong>South West Delhi, India</strong></div>
              <div><span>FOCUS</span><strong>Backend & Full-stack</strong></div>
              <div><span>DEGREE</span><strong>B.Tech, ECE · 2026</strong></div>
            </div>
          </div>
        </div>
      </section>

      <section className="experience" id="experience" aria-labelledby="experience-title">
        <div className="section-shell">
          <div className="section-heading-row">
            <div>
              <div className="section-kicker">02 / EXPERIENCE</div>
              <h2 id="experience-title">WORK LOG</h2>
            </div>
            <p>Real teams. Real releases.<br />A few hard-earned lessons.</p>
          </div>
          <div className="experience-list">
            {experience.map((job, index) => (
              <article className={`job-card ${job.color}`} key={job.company}>
                <div className="job-number">0{index + 1}</div>
                <div className="job-meta">
                  <span>{job.period}</span>
                  <span>{job.location}</span>
                </div>
                <div className="job-main">
                  <h3>{job.role}</h3>
                  <p className="company">@ {job.company}</p>
                  <p className="job-summary">{job.summary}</p>
                  <ul>
                    {job.points.map((point) => <li key={point}>{point}</li>)}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="work section-shell" id="work" aria-labelledby="work-title">
        <div className="section-heading-row work-heading">
          <div>
            <div className="section-kicker">03 / SELECTED WORK</div>
            <h2 id="work-title">BUILT, NOT<br /><em>JUST MOCKED.</em></h2>
          </div>
          <a className="text-link" href="https://github.com/blazebomb" target="_blank" rel="noreferrer">
            ALL 39 REPOSITORIES <Arrow />
          </a>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className={`project-card ${project.color}`} key={project.title}>
              <WindowBar title={`PROJECT_${project.number}.EXE`} dark={project.color === "orange"} />
              <div className="project-body">
                <div className="project-topline">
                  <span>{project.number}</span>
                  <span>{project.label}</span>
                </div>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <ul className="tag-list" aria-label={`${project.title} technologies`}>
                  {project.stack.map((item) => <li key={item}>{item}</li>)}
                </ul>
                <div className="project-links">
                  <a className="retro-button" href={project.href} target="_blank" rel="noreferrer">
                    {project.cta} <Arrow />
                  </a>
                  {project.repo && (
                    <a className="text-link" href={project.repo} target="_blank" rel="noreferrer">SOURCE <Arrow /></a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="toolbox" aria-labelledby="toolbox-title">
        <div className="section-shell">
          <div className="section-kicker">04 / TOOLBOX</div>
          <div className="toolbox-title-row">
            <h2 id="toolbox-title">THINGS I USE<br />TO SHIP.</h2>
            <p>Enough range to move across the stack.<br />Enough depth to know where bugs hide.</p>
          </div>
          <div className="skill-grid">
            {skillGroups.map((group) => (
              <article className="skill-card" key={group.title}>
                <div className="skill-card-head"><span>{group.index}</span><h3>{group.title}</h3></div>
                <ul>
                  {group.items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="credentials section-shell" aria-labelledby="credentials-title">
        <div className="section-kicker">05 / OFF THE CLOCK</div>
        <h2 id="credentials-title" className="sr-only">Education and achievement</h2>
        <div className="credential-grid">
          <article className="credential-card education-card">
            <span className="credential-label">EDUCATION</span>
            <p className="credential-year">2022—26</p>
            <h3>Bachelor of Technology</h3>
            <p>Electronics & Communication Engineering</p>
            <p>Sagar Institute of Research and Technology · Bhopal</p>
          </article>
          <article className="credential-card achievement-card">
            <span className="credential-label">ACHIEVEMENT</span>
            <div className="rank-badge">6258</div>
            <h3>TCS CodeVita<br />Season XIII</h3>
            <p>Global rank earned in TCS&apos;s international programming competition.</p>
          </article>
        </div>
      </section>

      <section className="contact" id="contact" aria-labelledby="contact-title">
        <div className="section-shell contact-inner">
          <div className="contact-copy">
            <div className="section-kicker light">06 / CONTACT</div>
            <h2 id="contact-title">LET&apos;S BUILD<br />SOMETHING<br /><em>USEFUL.</em></h2>
          </div>
          <div className="contact-panel">
            <WindowBar title="NEW_MESSAGE.TXT" />
            <div className="contact-panel-body">
              <p>
                I&apos;m interested in software engineering roles where backend depth, product thinking,
                and careful execution matter.
              </p>
              <a className="big-email" href="mailto:ashishkumar850601@gmail.com">
                ashishkumar850601<br className="desktop-break" />@gmail.com <Arrow />
              </a>
              <div className="contact-links">
                <a href="https://www.linkedin.com/in/ashish-kumar-11a03125a/" target="_blank" rel="noreferrer">LINKEDIN <Arrow /></a>
                <a href="https://github.com/blazebomb" target="_blank" rel="noreferrer">GITHUB <Arrow /></a>
                <a href="https://huggingface.co/ashishwasfound" target="_blank" rel="noreferrer">HUGGING FACE <Arrow /></a>
                <a href="tel:+918527106914">+91 85271 06914 <Arrow /></a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer>
        <div className="section-shell footer-inner">
          <p>ASHISH KUMAR © 2026</p>
          <p>DESIGNED WITH INTENT. BUILT WITH NEXT.JS.</p>
          <a href="#top">BACK TO TOP ↑</a>
        </div>
      </footer>
    </main>
  );
}
