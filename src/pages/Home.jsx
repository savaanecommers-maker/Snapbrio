import { Link } from 'react-router-dom'
import {
  Code2, Globe, Smartphone, ShoppingCart, Brain, Cloud,
  Palette, Database, Megaphone, ArrowRight, ChevronRight,
  Layers, Shield, Zap, TrendingUp, MessageSquare, Headphones,
  Settings, CheckCircle2, Star, Users, Award, Clock
} from 'lucide-react'
import './Home.css'

const services = [
  { icon: Code2,         title: 'Custom Software',         desc: 'Tailored software applications built to your exact business requirements and workflows.' },
  { icon: Globe,         title: 'Web Development',          desc: 'Professional, responsive websites and web apps that strengthen your online presence.' },
  { icon: Smartphone,    title: 'Mobile Apps',              desc: 'Android and iOS apps with intuitive interfaces, secure architecture, and scalable functionality.' },
  { icon: ShoppingCart,  title: 'E-commerce',               desc: 'Complete online shopping platforms with payment integration and inventory management.' },
  { icon: Brain,         title: 'AI & Machine Learning',    desc: 'Intelligent applications, chatbots, predictive analytics, and business automation.' },
  { icon: Cloud,         title: 'Cloud & DevOps',           desc: 'Cloud infrastructure, AWS deployment, CI/CD pipelines, and application maintenance.' },
]

const whyUs = [
  { icon: Layers,       text: 'Business-focused technology solutions' },
  { icon: Settings,     text: 'Customized software tailored to requirements' },
  { icon: Zap,          text: 'Modern and scalable application architecture' },
  { icon: Palette,      text: 'User-friendly and responsive designs' },
  { icon: Shield,       text: 'Focus on security and performance' },
  { icon: MessageSquare,text: 'Transparent project communication' },
  { icon: Headphones,   text: 'Ongoing technical support and maintenance' },
  { icon: TrendingUp,   text: 'Solutions designed for long-term growth' },
]

const steps = [
  { n: '01', title: 'Requirement Analysis',  desc: "We understand your business, objectives, and technical requirements in depth." },
  { n: '02', title: 'Planning & Strategy',   desc: 'Project scope, technology selection, architecture, and timelines are prepared.' },
  { n: '03', title: 'UI/UX Design',          desc: 'Wireframes, prototypes, and user-friendly interfaces are created.' },
  { n: '04', title: 'Development',           desc: 'Software is built using the right technologies and industry best practices.' },
  { n: '05', title: 'Testing & QA',          desc: 'Functionality, security, compatibility, and performance are rigorously tested.' },
  { n: '06', title: 'Deployment',            desc: 'The completed solution is deployed to the required infrastructure.' },
  { n: '07', title: 'Maintenance & Support', desc: 'Updates, troubleshooting, improvements, and ongoing support are provided.' },
]

const stats = [
  { value: '50+',  label: 'Projects Delivered', icon: Award },
  { value: '30+',  label: 'Happy Clients',       icon: Users },
  { value: '5+',   label: 'Years Experience',    icon: Clock },
  { value: '15+',  label: 'Technologies',        icon: Zap   },
]

const techBadges = ['React', 'Next.js', 'Node.js', 'Python', 'Flutter', 'AWS', 'MongoDB', 'TensorFlow']

export default function Home() {
  return (
    <div className="home">

      {/* ===== HERO ===== */}
      <section className="hero">
        <div className="hero__bg">
          <div className="hero__orb-1" />
          <div className="hero__orb-2" />
          <div className="hero__orb-3" />
          <div className="hero__grid-lines" />
        </div>

        <div className="container hero__content">
          <div className="hero__badge fade-in">
            <span className="hero__badge-dot" />
            Software Development &amp; IT Solutions
          </div>

          <h1 className="hero__title fade-in fade-in-delay-1">
            Building Digital Solutions<br />
            <span className="gradient-text">for Tomorrow.</span>
          </h1>

          <p className="hero__sub fade-in fade-in-delay-2">
            We transform your business ideas into powerful websites, mobile applications,
            custom software, and intelligent AI-powered solutions that drive real growth.
          </p>

          <div className="hero__actions fade-in fade-in-delay-3">
            <Link to="/contact" className="btn btn-primary hero__btn-primary">
              Start Your Project <ArrowRight size={16} />
            </Link>
            <Link to="/services" className="btn btn-ghost">
              Explore Services
            </Link>
          </div>

          <div className="hero__tech-row fade-in fade-in-delay-4">
            <span className="hero__tech-label">Tech we use:</span>
            {techBadges.map(t => (
              <span key={t} className="hero__tech-chip">{t}</span>
            ))}
          </div>
        </div>

        {/* Floating card */}
        <div className="hero__float-card fade-in fade-in-delay-3">
          <div className="hero__float-card-inner">
            <div className="hero__float-top">
              <span className="hero__float-dot" />
              <span>Project in progress</span>
            </div>
            <div className="hero__float-title">E-commerce Platform</div>
            <div className="hero__float-bar">
              <div className="hero__float-fill" style={{ width: '72%' }} />
            </div>
            <div className="hero__float-meta">
              <span>Development</span>
              <span>72%</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===== STATS ===== */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map(({ value, label, icon: Icon }) => (
              <div key={label} className="stat-item">
                <div className="stat-item__icon">
                  <Icon size={20} />
                </div>
                <div className="stat-item__body">
                  <span className="stat-item__value">{value}</span>
                  <span className="stat-item__label">{label}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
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
                <div className="icon-box">
                  <Icon size={22} />
                </div>
                <h3 className="service-home-card__title">{title}</h3>
                <p className="service-home-card__desc">{desc}</p>
                <div className="service-home-card__arrow">
                  <ChevronRight size={16} />
                </div>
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

      {/* ===== WHY US ===== */}
      <section className="section why-section">
        <div className="container">
          <div className="why-layout">
            <div className="why-left">
              <span className="section-label">Why SnapBrio</span>
              <h2 className="section-title">The Right Technology Partner for Your Business</h2>
              <div className="divider" />
              <p className="why-left__body">
                At SnapBrio, we combine creativity, technical expertise, and strategic thinking to build solutions that improve business operations, enhance customer experiences, and support long-term growth.
              </p>
              <div className="why-left__cta">
                <Link to="/about" className="btn btn-outline">
                  Learn About Us <ArrowRight size={16} />
                </Link>
                <Link to="/contact" className="btn btn-ghost">
                  Get a Quote
                </Link>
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

      {/* ===== PROCESS ===== */}
      <section className="section process-section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 60 }}>
            <span className="section-label">How We Work</span>
            <h2 className="section-title">Our Development Process</h2>
            <p className="section-subtitle">
              A structured, transparent approach ensuring quality delivery at every stage of your project.
            </p>
          </div>
          <div className="process-track">
            {steps.map((s, i) => (
              <div key={s.n} className="process-node">
                <div className="process-node__badge">{s.n}</div>
                {i < steps.length - 1 && <div className="process-node__line" />}
                <div className="process-node__card">
                  <h4 className="process-node__title">{s.title}</h4>
                  <p className="process-node__desc">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== CTA BANNER ===== */}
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
                <Link to="/contact" className="btn btn-primary">
                  Start a Conversation <ArrowRight size={16} />
                </Link>
                <Link to="/services" className="btn btn-ghost">
                  Our Services
                </Link>
              </div>
            </div>
            <div className="cta-band__info">
              <div className="cta-band__info-item">
                <CheckCircle2 size={18} />
                <span>Free initial consultation</span>
              </div>
              <div className="cta-band__info-item">
                <CheckCircle2 size={18} />
                <span>Transparent pricing</span>
              </div>
              <div className="cta-band__info-item">
                <CheckCircle2 size={18} />
                <span>24-hour response time</span>
              </div>
              <div className="cta-band__info-item">
                <CheckCircle2 size={18} />
                <span>Dedicated project team</span>
              </div>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}
