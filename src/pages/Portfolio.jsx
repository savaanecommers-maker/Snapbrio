import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ExternalLink, Calendar, Tag, Users, TrendingUp, CheckCircle2, X } from 'lucide-react'
import './Portfolio.css'

const projects = [
  {
    id: 1,
    name: 'RetailPro',
    category: 'E-commerce',
    color: 'blue',
    year: '2024',
    duration: '4 months',
    team: '5 members',
    status: 'Completed',
    tagline: 'Full-featured online retail platform',
    desc: 'A complete e-commerce solution built for a growing retail chain, featuring multi-vendor support, real-time inventory, and an integrated loyalty programme.',
    image: null,
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe', 'AWS'],
    results: ['300% increase in online sales', '15,000+ active users', '99.9% uptime achieved', 'Mobile conversion up 42%'],
    challenge: 'The client had an outdated system that could not handle peak traffic and lacked mobile optimisation. Orders were being lost during high-demand periods.',
    solution: 'We built a scalable React + Node.js platform with server-side rendering for speed, Stripe payment integration, real-time inventory sync across 3 warehouses, and a Progressive Web App for mobile shoppers.',
    overview: 'RetailPro powers a retail chain with 12 physical stores and an online presence serving customers across India. The platform handles 500+ daily orders and integrates with their existing POS system.',
  },
  {
    id: 2,
    name: 'MedConnect',
    category: 'Healthcare',
    color: 'cyan',
    year: '2024',
    duration: '6 months',
    team: '6 members',
    status: 'Completed',
    tagline: 'Patient management & telemedicine platform',
    desc: 'A comprehensive healthcare platform for a multi-specialty clinic chain, enabling online appointments, digital health records, and video consultations.',
    image: null,
    tech: ['React', 'Python', 'PostgreSQL', 'WebRTC', 'AWS'],
    results: ['8,000+ patients onboarded', 'Appointment no-shows reduced 60%', '4.8/5 patient satisfaction', 'Paperwork reduced by 80%'],
    challenge: 'The clinic was managing appointments through phone calls and paper records, leading to scheduling conflicts, lost records, and poor patient experience.',
    solution: 'We delivered a full patient portal with online booking, video consultations via WebRTC, digitised health records with role-based access, and automated appointment reminders via SMS and email.',
    overview: 'MedConnect serves 5 clinic branches with 40+ doctors. The platform processes 200+ appointments daily and has become the primary patient-facing interface for the entire network.',
  },
  {
    id: 3,
    name: 'EduStream',
    category: 'Education',
    color: 'blue',
    year: '2024',
    duration: '5 months',
    team: '4 members',
    status: 'Completed',
    tagline: 'Live learning management system',
    desc: 'A feature-rich LMS for an ed-tech startup offering live classes, recorded courses, assessments, and auto-generated certificates.',
    image: null,
    tech: ['Next.js', 'Node.js', 'MongoDB', 'Socket.io', 'FFmpeg'],
    results: ['12,000+ enrolled students', '500+ courses published', 'Course completion rate 68%', 'Revenue grew 4x in 6 months'],
    challenge: 'The client was using third-party platforms like Zoom and Google Classroom separately, with no unified dashboard for students or instructors and no way to sell courses directly.',
    solution: 'We built a unified platform with live streaming via Socket.io, a course builder for instructors, Razorpay payment integration for course sales, progress tracking, quizzes, and PDF certificate generation.',
    overview: 'EduStream serves learners across India and Southeast Asia with courses in technology, design, and business. The platform supports 50+ concurrent live sessions and stores 2TB+ of video content.',
  },
  {
    id: 4,
    name: 'FleetOps',
    category: 'Logistics',
    color: 'cyan',
    year: '2023',
    duration: '5 months',
    team: '5 members',
    status: 'Completed',
    tagline: 'Real-time fleet tracking & route optimisation',
    desc: 'An end-to-end fleet management platform for a logistics company managing 200+ vehicles, with live GPS tracking, route optimisation, and driver apps.',
    image: null,
    tech: ['React', 'Node.js', 'PostgreSQL', 'Google Maps API', 'React Native'],
    results: ['Fuel costs reduced 22%', 'On-time deliveries up 35%', '200+ vehicles tracked live', 'Driver productivity up 28%'],
    challenge: 'The logistics company was managing fleet operations entirely through phone calls and spreadsheets. There was no visibility into vehicle locations, fuel usage, or delivery status in real time.',
    solution: 'We built a web dashboard for operations managers with live GPS tracking, automated route optimisation, fuel monitoring, and a React Native driver app for delivery confirmation and navigation.',
    overview: 'FleetOps manages a fleet of 220 vehicles across 8 cities. The platform processes 1,500+ deliveries daily and has integrations with the client\'s warehouse management and billing systems.',
  },
  {
    id: 5,
    name: 'FinDash',
    category: 'Finance',
    color: 'blue',
    year: '2023',
    duration: '3 months',
    team: '3 members',
    status: 'Completed',
    tagline: 'Financial analytics & reporting dashboard',
    desc: 'A business intelligence dashboard for an SME, consolidating data from multiple sources into real-time financial reports, forecasts, and expense tracking.',
    image: null,
    tech: ['React', 'Python', 'PostgreSQL', 'Chart.js', 'Pandas'],
    results: ['Manual reporting time cut 90%', 'Cash flow forecasting accuracy 94%', 'Finance team of 3 → 1 analyst', 'Board reporting automated'],
    challenge: 'The finance team was spending 3 days each month manually compiling reports from 6 different data sources into Excel. Errors were common and decisions were always delayed.',
    solution: 'We built an automated analytics dashboard in Python and React that pulls from all data sources, generates real-time P&L statements, cash flow forecasts, and budget-vs-actual reports with one-click PDF export.',
    overview: 'FinDash is used daily by the CFO and finance team of a manufacturing company with ₹50Cr annual revenue. It connects to their ERP, banking APIs, and CRM to provide a single financial source of truth.',
  },
  {
    id: 6,
    name: 'BizFlow ERP',
    category: 'Enterprise',
    color: 'cyan',
    year: '2023',
    duration: '8 months',
    team: '7 members',
    status: 'Completed',
    tagline: 'Custom ERP for mid-size manufacturing',
    desc: 'A fully customised ERP system replacing legacy software for a manufacturing firm, covering HR, procurement, inventory, production, and finance in one platform.',
    image: null,
    tech: ['React', 'Java', 'PostgreSQL', 'Docker', 'AWS'],
    results: ['Replaced 4 legacy systems', '40% operational cost reduction', '600+ employees on platform', 'Full audit trail compliance'],
    challenge: 'The client was running 4 disconnected legacy software systems — one each for HR, inventory, production, and accounts — resulting in data silos, duplicate entry, and no cross-department visibility.',
    solution: 'We delivered a unified ERP with modules for HR & payroll, procurement & vendor management, production scheduling, real-time inventory, and financial accounting — all sharing a single database.',
    overview: 'BizFlow ERP serves a manufacturing firm with 600+ employees across 2 plants. The system processes 1,000+ purchase orders monthly and generates automated compliance reports for audits.',
  },
]

const filters = ['All', 'E-commerce', 'Healthcare', 'Education', 'Logistics', 'Finance', 'Enterprise']

const catColor = {
  'E-commerce': 'blue',
  'Healthcare':  'cyan',
  'Education':   'blue',
  'Logistics':   'cyan',
  'Finance':     'blue',
  'Enterprise':  'cyan',
}

export default function Portfolio() {
  const [active, setActive] = useState('All')
  const [modal, setModal] = useState(null)

  const filtered = active === 'All' ? projects : projects.filter(p => p.category === active)

  return (
    <div className="portfolio-page">
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="section-label">Our Work</span>
          <h1 className="section-title" style={{ fontSize: 'clamp(2rem, 5vw, 3.25rem)' }}>
            Projects &amp; <span className="gradient-text">Case Studies</span>
          </h1>
          <div className="divider" />
          <p className="section-subtitle" style={{ maxWidth: 650 }}>
            Real projects, real results. Here's a selection of digital solutions we've built for clients across industries — from startups to established enterprises.
          </p>
        </div>
      </section>

      {/* Stats bar */}
      <section className="port-stats">
        <div className="container">
          <div className="port-stats__grid">
            {[
              { value: '6+', label: 'Case Studies' },
              { value: '50+', label: 'Total Projects' },
              { value: '30+', label: 'Happy Clients' },
              { value: '6', label: 'Industries Served' },
            ].map(s => (
              <div key={s.label} className="port-stats__item">
                <span className="port-stats__value">{s.value}</span>
                <span className="port-stats__label">{s.label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Filter tabs */}
      <section className="section" style={{ paddingBottom: 0 }}>
        <div className="container">
          <div className="port-filters">
            {filters.map(f => (
              <button
                key={f}
                className={`port-filter${active === f ? ' port-filter--active' : ''}`}
                onClick={() => setActive(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects grid */}
      <section className="section" style={{ paddingTop: 40 }}>
        <div className="container">
          <div className="port-grid">
            {filtered.map(p => (
              <div key={p.id} className="port-card card">
                {/* Card header visual */}
                <div className={`port-card__visual port-card__visual--${p.color}`}>
                  <span className="port-card__visual-name">{p.name}</span>
                  <span className={`port-card__visual-cat badge${p.color === 'cyan' ? ' badge-cyan' : ''}`}>
                    {p.category}
                  </span>
                </div>

                <div className="port-card__body">
                  <div className="port-card__meta">
                    <span><Calendar size={12} /> {p.year}</span>
                    <span><Tag size={12} /> {p.duration}</span>
                    <span className="port-card__status">
                      <CheckCircle2 size={12} /> {p.status}
                    </span>
                  </div>

                  <h3 className="port-card__title">{p.name}</h3>
                  <p className="port-card__tagline">{p.tagline}</p>
                  <p className="port-card__desc">{p.desc}</p>

                  <div className="port-card__tech">
                    {p.tech.slice(0, 4).map(t => (
                      <span key={t} className="port-card__tech-pill">{t}</span>
                    ))}
                    {p.tech.length > 4 && (
                      <span className="port-card__tech-pill">+{p.tech.length - 4}</span>
                    )}
                  </div>

                  <div className="port-card__results">
                    {p.results.slice(0, 2).map(r => (
                      <div key={r} className="port-card__result">
                        <TrendingUp size={13} />
                        <span>{r}</span>
                      </div>
                    ))}
                  </div>

                  <button className="port-card__btn" onClick={() => setModal(p)}>
                    View Case Study <ArrowRight size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-sm" style={{ background: 'var(--navy-mid)', borderTop: '1px solid rgba(255,255,255,0.05)', marginTop: 60 }}>
        <div className="container text-center">
          <h2 className="section-title">Want to Be Our Next Success Story?</h2>
          <p className="section-subtitle" style={{ margin: '0 auto 32px' }}>
            Let's work together to build your next digital product.
          </p>
          <Link to="/contact" className="btn btn-primary">
            Start a Project <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Case Study Modal */}
      {modal && (
        <div className="cs-modal-overlay" onClick={() => setModal(null)}>
          <div className="cs-modal" onClick={e => e.stopPropagation()}>
            <button className="cs-modal__close" onClick={() => setModal(null)}>
              <X size={20} />
            </button>

            <div className={`cs-modal__header cs-modal__header--${modal.color}`}>
              <div className="cs-modal__header-inner">
                <span className={`badge${modal.color === 'cyan' ? ' badge-cyan' : ''}`}>{modal.category}</span>
                <h2 className="cs-modal__title">{modal.name}</h2>
                <p className="cs-modal__tagline">{modal.tagline}</p>
                <div className="cs-modal__meta">
                  <span><Calendar size={13} /> {modal.year}</span>
                  <span><Tag size={13} /> {modal.duration}</span>
                  <span><Users size={13} /> Team of {modal.team}</span>
                  <span><CheckCircle2 size={13} /> {modal.status}</span>
                </div>
              </div>
            </div>

            <div className="cs-modal__body">
              <div className="cs-modal__section">
                <h3>Project Overview</h3>
                <p>{modal.overview}</p>
              </div>

              <div className="cs-modal__two-col">
                <div className="cs-modal__section">
                  <h3>The Challenge</h3>
                  <p>{modal.challenge}</p>
                </div>
                <div className="cs-modal__section">
                  <h3>Our Solution</h3>
                  <p>{modal.solution}</p>
                </div>
              </div>

              <div className="cs-modal__section">
                <h3>Results Achieved</h3>
                <div className="cs-modal__results">
                  {modal.results.map(r => (
                    <div key={r} className="cs-modal__result">
                      <TrendingUp size={16} />
                      <span>{r}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="cs-modal__section">
                <h3>Technologies Used</h3>
                <div className="cs-modal__tech">
                  {modal.tech.map(t => (
                    <span key={t} className="badge">{t}</span>
                  ))}
                </div>
              </div>

              <div className="cs-modal__footer">
                <Link to="/contact" className="btn btn-primary" onClick={() => setModal(null)}>
                  Build Something Similar <ArrowRight size={16} />
                </Link>
                <button className="btn btn-ghost" onClick={() => setModal(null)}>
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
