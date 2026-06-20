"use client";

import usePortfolioAnimations from "./usePortfolioAnimations";

export default function Portfolio() {
  usePortfolioAnimations();

  return (
    <>
      <div className="loader">
        <span>Muhammad Bilal</span>
        <div />
      </div>
      <div className="cursor" />
      <div className="cursor-ring" />
      <div className="noise" />
      <div className="progress" />

      <nav className="nav">
        <a href="#hero" className="brand">
          Spartan<span>Dev.</span>
        </a>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#process">Process</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>
        <a href="#contact" className="hire">
          Hire Me
        </a>
      </nav>

      <section id="hero" className="hero panel-red">
        <div className="hero-video-bg" aria-hidden="true">
          <video autoPlay muted loop playsInline preload="auto">
            <source src="/assets/hero-bg.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="hero-bg-word">PORTFOLIO</div>
        <div className="orb orb-one" />
        <div className="orb orb-two" />
        <div className="hero-content">
          <div className="hero-left">
            <p className="kicker split">AVAILABLE FOR FULL-STACK PROJECTS</p>
            <h1 className="hero-title split">
              Hi, I&rsquo;m
              <br />
              <span>Muhammad Bilal</span>
              <br />
              Senior Full-Stack Engineer
            </h1>
            <p className="hero-copy reveal-up">
              I build and ship complete web applications — from React, Next.js
              and React Native frontends to Node.js, Python (FastAPI) and Go
              backends — across fintech, blockchain, AI and eCommerce.
            </p>
            <div className="hero-actions reveal-up">
              <a href="#projects" className="btn btn-light magnetic">
                View Projects
              </a>
              <a href="#contact" className="btn btn-dark magnetic">
                Contact Bilal
              </a>
            </div>
          </div>
          <div className="hero-right">
            <div className="play-reel magnetic">
              <span>▶</span>
              <small>
                Scroll
                <br />
                Reel
              </small>
            </div>
          </div>
        </div>
        <div className="scroll-indicator">
          Scroll down <span />
        </div>
      </section>

      <section id="about" className="about panel-red">
        <div className="about-phone parallax-left">
          <div className="phone-notch" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/assets/ali-boy.jpg"
            alt="Muhammad Bilal engineer profile placeholder"
          />
        </div>
        <div className="about-copy parallax-right">
          <p className="tiny">01 · ABOUT ME</p>
          <h2 className="split">
            I design microservices, build real-time data pipelines and deliver
            cross-platform interfaces used by thousands of users.
          </h2>
          <p>
            I&rsquo;m Muhammad Bilal, a Senior Full-Stack Engineer with 8+ years
            of experience building and shipping complete web applications. I work
            across React, Next.js and React Native on the frontend and Node.js
            (Express, NestJS), Python (FastAPI) and Go (Gin) on the backend,
            having led the full-stack delivery of 15+ production applications
            across fintech, blockchain, AI and eCommerce.
          </p>
          <div className="about-stats">
            <div>
              <strong>8+</strong>
              <span>Years Exp.</span>
            </div>
            <div>
              <strong>15+</strong>
              <span>Apps Shipped</span>
            </div>
            <div>
              <strong>Full</strong>
              <span>Stack</span>
            </div>
          </div>
        </div>
        <div className="wave" />
      </section>

      <section id="process" className="process process-showcase">
        <div className="process-dots process-dots-top" />
        <div className="process-dots process-dots-bottom" />
        <div className="process-glow" />

        <div className="process-left">
          <a href="#hero" className="process-logo">
            Muhammad<span>Bilal.</span>
          </a>
          <p className="kicker process-kicker split">SENIOR FULL-STACK ENGINEER</p>
          <h2 className="process-title split">
            Let me show you
            <br />
            how I <span>build</span>
            <br />
            scalable <span>distributed</span>
            <br />
            <span>systems.</span>
          </h2>
          <p className="process-intro process-intro-dark">
            A structured full-stack process that turns ideas into responsive,
            scalable and high-performing web applications.
          </p>

          <div className="process-avatar">
            <div className="avatar-red-orb" />
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/assets/ali-boy.jpg"
              alt="Muhammad Bilal engineer profile placeholder"
            />
            <span className="floating-badge code-badge">&lt;/&gt;</span>
            <span className="floating-badge ux-badge">UI/UX</span>
          </div>
        </div>

        <div className="process-right">
          <div className="process-path path-a" />
          <div className="process-path path-b" />
          <div className="process-path path-c" />

          <div className="process-card pc1">
            <span>01</span>
            <h3>Discover</h3>
            <p>
              Understand product goals, business requirements, users and
              technical scope.
            </p>
          </div>
          <div className="process-card pc2">
            <span>02</span>
            <h3>Architect</h3>
            <p>
              Design microservices, data flow, APIs and scalable,
              event-driven architecture.
            </p>
          </div>
          <div className="process-card pc3">
            <span>03</span>
            <h3>Build</h3>
            <p>Build frontend apps, backend services, real-time pipelines and integrations.</p>
          </div>
          <div className="process-card pc4">
            <span>04</span>
            <h3>Ship</h3>
            <p>
              Automate CI/CD, test workflows and deploy stable,
              zero-downtime production systems.
            </p>
          </div>

          <div className="process-result">
            <span>&lt;/&gt;</span>
            <p>
              Scalable Code.
              <br />
              Fast Performance.
              <br />
              Reliable Results.
            </p>
          </div>
        </div>
      </section>

      <section id="projects" className="projects dark-section">
        <div className="section-head center">
          <p className="tiny">03 · SELECTED WORK</p>
          <h2 className="split">
            Selected fintech, blockchain, AI and eCommerce products delivered worldwide.
          </h2>
        </div>
        <div className="project-controls">
          <button
            className="project-arrow project-prev"
            type="button"
            aria-label="Previous projects"
          >
            ←
          </button>
          <span>Drag or scroll project cards</span>
          <button
            className="project-arrow project-next"
            type="button"
            aria-label="Next projects"
          >
            →
          </button>
        </div>
        <div className="horizontal-wrap">
          <div className="project-track">
            {projects.map((p) => (
              <article className="project-card" key={p.title}>
                <span>{p.tag}</span>
                <h3>{p.title}</h3>
                <p>{p.desc}</p>
                <a href={p.href} target="_blank" rel="noopener noreferrer">
                  View Project
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="skills" className="skills white-section">
        <div className="section-head">
          <p className="tiny dark">04 · EXPERTISE</p>
          <h2 className="split dark-title">
            Tech stack built for modern, distributed products.
          </h2>
        </div>
        <div className="skill-cloud">
          {skills.map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
      </section>

      <section id="experience" className="experience dark-section">
        <div className="section-head center">
          <p className="tiny">05 · EXPERIENCE</p>
          <h2 className="split">
            Experience that connects frontend, backend and business goals.
          </h2>
        </div>
        <div className="timeline-grid">
          {experience.map((e) => (
            <article className="timeline-card" key={e.role + e.company}>
              <span>{e.period}</span>
              <h3>{e.role}</h3>
              <strong>{e.company}</strong>
              <p>{e.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="awards" className="awards panel-red">
        <div className="section-head center">
          <p className="tiny">06 · CORE COMPETENCIES</p>
          <h2 className="split">
            What I bring to every product, from architecture to deployment.
          </h2>
        </div>
        <div className="award-grid">
          {awards.map((a) => (
            <article className="award-card" key={a.num}>
              <span>{a.num}</span>
              <h3>{a.title}</h3>
              <p>{a.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="contact" className="contact panel-red">
        <div className="contact-box">
          <p className="tiny">07 · CONTACT</p>
          <h2 className="split">
            Need a senior full-stack engineer? Let&rsquo;s build something
            scalable.
          </h2>
          <div className="contact-links">
            <a className="magnetic" href="mailto:iamfullstackeng@gmail.com">
              Email
            </a>
            <a
              className="magnetic"
              href="https://wa.me/971555356011"
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </a>
            <a className="magnetic" href="tel:+971555356011">
              Call
            </a>
            <a
              className="magnetic"
              href="https://linkedin.com/in/code-with-passion"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>

      <footer>© 2026 Muhammad Bilal · Senior Full-Stack Engineer</footer>
    </>
  );
}

const projects = [
  {
    tag: "Fintech / Blockchain",
    title: "Capital Chain",
    desc: "Full-stack blockchain and fintech platform with a responsive front-end, back-end services, secure APIs and integrated checkout flows.",
    href: "https://capitalchain.co",
  },
  {
    tag: "NFT / Web3",
    title: "ZENNFT — Nomo App",
    desc: "NFT gallery and minting Webon for the Nomo App, with a React/TypeScript UI and a blockchain integration layer using Graph Node indexing for real-time data.",
    href: "https://nomo.app",
  },
  {
    tag: "Crypto / Media",
    title: "Coin Edition",
    desc: "High-traffic crypto news platform with real-time price tickers, SEO-optimized rendering and cached content APIs serving thousands of daily readers.",
    href: "https://coinedition.com",
  },
  {
    tag: "Fintech / Compliance",
    title: "AML Watcher",
    desc: "AML and sanctions screening platform with large-scale data ingestion, fast search and a clean, data-dense compliance interface.",
    href: "https://amlwatcher.com",
  },
  {
    tag: "AI / Media",
    title: "Media Watcher",
    desc: "AI-powered media intelligence platform integrating LLM pipelines with a streaming, real-time analysis interface.",
    href: "https://mediawatcher.ai",
  },
  {
    tag: "AI / Biometrics",
    title: "Facia",
    desc: "Face recognition and liveness detection product with a responsive front-end and AI-backed verification APIs.",
    href: "https://facia.ai",
  },
  {
    tag: "Automotive",
    title: "Nissan Dubai",
    desc: "Automotive web experience with an interactive vehicle configurator, test-drive booking and dealership inventory API integrations.",
    href: "https://en.nissan-dubai.com",
  },
  {
    tag: "Jobs / Platform",
    title: "Jobs For U",
    desc: "Job listings and recruitment platform with search, filtering and an API-driven, scalable architecture.",
    href: "https://jobsforu.ca",
  },
  {
    tag: "eCommerce",
    title: "Crazy Cups",
    desc: "End-to-end eCommerce build with a filterable product catalog, cart and a secure order-management and checkout pipeline.",
    href: "https://crazycups.com",
  },
];

const skills = [
  "React.js",
  "Next.js",
  "React Native",
  "TypeScript",
  "Tailwind CSS",
  "Redux",
  "Node.js",
  "Express",
  "NestJS",
  "Python",
  "FastAPI",
  "Go (Gin)",
  "REST APIs",
  "GraphQL",
  "WebSockets",
  "gRPC",
  "Microservices",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "Prisma",
  "Docker",
  "Kubernetes",
  "GitHub Actions",
  "CI/CD",
  "JWT / OAuth2",
  "LLM / OpenAI",
  "NFT / dApps",
  "Jest",
  "Cypress",
];

const experience = [
  {
    period: "Apr 2025 · Feb 2026",
    role: "Senior Full-Stack Developer",
    company: "Ezify SMC Ltd — Canada (Remote)",
    desc: "Architected a full-stack Data Management System (BDAS) and a Sales CRM handling millions of lead records, with React/Next.js dashboards, a NestJS ingestion pipeline, RBAC, real-time chat and Docker-based CI/CD on Linux servers.",
  },
  {
    period: "Feb 2023 · Apr 2025",
    role: "Senior Full-Stack Developer",
    company: "Neo Zentech — DMCC, Dubai",
    desc: "Led the ZENNFT Webon for the Nomo App and built SmartWorkforceAI, a FastAPI + OpenAI chatbot platform, plus event registration and live-streaming products. Mentored at the ZENCON 2023 Hackathon in Brazil.",
  },
  {
    period: "Jan 2021 · Jan 2023",
    role: "Full-Stack Developer",
    company: "TNC IT Group — Business Bay, Dubai",
    desc: "Built CoinEdition, StreamCoin and the ABBC Block Explorer end-to-end — real-time crypto tickers, blockchain transactions, indexing engines and monitoring APIs. Awarded Employee of the Year.",
  },
  {
    period: "Aug 2017 · Jan 2021",
    role: "Developer → Team Lead",
    company: "AltSpaceStudio — Business Bay, Dubai",
    desc: "Delivered the Nissan Dubai website, Sonder booking platform and multiple eCommerce stores. Promoted to Team Lead, managing senior developers and setting architecture and code-review standards.",
  },
];

const awards = [
  {
    num: "01",
    title: "Full-Stack Engineering",
    desc: "React, Next.js and React Native frontends paired with Node.js, Python (FastAPI) and Go (Gin) backends, REST/GraphQL APIs and database integrations, end to end.",
  },
  {
    num: "02",
    title: "AI & Blockchain",
    desc: "LLM/OpenAI chatbot platforms, NFT marketplaces, dApp architecture and Graph Node indexing for real-time on-chain data retrieval.",
  },
  {
    num: "03",
    title: "Architecture & DevOps",
    desc: "Microservices, event-driven design and real-time data pipelines, deployed with Docker, Kubernetes and GitHub Actions CI/CD for zero-downtime releases.",
  },
];
