import './App.css'

const skills = [
  {
    icon: '</>',
    title: 'Programming',
    items: ['Python', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    icon: '▣',
    title: 'Frontend Development',
    items: ['React', 'HTML5', 'CSS3', 'Tailwind CSS'],
  },
  {
    icon: '⌘',
    title: 'Backend & APIs',
    items: ['Node.js', 'Express.js', 'REST APIs'],
  },
  {
    icon: '▤',
    title: 'Databases',
    items: ['MySQL', 'IndexedDB', 'Dexie.js'],
  },
  {
    icon: '✳',
    title: 'AI & Data',
    items: ['Generative AI', 'Ollama', 'NumPy', 'Pandas'],
  },
  {
    icon: '⚙',
    title: 'Tools & Foundations',
    items: ['Git', 'GitHub', 'VS Code', 'OOP', 'DBMS', 'Testing'],
  },
]

const education = [
  {
    year: '2024 — 2027',
    title: 'Bachelor of Computer Applications',
    school: 'Seshadripuram College, Bengaluru',
    result: '4th Semester SGPA · 9.26',
  },
  {
    year: '2022 — 2024',
    title: 'Pre-University · PCMC',
    school: 'Seshadripuram Pre-University College',
    result: '64.5%',
  },
  {
    year: '2022',
    title: 'SSLC',
    school: 'Thirumala Vidya Nikethan',
    result: '90.04%',
  },
]

function App() {
  return (
    <>
      <header className="site-header">
        <nav className="navbar container" aria-label="Main navigation">
          <a href="#home" className="logo" aria-label="Amulya home">
            AMULYA<span>.</span>
          </a>

          <div className="nav-links">
            <a href="#home">Home</a>
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#certifications">Certificates</a>
            <a href="#contact">Contact</a>
          </div>

          <a href="#contact" className="nav-button">Let&apos;s Talk <span>↗</span></a>
        </nav>
      </header>

      <main>
        <section id="home" className="hero-section container">
          <div className="hero-content">
            <div className="available"><span className="status-dot" /> OPEN TO INTERNSHIP OPPORTUNITIES</div>
            <p className="eyebrow">HELLO, I&apos;M</p>
            <h1>Amulya H<span className="name-dot">.</span></h1>
            <h2>Building useful software.<br /><span>Exploring intelligent technology.</span></h2>
            <p className="hero-description">
              A BCA student and aspiring software developer interested in full-stack development,
              AI and machine learning. I enjoy turning ideas into practical applications and
              learning by building real-world solutions.
            </p>
            <div className="hero-buttons">
              <a href="#projects" className="button button-primary">Explore my work <span>↗</span></a>
              <a href="#contact" className="button button-secondary">Contact me</a>
              <a href="/amulya-resume.pdf" className="button button-resume" download>Download resume <span>↓</span></a>
            </div>
            <div className="hero-meta">
              <span>⌖ Bengaluru, Karnataka, India</span>
              <span className="meta-divider" />
              <span>Available for internships</span>
            </div>
          </div>

          <div className="hero-visual" aria-label="Portfolio profile illustration">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="profile-card">
              <div className="profile-card-top"><span>PERSONAL PORTFOLIO</span><span className="tiny-star">✳</span></div>
              <div className="profile-monogram">AH</div>
              <h3>Amulya H.</h3>
              <p>Software Developer · AI/ML Enthusiast</p>
              <div className="profile-card-rule" />
              <div className="profile-card-bottom"><span>LEARN</span><span>BUILD</span><span>IMPROVE</span></div>
            </div>
            <div className="floating-chip chip-code"><span className="chip-dot" /> React · JavaScript</div>
            <div className="floating-chip chip-ai">✦ Exploring AI</div>
            <div className="visual-caption">IDEAS INTO REAL-WORLD SOLUTIONS</div>
          </div>
        </section>

        <section id="about" className="section section-bordered">
          <div className="container">
            <SectionHeading label="A LITTLE ABOUT ME" title={<>Curious mind. <span>Continuous learner.</span></>} description="A quick introduction and my academic journey." />
            <div className="about-grid">
              <div className="about-copy surface-card">
                <div className="about-mark">AH<span>.</span></div>
                <h3>Hi, I&apos;m Amulya.</h3>
                <p>
                  I&apos;m pursuing my Bachelor of Computer Applications at Seshadripuram College,
                  Bengaluru. My interests span software development, artificial intelligence and
                  building technology that solves practical problems.
                </p>
                <p>
                  I have worked on a commercial hotel and restaurant ERP project as part of a team.
                  That experience helped me understand application workflows, databases, testing
                  and the importance of building for real users.
                </p>
                <p>
                  I&apos;m currently strengthening my Python, data analysis and machine learning
                  fundamentals while continuing to grow as a software developer.
                </p>
                <div className="about-highlights">
                  <div><strong>9.26</strong><span>4th Sem SGPA</span></div>
                  <div><strong>BCA</strong><span>2024–2027</span></div>
                  <div><strong>6</strong><span>Project teammates</span></div>
                </div>
              </div>

              <div className="education-panel surface-card">
                <div className="panel-heading"><span className="panel-icon">⌂</span><div><p className="eyebrow">ACADEMIC BACKGROUND</p><h3>Education</h3></div></div>
                <div className="education-list">
                  {education.map((item) => (
                    <article className="education-item" key={item.title}>
                      <span className="education-year">{item.year}</span>
                      <h4>{item.title}</h4>
                      <p>{item.school}</p>
                      <span className="education-result">{item.result}</span>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section section-bordered">
          <div className="container">
            <SectionHeading label="TOOLS I WORK WITH" title={<>Skills & <span>technologies.</span></>} description="A growing toolkit across software development, databases and AI-related technologies." />
            <div className="skills-grid">
              {skills.map((group, index) => (
                <article className="skill-card surface-card" key={group.title} style={{ '--card-index': index }}>
                  <div className="skill-card-top"><span className="skill-icon">{group.icon}</span><span className="skill-number">0{index + 1}</span></div>
                  <h3>{group.title}</h3>
                  <div className="skill-tags">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
                </article>
              ))}
            </div>
            <p className="skills-note"><span>↗</span> I&apos;m actively improving my Python, data analysis and machine learning foundations.</p>
          </div>
        </section>

        <section id="projects" className="section section-bordered">
          <div className="container">
            <SectionHeading label="SELECTED WORK" title={<>Featured <span>project.</span></>} description="A practical team project developed for a real business environment." />
            <article className="project-card surface-card">
              <div className="project-art">
                <div className="project-art-grid" />
                <div className="project-art-window">
                  <div className="window-top"><span /><span /><span /><b>GRAND HORIZON · ERP</b></div>
                  <div className="mock-dashboard">
                    <div className="mock-sidebar"><i /><i /><i /><i /></div>
                    <div className="mock-main"><div className="mock-title" /><div className="mock-stats"><i /><i /><i /></div><div className="mock-chart"><span /><span /><span /><span /><span /><span /></div><div className="mock-table"><i /><i /><i /></div></div>
                  </div>
                </div>
                <span className="project-art-label">HOTEL MANAGEMENT SYSTEM</span>
              </div>
              <div className="project-content">
                <div className="project-kicker"><span className="status-dot" /> COMPLETED · TEAM PROJECT</div>
                <h3>Hotel ERP & POS System</h3>
                <p className="project-description">
                  A hotel and restaurant management solution developed with a team of six and
                  commercially delivered for Grand Horizon Hotel & Restaurant.
                </p>
                <div className="project-feature-block">
                  <h4>Project capabilities</h4>
                  <ul className="project-features">
                    <li>POS billing, orders and payment settlement</li>
                    <li>Kitchen Order Ticket (KOT) and kitchen workflows</li>
                    <li>Inventory, vendor and stock management</li>
                    <li>Attendance and operational workflows</li>
                    <li>Financial reporting, P&amp;L and profit distribution</li>
                  </ul>
                </div>
                <div className="project-tech"><span>React</span><span>Express.js</span><span>MySQL</span><span>REST APIs</span><span>WebAuthn</span></div>
                <div className="project-bottom"><span>Built collaboratively for real-world use</span><span className="completed-label">✓ Delivered</span></div>
              </div>
            </article>
            <p className="project-disclaimer">Team project · Technologies and features represent the overall system, not an individual contribution claim.</p>
          </div>
        </section>

        <section id="certifications" className="section section-bordered">
          <div className="container">
            <SectionHeading label="LEARNING & ACHIEVEMENTS" title={<>Professional <span>learning.</span></>} description="An industry-oriented virtual job simulation." />
            <article className="certificate-card surface-card">
              <div className="certificate-emblem"><span> T </span><small>FORAGE</small></div>
              <div className="certificate-content">
                <div className="certificate-topline"><span className="certificate-type">VIRTUAL JOB SIMULATION</span><span className="certificate-date">DECEMBER 2026</span></div>
                <h3>Tata – GenAI Powered Data Analytics</h3>
                <p className="certificate-provider">Tata iQ · Financial Services · Forage</p>
                <p className="certificate-description">Explored exploratory data analysis, customer delinquency risk profiling, GenAI-assisted predictive modelling, and AI-driven collections strategy using agentic AI, automation and responsible AI principles.</p>
                <div className="certificate-tags"><span>Data Analytics</span><span>Generative AI</span><span>Risk Profiling</span><span>Agentic AI</span></div>
              </div>
              <div className="certificate-side-mark">✳</div>
            </article>
          </div>
        </section>

        <section id="contact" className="section contact-section section-bordered">
          <div className="container contact-layout">
            <div className="contact-copy">
              <p className="eyebrow">HAVE AN OPPORTUNITY?</p>
              <h2>Let&apos;s build something <span>meaningful.</span></h2>
              <p>I&apos;m open to internship opportunities, collaborations and conversations around software development and AI.</p>
              <a className="button button-primary contact-cta" href="mailto:amulyaari1607@gmail.com">Start a conversation <span>↗</span></a>
            </div>
            <div className="contact-links surface-card">
              <a className="contact-link" href="mailto:amulyaari1607@gmail.com"><span className="contact-icon">@</span><span><small>EMAIL</small><strong>amulyaari1607@gmail.com</strong></span><b>↗</b></a>
              <a className="contact-link" href="https://github.com/amulyaari" target="_blank" rel="noreferrer"><span className="contact-icon">GH</span><span><small>GITHUB</small><strong>github.com/amulyaari</strong></span><b>↗</b></a>
              <a className="contact-link" href="https://www.linkedin.com/in/amulya-h-33718137a/" target="_blank" rel="noreferrer"><span className="contact-icon">in</span><span><small>LINKEDIN</small><strong>Connect with me</strong></span><b>↗</b></a>
              <a className="contact-link" href="/amulya-resume.pdf" target="_blank" rel="noreferrer"><span className="contact-icon">CV</span><span><small>RESUME</small><strong>View my resume</strong></span><b>↗</b></a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner"><a href="#home" className="logo">AMULYA<span>.</span></a><p>Designed & built with React · © {new Date().getFullYear()} Amulya H.</p><a href="#home" className="back-top">Back to top ↑</a></div>
      </footer>
    </>
  )
}

function SectionHeading({ label, title, description }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{label}</p>
      <h2>{title}</h2>
      <p className="section-description">{description}</p>
    </div>
  )
}

export default App
