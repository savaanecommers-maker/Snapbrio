import { Link } from 'react-router-dom'
import {
  Code2, Globe, Smartphone, ShoppingCart, Brain, Cloud,
  Palette, Database, Megaphone, ArrowRight
} from 'lucide-react'
import './Services.css'

const services = [
  {
    id: 'custom-software',
    icon: Code2,
    title: 'Custom Software Development',
    desc: 'We develop customized software applications according to business requirements, including management systems, automation platforms, business applications, and enterprise software.',
    features: ['Business Management Systems', 'Automation Platforms', 'Enterprise Applications', 'API Development & Integration'],
  },
  {
    id: 'web-development',
    icon: Globe,
    title: 'Website Design & Development',
    desc: 'Professional, responsive, fast-loading websites designed to strengthen your online presence. We build corporate websites, business portals, landing pages, web applications, and custom platforms.',
    features: ['Corporate Websites', 'Business Portals', 'Landing Pages', 'Web Applications'],
  },
  {
    id: 'mobile-apps',
    icon: Smartphone,
    title: 'Mobile Application Development',
    desc: 'Android and iOS application development with intuitive interfaces, secure architecture, and scalable functionality for modern businesses.',
    features: ['Android Development', 'iOS Development', 'Cross-platform Apps', 'React Native & Flutter'],
  },
  {
    id: 'ecommerce',
    icon: ShoppingCart,
    title: 'E-commerce Development',
    desc: 'Complete online shopping platforms with product management, shopping carts, payment integration, order management, inventory systems, and customer dashboards.',
    features: ['Product Management', 'Payment Integration', 'Order Management', 'Customer Dashboards'],
  },
  {
    id: 'ai-ml',
    icon: Brain,
    title: 'AI & Machine Learning',
    desc: 'Intelligent applications, AI chatbots, recommendation engines, predictive analytics, business automation, and machine learning solutions.',
    features: ['AI Chatbots', 'Predictive Analytics', 'Recommendation Engines', 'Process Automation'],
  },
  {
    id: 'cloud-devops',
    icon: Cloud,
    title: 'Cloud Computing & DevOps',
    desc: 'Cloud infrastructure, AWS deployment, server management, database solutions, CI/CD pipelines, monitoring, and application maintenance.',
    features: ['AWS & Google Cloud', 'CI/CD Pipelines', 'Server Management', 'Application Monitoring'],
  },
  {
    id: 'ui-ux',
    icon: Palette,
    title: 'UI/UX Design',
    desc: 'User-focused digital experiences, wireframes, prototypes, website interfaces, mobile app designs, and design systems.',
    features: ['Wireframes & Prototypes', 'Mobile App Design', 'Design Systems', 'User Research'],
  },
  {
    id: 'erp-crm',
    icon: Database,
    title: 'ERP & CRM Development',
    desc: 'Business management systems, customer relationship management, employee management, sales tracking, reporting, and workflow automation.',
    features: ['ERP Systems', 'CRM Platforms', 'Sales Tracking', 'Workflow Automation'],
  },
  {
    id: 'digital-marketing',
    icon: Megaphone,
    title: 'Digital Marketing & SEO',
    desc: 'Search engine optimization, website performance, content strategy, online visibility, and digital growth solutions.',
    features: ['Search Engine Optimization', 'Content Strategy', 'Performance Analytics', 'Online Visibility'],
  },
]

export default function Services() {
  return (
    <div className="services-page">
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="section-label">What We Offer</span>
          <h1 className="section-title" style={{ fontSize: 'clamp(2rem, 5vw, 3.25rem)' }}>
            Our <span className="gradient-text">Services</span>
          </h1>
          <div className="divider" />
          <p className="section-subtitle" style={{ maxWidth: 650 }}>
            End-to-end technology solutions covering every aspect of digital product development — from idea to launch and beyond.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section">
        <div className="container">
          <div className="services-grid">
            {services.map(({ id, icon: Icon, title, desc, features }) => (
              <div key={id} id={id} className="service-detail-card card">
                <div className="service-detail-card__header">
                  <div className="icon-box">
                    <Icon size={22} />
                  </div>
                  <h2 className="service-detail-card__title">{title}</h2>
                </div>
                <p className="service-detail-card__desc">{desc}</p>
                <ul className="service-detail-card__features">
                  {features.map(f => (
                    <li key={f}>
                      <span className="service-detail-card__dot" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-sm" style={{ background: 'var(--navy-mid)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container text-center">
          <h2 className="section-title">Not Sure Which Service You Need?</h2>
          <p className="section-subtitle" style={{ margin: '0 auto 32px' }}>
            Tell us about your project and we'll recommend the right solution.
          </p>
          <Link to="/contact" className="btn btn-primary">
            Discuss Your Project <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  )
}
