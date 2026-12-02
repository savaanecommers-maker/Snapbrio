import { Link } from 'react-router-dom'
import { Target, Eye, Heart, ArrowRight, CheckCircle2 } from 'lucide-react'
import './About.css'

const mvv = [
  {
    icon: Target,
    title: 'Our Mission',
    text: 'To empower businesses through innovative technology, intelligent software, and digital solutions that simplify operations and create meaningful business value.',
    color: 'blue',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    text: 'To become a trusted global technology partner recognized for innovation, quality, reliability, and excellence in software development.',
    color: 'cyan',
  },
  {
    icon: Heart,
    title: 'Our Values',
    text: 'Innovation, transparency, customer satisfaction, teamwork, quality, continuous learning, and long-term relationships.',
    color: 'blue',
  },
]

const whyUs = [
  'Business-focused technology solutions',
  'Customized software tailored to requirements',
  'Modern and scalable application architecture',
  'User-friendly and responsive designs',
  'Focus on security and performance',
  'Transparent project communication',
  'Ongoing technical support and maintenance',
  'Solutions designed for long-term business growth',
]

export default function About() {
  return (
    <div className="about">
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="section-label">Who We Are</span>
          <h1 className="section-title" style={{ fontSize: 'clamp(2rem, 5vw, 3.25rem)' }}>
            About <span className="gradient-text">SnapBrio</span>
          </h1>
          <div className="divider" />
          <p className="section-subtitle" style={{ maxWidth: 700 }}>
            A technology-focused software development and digital solutions company committed to helping businesses transform their ideas into innovative, scalable, and reliable digital products.
          </p>
        </div>
      </section>

      {/* Company Story */}
      <section className="section">
        <div className="container">
          <div className="about__story">
            <div className="about__story-text">
              <span className="section-label">Our Story</span>
              <h2 className="section-title">Bridging Business Challenges with Technology</h2>
              <div className="divider" />
              <p>
                SnapBrio is a technology-focused software development and digital solutions company committed to helping businesses transform their ideas into innovative, scalable, and reliable digital products.
              </p>
              <p>
                We specialize in delivering end-to-end technology solutions, including custom software development, website development, mobile application development, e-commerce platforms, artificial intelligence, machine learning, cloud computing, and business automation.
              </p>
              <p>
                Our goal is to bridge the gap between business challenges and technology by developing smart, practical, and future-ready digital solutions.
              </p>
              <p>
                At SnapBrio, we combine creativity, technical expertise, and strategic thinking to build solutions that improve business operations, enhance customer experiences, and support long-term growth.
              </p>
              <p>
                Whether you are a startup looking to launch your first digital product or an established organization seeking digital transformation, SnapBrio provides technology solutions designed around your business objectives.
              </p>
            </div>
            <div className="about__story-visual">
              <div className="about__visual-card">
                <div className="about__visual-inner">
                  <div className="about__visual-title">SnapBrio</div>
                  <div className="about__visual-tagline">Innovate. Develop. Transform.</div>
                  <div className="about__visual-stats">
                    <div><span>50+</span><small>Projects</small></div>
                    <div><span>30+</span><small>Clients</small></div>
                    <div><span>5+</span><small>Years</small></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission Vision Values */}
      <section className="section" style={{ background: 'var(--navy-mid)', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: 56 }}>
            <span className="section-label">Our Foundation</span>
            <h2 className="section-title">Mission, Vision &amp; Values</h2>
          </div>
          <div className="grid-3">
            {mvv.map(({ icon: Icon, title, text, color }) => (
              <div key={title} className="card mvv-card">
                <div className={`icon-box${color === 'cyan' ? ' icon-box-cyan' : ''}`}>
                  <Icon size={22} />
                </div>
                <h3 className="mvv-card__title">{title}</h3>
                <p className="mvv-card__text">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why SnapBrio */}
      <section className="section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 48 }}>
            <span className="section-label">Why Choose Us</span>
            <h2 className="section-title">What Makes SnapBrio Different</h2>
          </div>
          <div className="about__why-grid">
            {whyUs.map(item => (
              <div key={item} className="about__why-item">
                <CheckCircle2 size={18} style={{ color: 'var(--cyan)', flexShrink: 0, marginTop: 2 }} />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-sm">
        <div className="container text-center">
          <h2 className="section-title">Ready to Work With Us?</h2>
          <p className="section-subtitle" style={{ margin: '0 auto 32px' }}>
            Let's discuss your project and explore how SnapBrio can help you achieve your business goals.
          </p>
          <Link to="/contact" className="btn btn-primary">
            Get In Touch <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  )
}
