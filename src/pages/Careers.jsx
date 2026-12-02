import { Link } from 'react-router-dom'
import { MapPin, Clock, ArrowRight, Users, Lightbulb, Rocket } from 'lucide-react'
import './Careers.css'

const openings = [
  {
    title: 'Full Stack Developer',
    type: 'Full-time',
    location: 'Remote / India',
    skills: ['React', 'Node.js', 'MongoDB', 'REST APIs'],
    desc: 'Build scalable web applications and APIs for client projects. Collaborate with designers and project managers to deliver high-quality digital products.',
  },
  {
    title: 'UI/UX Designer',
    type: 'Full-time',
    location: 'Remote / India',
    skills: ['Figma', 'Prototyping', 'User Research', 'Design Systems'],
    desc: 'Create intuitive, beautiful user experiences for web and mobile applications. Work closely with developers to ensure pixel-perfect implementation.',
  },
  {
    title: 'Mobile App Developer',
    type: 'Full-time',
    location: 'Remote / India',
    skills: ['Flutter', 'React Native', 'Kotlin', 'iOS/Android'],
    desc: 'Develop cross-platform and native mobile applications for clients across industries. Write clean, performant code with strong attention to UX.',
  },
]

const perks = [
  { icon: Rocket, title: 'Work on Exciting Projects', desc: 'Build real products for real businesses across diverse industries.' },
  { icon: Lightbulb, title: 'Learning & Growth', desc: 'Access to learning resources, mentorship, and opportunities to work with cutting-edge technologies.' },
  { icon: Users, title: 'Collaborative Culture', desc: 'A supportive team environment where every voice is valued and ideas are welcomed.' },
]

export default function Careers() {
  return (
    <div className="careers-page">
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="section-label">Join Our Team</span>
          <h1 className="section-title" style={{ fontSize: 'clamp(2rem, 5vw, 3.25rem)' }}>
            Careers at <span className="gradient-text">SnapBrio</span>
          </h1>
          <div className="divider" />
          <p className="section-subtitle" style={{ maxWidth: 650 }}>
            We're looking for passionate, talented people who love building great software and want to make a real impact. Join a team that values creativity, collaboration, and continuous learning.
          </p>
        </div>
      </section>

      {/* Perks */}
      <section className="section-sm" style={{ background: 'var(--navy-mid)', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container">
          <div className="grid-3">
            {perks.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="card" style={{ textAlign: 'center', alignItems: 'center', display: 'flex', flexDirection: 'column' }}>
                <div className="icon-box icon-box-cyan" style={{ margin: '0 auto 16px' }}>
                  <Icon size={22} />
                </div>
                <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.0625rem', fontWeight: 700, color: 'var(--white)', marginBottom: 10 }}>{title}</h3>
                <p style={{ fontSize: '0.875rem', color: 'var(--gray-500)', lineHeight: 1.65 }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Openings */}
      <section className="section">
        <div className="container">
          <div className="text-center" style={{ marginBottom: 48 }}>
            <span className="section-label">Open Positions</span>
            <h2 className="section-title">Current Openings</h2>
          </div>
          <div className="openings-list">
            {openings.map(({ title, type, location, skills, desc }) => (
              <div key={title} className="opening-card card">
                <div className="opening-card__header">
                  <div>
                    <h3 className="opening-card__title">{title}</h3>
                    <div className="opening-card__meta">
                      <span><MapPin size={13} /> {location}</span>
                      <span><Clock size={13} /> {type}</span>
                    </div>
                  </div>
                  <Link to="/contact" className="btn btn-primary btn-sm">
                    Apply Now <ArrowRight size={14} />
                  </Link>
                </div>
                <p className="opening-card__desc">{desc}</p>
                <div className="opening-card__skills">
                  {skills.map(s => (
                    <span key={s} className="badge">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* No Role CTA */}
      <section className="section-sm">
        <div className="container">
          <div className="careers-open-cta">
            <div>
              <h3>Don't see a suitable role?</h3>
              <p>We're always open to meeting talented people. Send us your CV and tell us how you can contribute to the team.</p>
            </div>
            <Link to="/contact" className="btn btn-outline" style={{ flexShrink: 0 }}>
              Send Your CV <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
