import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import {
  Code2, Globe, Smartphone, ShoppingCart, Brain, Cloud,
  ArrowRight, ChevronRight, Layers, Shield, Zap, TrendingUp,
  MessageSquare, Headphones, Settings, CheckCircle2,
  Users, Award, Clock, Palette
} from 'lucide-react'
import useTypewriter from '../hooks/useTypewriter'
import './Home.css'

/* ── data ─────────────────────────────────────────────────── */

const rotatingWords = [
  'Websites',
  'Mobile Apps',
  'Custom Software',
  'AI Solutions',
  'E-commerce Stores',
  'Cloud Systems',
]

const panelProjects = [
  {
    name: 'E-commerce Platform',
    client: 'RetailPro — 2024',
    progress: 100,
    label: 'Completed',
    tech: ['React', 'Node.js', 'MongoDB', 'AWS', 'Stripe'],
    color: 'blue',
  },
  {
    name: 'Healthcare Portal',
    client: 'MedConnect — 2024',
    progress: 100,
    label: 'Completed',
    tech: ['React', 'Python', 'PostgreSQL', 'WebRTC'],
    color: 'cyan',
  },
  {
    name: 'Learning Management System',
    client: 'EduStream — 2024',
    progress: 100,
    label: 'Completed',
    tech: ['Next.js', 'Node.js', 'MongoDB', 'Socket.io'],
    color: 'blue',
  },
  {
    name: 'Fleet Management App',
    client: 'FleetOps — 2023',
    progress: 100,
    label: 'Completed',
    tech: ['React', 'Node.js', 'PostgreSQL', 'Google Maps'],
    color: 'cyan',
  },
  {
    name: 'Mobile Banking App',
    client: 'FinDash — 2023',
    progress: 100,
    label: 'Completed',
    tech: ['Flutter', 'Python', 'PostgreSQL', 'AWS'],
    color: 'blue',
  },
]

const services = [
  { icon: Code2,        title: 'Custom Software',       desc: 'Tailored software built around your exact business requirements and workflows.' },
  { icon: Globe,        title: 'Web Development',        desc: 'Professional, responsive websites and web apps that strengthen your online presence.' },
  { icon: Smartphone,   title: 'Mobile Apps',            desc: 'Android and iOS apps with intuitive interfaces and scalable architecture.' },
  { icon: ShoppingCart, title: 'E-commerce',             desc: 'Complete shopping platforms with payment integration and inventory management.' },
  { icon: Brain,        title: 'AI & Machine Learning',  desc: 'Intelligent chatbots, predictive analytics, and business automation solutions.' },
  { icon: Cloud,        title: 'Cloud & DevOps',         desc: 'AWS deployment, CI/CD pipelines, server management, and monitoring.' },
]

const whyUs = [
  { icon: Layers,        text: 'Business-focused technology solutions' },
  { icon: Settings,      text: 'Customised software tailored to requirements' },
  { icon: Zap,           text: 'Modern, scalable application architecture' },
  { icon: Palette,       text: 'User-friendly and responsive designs' },
  { icon: Shield,        text: 'Focus on security and performance' },
  { icon: MessageSquare, text: 'Transparent project communication' },
  { icon: Headphones,    text: 'Ongoing technical support and maintenance' },
  { icon: TrendingUp,    text: 'Solutions built for long-term growth' },
]

const steps = [
  { n: '01', title: 'Requirement Analysis',  desc: 'We understand your business, objectives, and technical requirements in depth.' },
  { n: '02', title: 'Planning & Strategy',   desc: 'Project scope, technology selection, architecture, and timelines are prepared.' },
  { n: '03', title: 'UI/UX Design',          desc: 'Wireframes, prototypes, and user-friendly interfaces are created.' },
  { n: '04', title: 'Development',           desc: 'Software is built using the right technologies and best practices.' },
  { n: '05', title: 'Testing & QA',          desc: 'Functionality, security, compatibility, and performance are rigorously tested.' },
  { n: '06', title: 'Deployment',            desc: 'The completed solution is deployed to your hosting or cloud infrastructure.' },
  { n: '07', title: 'Maintenance & Support', desc: 'Updates, improvements, and ongoing support as your business grows.' },
]

const stats = [
  { value: '50+', label: 'Projects Delivered', icon: Award },
  { value: '30+', label: 'Happy Clients',       icon: Users },
  { value: '5+',  label: 'Years Experience',    icon: Clock },
  { value: '15+', label: 'Technologies',        icon: Zap   },
]

/* ── component ────────────────────────────────────────────── */

export default function Home() {
  const { displayed, isTyping } = useTypewriter(rotatingWords, {
    typeSpeed:   75,
    deleteSpeed: 40,
    pauseAfter:  2000,
    pauseBefore: 350,
  })

  const [projectIndex, setProjectIndex] = useState(0)
  const [panelFade, setPanelFade]       = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      // fade out
      setPanelFade(false)
      setTimeout(() => {
        setProjectIndex(i => (i + 1) % panelProjects.length)
        setPanelFade(true)
      }, 400)
    }, 3500)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="home">

      {/* ═══════════════════════════════ HERO */}
      <section className="hero">
        <div className="hero__bg">
          <div className="hero__orb-1" />
          <div className="hero__orb-2" />
          <div className="hero__orb-3" />
          <div className="hero__grid-lines" />
        </div>

        <div className="container hero__layout">

          {/* Left content */}
          <div className="hero__left">
            {/* Eyebrow badge */}
            <div className="hero__badge fade-in">
              <span className="hero__badge-dot" />
              Software Development &amp; IT Solutions
            </div>

            {/* Headline with typewriter */}
            <h1 className="hero__title fade-in fade-in-delay-1">
              We Build
              <span className="hero__title-block">
                <span className="hero__typed gradient-text">{displayed}</span>
                <span className={`hero__cursor${isTyping ? '' : ' hero__cursor--blink'}`}>|</span>
              </span>
              <span className="hero__title-sub">That Drive Real Growth.</span>
            </h1>

            {/* Sub */}
            <p className="hero__sub fade-in fade-in-delay-2">
              SnapBrio transforms business ideas into scalable digital products —
              from web and mobile apps to AI-powered systems and cloud infrastructure.
            </p>

            {/* CTAs */}
            <div className="hero__actions fade-in fade-in-delay-3">
              <Link to="/contact" className="btn btn-primary hero__cta-main">
                Start Your Project <ArrowRight size={16} />
              </Link>
              <Link to="/portfolio" className="btn btn-ghost">
                View Our Work
              </Link>
            </div>

            {/* Trust row */}
            <div className="hero__trust fade-in fade-in-delay-4">
              <div className="hero__trust-item">
                <CheckCircle2 size={15} />
                <span>Free consultation</span>
              </div>
              <div className="hero__trust-sep" />
              <div className="hero__trust-item">
                <CheckCircle2 size={15} />
                <span>Transparent pricing</span>
              </div>
              <div className="hero__trust-sep" />
              <div className="hero__trust-item">
                <CheckCircle2 size={15} />
                <span>24-hr response</span>
              </div>
            </div>
          </div>

          {/* Right visual panel */}
          <div className="hero__right fade-in fade-in-delay-2">
            <div className="hero__panel">

              {/* Header bar */}
              <div className="hero__panel-bar">
                <div className="hero__panel-dots">
                  <span style={{ background: '#ff5f56' }} />
                  <span style={{ background: '#ffbd2e' }} />
                  <span style={{ background: '#27c93f' }} />
                </div>
                <span className="hero__panel-title">snapbrio.savaan.in</span>
              </div>

              {/* Cycling project card */}
              <div className={`hero__panel-project hero__panel-project--fade${panelFade ? ' hero__panel-project--visible' : ''}`}>
                <div className="hero__panel-project-top">
                  <div>
                    <div className="hero__panel-project-name">
                      {panelProjects[projectIndex].name}
                    </div>
                    <div className="hero__panel-project-client">
                      {panelProjects[projectIndex].client}
                    </div>
                  </div>
                  <span className={`hero__panel-live hero__panel-live--${panelProjects[projectIndex].color}`}>
                    <span className="hero__panel-live-dot" /> Delivered
                  </span>
                </div>
                <div className="hero__panel-progress-label">
                  <span>Project completion</span>
                  <span className="hero__panel-pct">{panelProjects[projectIndex].progress}%</span>
                </div>
                <div className="hero__panel-bar-track">
                  <div
                    className={`hero__panel-bar-fill hero__panel-bar-fill--${panelProjects[projectIndex].color}`}
                    style={{ width: `${panelProjects[projectIndex].progress}%` }}
                  />
                </div>
              </div>

              {/* Tech stack */}
              <div className={`hero__panel-stack hero__panel-project--fade${panelFade ? ' hero__panel-project--visible' : ''}`}>
                <span className="hero__panel-stack-label">Tech Stack</span>
                <div className="hero__panel-chips">
                  {panelProjects[projectIndex].tech.map(t => (
                    <span key={t} className={`hero__panel-chip hero__panel-chip--${panelProjects[projectIndex].color}`}>{t}</span>
                  ))}
                </div>
              </div>

              {/* Mini stats */}
              <div className="hero__panel-stats">
                {[
                  { v: '50+',   l: 'Projects' },
                  { v: '30+',   l: 'Clients'  },
                  { v: '99.9%', l: 'Uptime'   },
                ].map(s => (
                  <div key={s.l} className="hero__panel-stat">
                    <span className="hero__panel-stat-val">{s.v}</span>
                    <span className="hero__panel-stat-lbl">{s.l}</span>
                  </div>
                ))}
              </div>

              {/* Dot indicators */}
              <div className="hero__panel-dots-nav">
                {panelProjects.map((_, i) => (
                  <button
                    key={i}
                    className={`hero__panel-dot-btn${i === projectIndex ? ' hero__panel-dot-btn--active' : ''}`}
                    onClick={() => { setPanelFade(false); setTimeout(() => { setProjectIndex(i); setPanelFade(true) }, 300) }}
                    aria-label={`Project ${i + 1}`}
                  />
                ))}
              </div>

            </div>
          </div>

        </div>
      </section>

      {/* ═══════════════════════════════ STATS STRIP */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map(({ value, label, icon: Icon }) => (
              <div key={label} className="stat-item">
                <div className="stat-item__icon"><Icon size={20} /></div>
                <div className="stat-item__body">
                  <span className="stat-item__value">{value}</span>
                  <span className="stat-item__label">{label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════ SERVICES */}
      <section className="section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 60 }}>
            <span className="section-label">What We Do</span>
            <h2 className="section-title">Our Core Services</h2>
            <p className="section-subtitle">
              End-to-end technology solutions designed to help your business grow, scale, and succeed in the digital world.
            </p>
          </div>
          <div className="services-grid-home">
            {services.map(({ icon: Icon, title, desc }, i) => (
              <Link key={title} to="/services" className="service-home-card">
                <div className="service-home-card__num">0{i + 1}</div>
                <div className="icon-box"><Icon size={22} /></div>
                <h3 className="service-home-card__title">{title}</h3>
                <p className="service-home-card__desc">{desc}</p>
                <div className="service-home-card__arrow"><ChevronRight size={16} /></div>
              </Link>
            ))}
          </div>
          <div className="text-center" style={{ marginTop: 44 }}>
            <Link to="/services" className="btn btn-outline">
              View All 9 Services <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════ WHY US */}
      <section className="section why-section">
        <div className="container">
          <div className="why-layout">
            <div className="why-left">
              <span className="section-label">Why SnapBrio</span>
              <h2 className="section-title">The Right Technology Partner for Your Business</h2>
              <div className="divider" />
              <p className="why-left__body">
                We combine creativity, technical expertise, and strategic thinking to build solutions
                that improve business operations, enhance customer experiences, and support long-term growth.
              </p>
              <div className="why-left__cta">
                <Link to="/about"   className="btn btn-outline">Learn About Us <ArrowRight size={16} /></Link>
                <Link to="/contact" className="btn btn-ghost">Get a Quote</Link>
              </div>
            </div>
            <div className="why-right">
              {whyUs.map(({ icon: Icon, text }) => (
                <div key={text} className="why-chip">
                  <div className="why-chip__icon"><Icon size={16} /></div>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════ PROCESS */}
      <section className="section process-section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 60 }}>
            <span className="section-label">How We Work</span>
            <h2 className="section-title">Our Development Process</h2>
            <p className="section-subtitle">
              A structured, transparent approach ensuring quality delivery at every stage.
            </p>
          </div>
          <div className="process-track">
            {steps.map(s => (
              <div key={s.n} className="process-node">
                <div className="process-node__badge">{s.n}</div>
                <div className="process-node__card">
                  <h4 className="process-node__title">{s.title}</h4>
                  <p className="process-node__desc">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════ CTA BAND */}
      <section className="cta-band">
        <div className="container">
          <div className="cta-band__inner">
            <div className="cta-band__orb" />
            <div className="cta-band__orb cta-band__orb--2" />
            <div className="cta-band__content">
              <span className="section-label" style={{ justifyContent: 'flex-start' }}>Ready to Start?</span>
              <h2 className="cta-band__title">Let's Build Something Great Together.</h2>
              <p className="cta-band__sub">
                Have a project in mind? Let's discuss your ideas and turn them into a remarkable digital product.
              </p>
              <div className="cta-band__actions">
                <Link to="/contact"  className="btn btn-primary">Start a Conversation <ArrowRight size={16} /></Link>
                <Link to="/services" className="btn btn-ghost">Our Services</Link>
              </div>
            </div>
            <div className="cta-band__info">
              {['Free initial consultation', 'Transparent pricing', '24-hour response time', 'Dedicated project team'].map(t => (
                <div key={t} className="cta-band__info-item">
                  <CheckCircle2 size={18} /> <span>{t}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
