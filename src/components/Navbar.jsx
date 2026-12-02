import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, X, Phone, Mail } from 'lucide-react'
import './Navbar.css'

const navLinks = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/technologies', label: 'Technologies' },
  { to: '/industries', label: 'Industries' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => { setMenuOpen(false) }, [location])

  return (
    <header className={`navbar${scrolled ? ' navbar--scrolled' : ''}`}>
      {/* Top contact bar */}
      <div className="topbar">
        <div className="container topbar__inner">
          <div className="topbar__left">
            <span className="topbar__tagline">
              <span className="topbar__dot" />
              Turning Ideas Into Powerful Digital Solutions
            </span>
          </div>
          <div className="topbar__right">
            <a href="tel:+919110581825" className="topbar__link">
              <Phone size={12} />
              <span>+91 91105 81825</span>
            </a>
            <span className="topbar__sep" />
            <a href="mailto:info@snapbrio.savaan.in" className="topbar__link">
              <Mail size={12} />
              <span>info@snapbrio.savaan.in</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="navbar__main">
        <div className="container navbar__inner">
          {/* Logo */}
          <Link to="/" className="navbar__logo">
            <span className="navbar__logo-text">SnapBrio</span>
          </Link>

          {/* Desktop links */}
          <nav className="navbar__links">
            {navLinks.map(link => (
              <NavLink
                key={link.to}
                to={link.to}
                end={link.to === '/'}
                className={({ isActive }) =>
                  `navbar__link${isActive ? ' navbar__link--active' : ''}`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* CTA */}
          <Link to="/contact" className="btn btn-primary btn-sm navbar__cta">
            Get a Quote
          </Link>

          {/* Hamburger */}
          <button
            className="navbar__hamburger"
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div className={`navbar__mobile${menuOpen ? ' navbar__mobile--open' : ''}`}>
        <div className="navbar__mobile-contact">
          <a href="tel:+919110581825"><Phone size={13} /> +91 91105 81825</a>
          <a href="mailto:info@snapbrio.savaan.in"><Mail size={13} /> info@snapbrio.savaan.in</a>
        </div>
        {navLinks.map(link => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === '/'}
            className={({ isActive }) =>
              `navbar__mobile-link${isActive ? ' navbar__mobile-link--active' : ''}`
            }
          >
            {link.label}
          </NavLink>
        ))}
        <Link to="/contact" className="btn btn-primary btn-sm" style={{ marginTop: 12 }}>
          Get a Quote
        </Link>
      </div>
    </header>
  )
}
