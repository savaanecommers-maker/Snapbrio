import { Link } from 'react-router-dom'
import { Mail, Phone, MapPin, ArrowRight, Twitter, Linkedin, Github, Instagram } from 'lucide-react'
import './Footer.css'

const quickLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/services', label: 'Services' },
  { to: '/technologies', label: 'Technologies' },
  { to: '/industries', label: 'Industries' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/careers', label: 'Careers' },
  { to: '/blog', label: 'Blog' },
]

const services = [
  { label: 'Custom Software Development', to: '/services' },
  { label: 'Website Design & Development', to: '/services' },
  { label: 'Mobile App Development',       to: '/services' },
  { label: 'E-commerce Development',       to: '/services' },
  { label: 'AI & Machine Learning',        to: '/services' },
  { label: 'Cloud Computing & DevOps',     to: '/services' },
]

export default function Footer() {
  return (
    <footer className="footer">
      {/* Top glow line */}
      <div className="footer__glow-line" />

      <div className="container">
        <div className="footer__grid">

          {/* Brand column */}
          <div className="footer__brand">
            <Link to="/" className="footer__logo">
              <span className="footer__logo-text">SnapBrio</span>
            </Link>
            <p className="footer__tagline">Turning Ideas Into Powerful Digital Solutions.</p>
            <p className="footer__desc">
              We help businesses across India and internationally transform ideas into scalable, reliable digital products through smart technology solutions.
            </p>
            <div className="footer__socials">
              <a href="#" aria-label="LinkedIn"  className="footer__social"><Linkedin  size={15} /></a>
              <a href="#" aria-label="Twitter"   className="footer__social"><Twitter   size={15} /></a>
              <a href="#" aria-label="Instagram" className="footer__social"><Instagram size={15} /></a>
              <a href="#" aria-label="GitHub"    className="footer__social"><Github    size={15} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer__col">
            <h4 className="footer__heading">Quick Links</h4>
            <ul className="footer__list">
              {quickLinks.map(link => (
                <li key={link.to}>
                  <Link to={link.to} className="footer__link">
                    <ArrowRight size={13} />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="footer__col">
            <h4 className="footer__heading">Our Services</h4>
            <ul className="footer__list">
              {services.map(s => (
                <li key={s.label}>
                  <Link to={s.to} className="footer__link">
                    <ArrowRight size={13} />
                    {s.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="footer__col">
            <h4 className="footer__heading">Get In Touch</h4>
            <ul className="footer__contact-list">
              <li>
                <span className="footer__contact-icon"><Mail size={15} /></span>
                <div>
                  <small>Email</small>
                  <a href="mailto:info@snapbrio.savaan.in">info@snapbrio.savaan.in</a>
                </div>
              </li>
              <li>
                <span className="footer__contact-icon footer__contact-icon--cyan"><Phone size={15} /></span>
                <div>
                  <small>Phone</small>
                  <a href="tel:+919110581825">+91 91105 81825</a>
                </div>
              </li>
              <li>
                <span className="footer__contact-icon"><MapPin size={15} /></span>
                <div>
                  <small>Coverage</small>
                  <span>India &amp; International</span>
                </div>
              </li>
            </ul>
            <Link to="/contact" className="footer__cta-btn">
              Start a Project <ArrowRight size={14} />
            </Link>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="footer__bottom">
          <p>© 2025 SnapBrio. All rights reserved.</p>
          <div className="footer__bottom-links">
            <span>Privacy Policy</span>
            <span className="footer__bottom-sep">·</span>
            <span>Terms of Service</span>
          </div>
          <p className="footer__bottom-right">Built with passion for digital innovation.</p>
        </div>
      </div>
    </footer>
  )
}
