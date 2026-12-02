import { Link } from 'react-router-dom'
import { ShoppingBag, Heart, BookOpen, TrendingUp, Truck, Building2, ArrowRight } from 'lucide-react'
import './Industries.css'

const industries = [
  {
    icon: ShoppingBag,
    title: 'E-commerce & Retail',
    desc: 'Online stores, shopping platforms and inventory systems.',
    detail: 'We build scalable e-commerce platforms with product catalogs, payment gateways, order management, inventory tracking, and customer portals for retail businesses of all sizes.',
    solutions: ['Online Store Development', 'Inventory Management', 'Payment Integration', 'Customer Portals'],
  },
  {
    icon: Heart,
    title: 'Healthcare',
    desc: 'Healthcare platforms, appointment systems and management software.',
    detail: 'Digital solutions for clinics, hospitals, and healthcare providers including patient management, appointment scheduling, medical records, and telemedicine platforms.',
    solutions: ['Patient Management Systems', 'Appointment Scheduling', 'Medical Records', 'Telemedicine Platforms'],
  },
  {
    icon: BookOpen,
    title: 'Education',
    desc: 'Learning management systems and educational applications.',
    detail: 'Technology solutions for educational institutions, online learning platforms, e-learning content delivery, student management, and virtual classroom tools.',
    solutions: ['Learning Management Systems', 'E-learning Platforms', 'Student Portals', 'Assessment Tools'],
  },
  {
    icon: TrendingUp,
    title: 'Finance & Fintech',
    desc: 'Financial applications, dashboards and business automation.',
    detail: 'Secure financial software, accounting systems, expense management, payment solutions, and business intelligence dashboards for finance and fintech companies.',
    solutions: ['Financial Dashboards', 'Accounting Software', 'Payment Solutions', 'Business Intelligence'],
  },
  {
    icon: Truck,
    title: 'Logistics & Transportation',
    desc: 'Fleet management, tracking and delivery platforms.',
    detail: 'End-to-end logistics solutions including fleet tracking, route optimization, delivery management, warehouse systems, and supply chain visibility tools.',
    solutions: ['Fleet Management', 'Route Optimization', 'Delivery Tracking', 'Warehouse Systems'],
  },
  {
    icon: Building2,
    title: 'Enterprise Businesses',
    desc: 'ERP, CRM and customized enterprise software.',
    detail: 'Comprehensive enterprise solutions including ERP systems, CRM platforms, HR management, employee portals, and customized workflow automation for large organizations.',
    solutions: ['ERP Systems', 'CRM Platforms', 'HR Management', 'Workflow Automation'],
  },
]

export default function Industries() {
  return (
    <div className="industries-page">
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="section-label">Who We Serve</span>
          <h1 className="section-title" style={{ fontSize: 'clamp(2rem, 5vw, 3.25rem)' }}>
            Industries <span className="gradient-text">We Serve</span>
          </h1>
          <div className="divider" />
          <p className="section-subtitle" style={{ maxWidth: 650 }}>
            We deliver industry-specific digital solutions tailored to the unique challenges and opportunities of each sector.
          </p>
        </div>
      </section>

      {/* Industries Grid */}
      <section className="section">
        <div className="container">
          <div className="industries-grid">
            {industries.map(({ icon: Icon, title, desc, detail, solutions }) => (
              <div key={title} className="industry-card card">
                <div className="industry-card__top">
                  <div className="icon-box icon-box-cyan">
                    <Icon size={22} />
                  </div>
                  <div>
                    <h2 className="industry-card__title">{title}</h2>
                    <p className="industry-card__tagline">{desc}</p>
                  </div>
                </div>
                <p className="industry-card__detail">{detail}</p>
                <div className="industry-card__solutions">
                  {solutions.map(s => (
                    <span key={s} className="badge badge-cyan">{s}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-sm" style={{ background: 'var(--navy-mid)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container text-center">
          <h2 className="section-title">Your Industry Not Listed?</h2>
          <p className="section-subtitle" style={{ margin: '0 auto 32px' }}>
            We work across many sectors. Let's talk about how we can help your business.
          </p>
          <Link to="/contact" className="btn btn-primary">
            Contact Us <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  )
}
