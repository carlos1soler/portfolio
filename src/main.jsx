import React, { useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowDown, ArrowUpRight, BarChart3, BriefcaseBusiness, Code2, Database,
  Github, Linkedin, Mail, Menu, PlayCircle, TrendingUp, X, MapPin,
  BrainCircuit, Layers3, ExternalLink, GraduationCap, Award
} from 'lucide-react'
import './styles.css'

const CONTACT_EMAIL = 'carlossolerg319@gmail.com'
const GITHUB_URL = 'https://github.com/carlos1soler'
const LINKEDIN_URL = 'https://www.linkedin.com/in/carlos-soler-2424842a3/'

const projects = [
  {
    number: '01', category: 'BUSINESS INTELLIGENCE', title: 'FlorAI',
    description: 'An inventory intelligence concept for the floral industry, focused on product lifecycle, freshness, stock status, and practical inventory decisions.',
    tags: ['Python', 'Streamlit', 'Inventory Analytics'],
    status: 'CASE STUDY', link: 'https://florainyc.streamlit.app/', 
    video: '', embed: '',
    videoFolder: '/videos/florai/'
  },
  {
    number: '02', category: 'FINANCIAL ANALYTICS', title: 'Stock Fundamentals Lab Dashboard',
    description: 'An analytical dashboard exploring stock-market performance, sector comparisons, volatility, drawdowns, and risk-adjusted returns.',
    tags: ['Python', 'SQL', 'Power BI'],
    status: 'PROJECT', link: 'https://stock-fundamentals-lab.streamlit.app/', video: '', embed: '',
    videoFolder: '/videos/financial-market-analytics/'
  },
  {
    number: '03', category: 'MACHINE LEARNING', title: 'Banking & Credit Analytics',
    description: 'Machine-learning explorations using financial datasets to study credit decisions, customer behavior, and financial-institution risk.',
    tags: ['Python', 'Pandas', 'Scikit-learn'],
    status: 'IN DEVELOPMENT', link: '#contact', video: '', embed: '',
    videoFolder: '/videos/banking-credit-analytics/'
  }
]

const skills = [
  { icon: BarChart3, title: 'Analytics & Business Intelligence', items: 'Power BI · Advanced Excel · KPI reporting · Data visualization · Dashboard development' },
  { icon: Code2, title: 'Programming & Analysis', items: 'Python · Pandas · NumPy · Scikit-learn · Jupyter Notebook · HTML · CSS · JavaScript (foundational)' },
  { icon: Database, title: 'Data Management', items: 'SQL · Data cleaning · Data transformation · Data validation · Quality assurance · Reporting' },
  { icon: TrendingUp, title: 'Finance & Markets', items: 'Equity markets · Fixed income · Foreign exchange · Economic indicators · Financial data analysis' },
  { icon: MapPin, title: 'GIS & Geospatial Systems', items: 'GIS data systems design · Spatial workflows · Geographical Information Science' },
  { icon: BrainCircuit, title: 'Project & Process Coordination', items: 'Process optimization · Cross-functional collaboration · Stakeholder communication · Documentation · Resource coordination' }
]

const experience = [
  {
    date: 'AUG 2025 — SEP 2026',
    company: 'Metropolitan Transportation Authority (MTA)',
    role: 'Data Analyst Intern · Enterprise Assets Management',
    description: 'Analyzed millions of operational and ridership records using Python and SQL; supported data cleaning, transformation, validation, and documentation; and built Power BI dashboards and reports to help operational teams identify performance trends and business-improvement opportunities.',
    tag: 'NEW YORK · DATA ANALYTICS · TRANSPORTATION'
  },
  {
    date: 'OCT 2019 — JUN 2023',
    company: 'Ecologic Group',
    role: 'GIS and Data Analytics Coordinator',
    description: 'Led spatial-data digitization, reporting, and quality-assurance initiatives across a forestry operation spanning more than 25,000 acres. Designed and managed GIS data systems, established data-integrity and distribution procedures, coordinated field and technical teams, and managed project bids, contracts, and client reporting.',
    tag: 'BOGOTÁ · GIS · FORESTRY OPERATIONS'
  },
  {
    date: 'JAN 2025 — SEP 2025',
    company: 'LaGuardia Community College',
    role: 'Student Success Mentor',
    description: 'Coordinated and delivered a First Year Seminar program for incoming students, managed curriculum pacing and resources, and facilitated workshops on study skills and time management with college staff and fellow mentors.',
    tag: 'NEW YORK · STUDENT SUPPORT'
  },
  {
    date: 'MAY 2025 — JUL 2025',
    company: 'NYC Department of Small Business Services',
    role: 'Tech Talent Pipeline Intern',
    description: 'Completed applied technology projects supporting NYC small-business initiatives, with hands-on work in front-end development and data analytics tools.',
    tag: 'NEW YORK · TECHNOLOGY · DATA'
  }
]

const education = [
  { school: 'Harrisburg University of Science and Technology', degree: 'M.S., Information Systems Engineering and Management', detail: 'In progress' },
  { school: 'LaGuardia Community College', degree: 'Associate in Science, Computer Science', detail: '2026' },
  { school: 'City University of New York', degree: 'Certificate in Advanced Data Analytics', detail: '2026' },
  { school: 'Universidad Distrital Francisco José de Caldas', degree: 'B.S., Forestry Engineering · Minor in Geographical Information Science', detail: '2018 · Bogotá, Colombia' }
]

const certifications = [
  { name: 'FINRA Securities Industry Essentials (SIE) Exam', status: 'Passed · November 2026' },
  { name: 'Bloomberg Market Concepts (BMC)', status: '2026' },
  { name: 'Financial Modeling & Valuation Analyst (FMVA)® · CFI', status: 'In progress' },
  { name: 'Financial Planning & Wealth Management Professional (FPWMP)® · CFI', status: 'In progress' }
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeProject, setActiveProject] = useState(null)
  const [contactForm, setContactForm] = useState({ name: '', email: '', subject: '', message: '' })
  const handleContactSubmit = (event) => {
    event.preventDefault()
    const subject = contactForm.subject.trim() || `Portfolio inquiry from ${contactForm.name.trim()}`
    const body = `Name: ${contactForm.name.trim()}\nEmail: ${contactForm.email.trim()}\n\n${contactForm.message.trim()}`
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }
  const closeMenu = () => setMenuOpen(false)

  return <>
    <header className="header">
      <a className="brand" href="#home" onClick={closeMenu}>CS<span>.</span></a>
      <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button>
      <nav className={menuOpen ? 'nav nav-open' : 'nav'}>
        <a href="#about" onClick={closeMenu}>About</a>
        <a href="#work" onClick={closeMenu}>Projects</a>
        <a href="#experience" onClick={closeMenu}>Experience</a>
        <a href="#education" onClick={closeMenu}>Education</a>
        <a href="#skills" onClick={closeMenu}>Expertise</a>
        <a className="nav-contact" href="#contact" onClick={closeMenu}>Let's connect <ArrowUpRight size={15}/></a>
      </nav>
    </header>

    <main>
      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="status-dot"/> ENGINEERING → DATA → FINANCE <span className="eyebrow-line"/></div>
          <p className="hero-kicker">Hello, I'm Carlos A. Soler.</p>
          <h1>From the field<br/>to <em>financial insight.</em></h1>
          <p className="hero-description">I began my career solving real-world problems through forestry engineering and geospatial systems. That work led me into data analytics and technology—and now toward applying analytical thinking to financial markets and business decisions.</p>
          <div className="hero-actions">
            <a className="button button-light" href="#work">Explore my work <ArrowDown size={16}/></a>
            <a className="text-link" href="#about">More about me <ArrowUpRight size={16}/></a>
          </div>
          <div className="hero-meta"><span><MapPin size={14}/> New York, NY</span><span>DATA ANALYTICS · FINANCIAL SERVICES</span></div>
        </div>
        <div className="hero-visual hero-portrait">
          <div className="portrait-frame"><img src={`${import.meta.env.BASE_URL}carlos-soler.jpg`} alt="Carlos A. Soler, professional portrait" /></div>
          <div className="portrait-accent portrait-accent-one"/>
          <div className="portrait-accent portrait-accent-two"/>
          <div className="portrait-caption"><span>CARLOS A. SOLER</span><small>DATA · FINANCE · TECHNOLOGY</small></div>
        </div>
        <a href="#about" className="scroll-cue"><span/> SCROLL TO EXPLORE</a>
      </section>

      <section className="intro section-wrap" id="about">
        <div className="section-label">01 / THE CAREER JOURNEY</div>
        <div className="intro-content">
          <h2>One career. Three connected chapters.</h2>
          <div className="intro-text">
            <p><strong>Engineering taught me to understand systems.</strong> In Colombia, I worked across forestry operations, geospatial data, and field teams. I learned how to turn complex environments into organized information, reliable processes, and decisions that teams could act on.</p>
            <p><strong>Technology gave me new tools to solve those problems.</strong> After moving into the U.S. technology ecosystem, I deliberately built skills in computer science, Python, SQL, and business intelligence. At the MTA, I applied them to millions of operational and ridership records and created Power BI reporting for operational decision-making.</p>
            <p><strong>Finance is the next application of that analytical foundation.</strong> I'm developing my understanding of financial markets and investment concepts, and building projects that connect real financial data with programming, analysis, and clear communication. The direction is intentional: use technology and evidence to help people make better decisions.</p>
            <a className="inline-link" href="#experience">See how the journey developed <ArrowUpRight size={15}/></a>
          </div>
        </div>
        <div className="stat-strip"><div><strong>25K<span>+</span></strong><small>Acres supported through geospatial and forestry data systems</small></div><div><strong>Millions</strong><small>Operational and ridership records analyzed at the MTA</small></div><div><strong>Next</strong><small>Applying analytics and technology to financial questions</small></div></div>
      </section>

      <section className="work-section" id="work">
        <div className="section-wrap">
          <div className="section-label">02 / SELECTED WORK</div>
          <div className="section-heading"><div><h2>Ideas into <em>applications.</em></h2><p>Applied analytics projects connecting business questions, data, and technology.</p></div><span className="heading-index">PROJECT PORTFOLIO</span></div>
          <div className="project-grid">{projects.map(project => <article className="project-card" key={project.number}>
            <div className="project-top"><span>{project.number} / PROJECT</span><span className="project-status">{project.status}</span></div>
            <div className={`project-art art-${project.number}`}>
              {project.number === '01' ? <div className="flor-art"><span>F</span><i/><b/><small>FLORAI / INVENTORY INTELLIGENCE</small></div> : project.number === '02' ? <div className="chart-art"><div className="chart-line"/><div className="chart-label">MARKET SIGNALS <span>↗</span></div><div className="chart-numbers"><b>RISK</b><b>RETURN</b><b>INSIGHT</b></div></div> : <div className="ml-art"><div className="node n1"/><div className="node n2"/><div className="node n3"/><div className="node n4"/><div className="node n5"/><div className="node n6"/><span>MODEL / 001</span></div>}
            </div>
            <div className="project-body"><p className="project-category">{project.category}</p><h3>{project.title}</h3><p className="project-description">{project.description}</p><div className="tag-list">{project.tags.map(tag => <span key={tag}>{tag}</span>)}</div><button className="project-link" onClick={() => setActiveProject(project)}>Explore project <ArrowUpRight size={16}/></button></div>
          </article>)}</div>
          <p className="project-note"><Layers3 size={16}/> Each project will have its own application demo, walkthrough video, methodology, and source-code links.</p>
        </div>
      </section>

      <section className="experience section-wrap" id="experience">
        <div className="section-label">03 / PROFESSIONAL EXPERIENCE</div>
        <div className="section-heading"><div><h2>A progression of<br/><em>real-world problems.</em></h2></div><p className="heading-aside">From managing geospatial information in the field to analyzing complex operational data—and building a foundation for financial analytics.</p></div>
        <div className="timeline">{experience.map((item) => <div className="timeline-item" key={item.company}>
          <div className="timeline-date">{item.date}</div><div className="timeline-marker"/><div className="timeline-content"><h3>{item.company}</h3><p className="role">{item.role}</p><p>{item.description}</p><span className="timeline-tag">{item.tag}</span></div>
        </div>)}</div>
      </section>

      <section className="education-section section-wrap" id="education">
        <div className="section-label">04 / SELECTED LEARNING</div>
        <div className="section-heading"><div><h2>Learning in service<br/><em>of the work.</em></h2></div><p className="heading-aside">Education and credentials are part of the journey—not the story itself. I pursue them to build capabilities I can apply to practical problems.</p></div>
        <div className="education-grid">{education.map(item => <article className="education-card" key={item.school}><GraduationCap size={21}/><p className="project-category">{item.detail}</p><h3>{item.degree}</h3><p>{item.school}</p></article>)}</div>
        <div className="cert-heading"><Award size={19}/><h3>Market knowledge & professional development</h3></div>
        <div className="cert-list">{certifications.map(item => <div className="cert-row" key={item.name}><strong>{item.name}</strong><span>{item.status}</span></div>)}</div>
        <p className="fine-print">I keep this section intentionally brief. My projects and professional experience are the primary evidence of what I can do.</p>
      </section>

      <section className="skills-section" id="skills"><div className="section-wrap">
        <div className="section-label">05 / TOOLKIT</div><div className="section-heading"><div><h2>Tools for turning<br/><em>questions into clarity.</em></h2></div><p className="heading-aside">Technical, analytical, financial, and coordination capabilities represented across the supplied resumes.</p></div>
        <div className="skills-grid">{skills.map(({icon: Icon, title, items}) => <div className="skill-card" key={title}><Icon size={21}/><h3>{title}</h3><p>{items}</p></div>)}</div>
      </div></section>

      <section className="contact section-wrap" id="contact">
        <div className="contact-panel">
          <div className="section-label">06 / START A CONVERSATION</div>
          <h2>Have a good question?<br/><em>Let's find the answer.</em></h2>
          <p>I'm interested in opportunities and conversations around data analytics, financial services, business intelligence, and technology.</p>
          <a className="button button-light" href={`mailto:${CONTACT_EMAIL}`}>Email me directly <ArrowUpRight size={16}/></a>
          <div className="contact-decoration">CS<span>.</span></div>
        </div>
        <div className="contact-form-wrap">
          <div className="contact-form-intro"><span className="section-label">SEND A MESSAGE</span><h3>Let's connect.</h3><p>Fill out the form and your email app will open with your message ready to send.</p><a className="contact-email" href={`mailto:${CONTACT_EMAIL}`}><Mail size={16}/>{CONTACT_EMAIL}</a></div>
          <form className="contact-form" onSubmit={handleContactSubmit}>
            <div className="form-row">
              <label>Your name<input required autoComplete="name" value={contactForm.name} onChange={e => setContactForm({...contactForm, name: e.target.value})} placeholder="Name" /></label>
              <label>Your email<input required type="email" autoComplete="email" value={contactForm.email} onChange={e => setContactForm({...contactForm, email: e.target.value})} placeholder="you@example.com" /></label>
            </div>
            <label>Subject<input value={contactForm.subject} onChange={e => setContactForm({...contactForm, subject: e.target.value})} placeholder="What would you like to discuss?" /></label>
            <label>Message<textarea required rows="5" value={contactForm.message} onChange={e => setContactForm({...contactForm, message: e.target.value})} placeholder="Write your message here..." /></label>
            <button className="button button-dark" type="submit">Prepare email <ArrowUpRight size={16}/></button>
            <p className="form-note">Your message is addressed to {CONTACT_EMAIL}. Sending is completed in your email application.</p>
          </form>
        </div>
      </section>
    </main>

    <footer className="footer section-wrap"><a className="brand" href="#home">CS<span>.</span></a><p>A career shaped by curiosity, practical problem-solving, and continuous reinvention.</p><div className="socials"><a href={LINKEDIN_URL} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={18}/></a><a href={GITHUB_URL} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={18}/></a><a href={`mailto:${CONTACT_EMAIL}`} aria-label="Email"><Mail size={18}/></a></div><small>© {new Date().getFullYear()} Carlos A. Soler</small></footer>

    {activeProject && <div className="modal-backdrop" onClick={() => setActiveProject(null)}><div className="project-modal" onClick={e => e.stopPropagation()}><button className="modal-close" onClick={() => setActiveProject(null)} aria-label="Close"><X/></button><p className="project-category">{activeProject.category}</p><h2>{activeProject.title}</h2><p>{activeProject.description}</p><div className="tag-list">{activeProject.tags.map(tag => <span key={tag}>{tag}</span>)}</div><div className="modal-placeholder"><PlayCircle size={30}/><span>Project walkthrough video</span><small>Place the finished video in {activeProject.videoFolder} and follow the filename guide in that folder.</small></div>   
    <a
  className="inline-link"
  href={activeProject.link}
  target="_blank"
  rel="noopener noreferrer"
>
  Go to project <ExternalLink size={15}/>
</a> 
    </div></div>}
  </>
}

createRoot(document.getElementById('root')).render(<App />)
