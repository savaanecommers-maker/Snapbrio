import { useState } from 'react'
import { Mail, Phone, Clock, Send, CheckCircle } from 'lucide-react'
import './Contact.css'

const serviceOptions = [
  'Custom Software Development',
  'Website Design & Development',
  'Mobile App Development',
  'E-commerce Development',
  'AI & Machine Learning',
  'Cloud Computing & DevOps',
  'UI/UX Design',
  'ERP & CRM Development',
  'Digital Marketing & SEO',
  'Other',
]

const budgetOptions = [
  'Under ₹50,000',
  '₹50,000 – ₹2,00,000',
  '₹2,00,000 – ₹10,00,000',
  '₹10,00,000+',
  'Prefer not to say',
]

export default function Contact() {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', service: '', budget: '', message: ''
  })
  const [submitted, setSubmitted] = useState(false)
  const [errors, setErrors] = useState({})

  const validate = () => {
    const e = {}
    if (!form.name.trim()) e.name = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email'
    if (!form.message.trim()) e.message = 'Please describe your project'
    return e
  }

  const handleChange = (e) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
    if (errors[e.target.name]) setErrors(er => ({ ...er, [e.target.name]: '' }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const e2 = validate()
    if (Object.keys(e2).length) { setErrors(e2); return }
    setSubmitted(true)
  }

  return (
    <div className="contact-page">
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="section-label">Let's Talk</span>
          <h1 className="section-title" style={{ fontSize: 'clamp(2rem, 5vw, 3.25rem)' }}>
            Get In <span className="gradient-text">Touch</span>
          </h1>
          <div className="divider" />
          <p className="section-subtitle" style={{ maxWidth: 600 }}>
            Have a project in mind? Let's discuss your ideas and explore how SnapBrio can help you build something remarkable.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section">
        <div className="container">
          <div className="contact-layout">
            {/* Left Info */}
            <div className="contact-info">
              <h2 className="contact-info__heading">Let's Talk About Your Project</h2>
              <p className="contact-info__sub">
                Reach out to discuss your project requirements, pricing, or any questions about our services. We typically respond within 24 hours.
              </p>

              <div className="contact-info__items">
                <div className="contact-info__item">
                  <div className="icon-box">
                    <Mail size={20} />
                  </div>
                  <div>
                    <div className="contact-info__item-label">Email</div>
                    <a href="mailto:info@snapbrio.savaan.in" className="contact-info__item-value">
                      info@snapbrio.savaan.in
                    </a>
                  </div>
                </div>

                <div className="contact-info__item">
                  <div className="icon-box">
                    <Phone size={20} />
                  </div>
                  <div>
                    <div className="contact-info__item-label">Phone</div>
                    <a href="tel:+919110581825" className="contact-info__item-value">
                      +91 91105 81825
                    </a>
                  </div>
                </div>

                <div className="contact-info__item">
                  <div className="icon-box icon-box-cyan">
                    <Clock size={20} />
                  </div>
                  <div>
                    <div className="contact-info__item-label">Working Hours</div>
                    <div className="contact-info__item-value">Mon–Sat, 9AM–6PM IST</div>
                  </div>
                </div>
              </div>

              <div className="contact-info__note">
                <p>We work with clients across India and internationally. Whether you're a startup or an enterprise, we're ready to discuss your project.</p>
              </div>
            </div>

            {/* Right Form */}
            <div className="contact-form-wrap">
              {submitted ? (
                <div className="contact-success">
                  <CheckCircle size={48} style={{ color: 'var(--cyan)' }} />
                  <h3>Message Sent!</h3>
                  <p>Thank you for reaching out. We'll review your message and get back to you within 24 hours.</p>
                  <button className="btn btn-outline" onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', service: '', budget: '', message: '' }) }}>
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form className="contact-form" onSubmit={handleSubmit} noValidate>
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="name">Full Name <span>*</span></label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Your full name"
                        value={form.name}
                        onChange={handleChange}
                        className={errors.name ? 'input-error' : ''}
                      />
                      {errors.name && <span className="form-error">{errors.name}</span>}
                    </div>
                    <div className="form-group">
                      <label htmlFor="email">Email Address <span>*</span></label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="your@email.com"
                        value={form.email}
                        onChange={handleChange}
                        className={errors.email ? 'input-error' : ''}
                      />
                      {errors.email && <span className="form-error">{errors.email}</span>}
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="phone">Phone Number</label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        placeholder="+91 XXXXX XXXXX"
                        value={form.phone}
                        onChange={handleChange}
                      />
                    </div>
                    <div className="form-group">
                      <label htmlFor="service">Service Required</label>
                      <select id="service" name="service" value={form.service} onChange={handleChange}>
                        <option value="">Select a service</option>
                        {serviceOptions.map(o => (
                          <option key={o} value={o}>{o}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="budget">Project Budget</label>
                    <select id="budget" name="budget" value={form.budget} onChange={handleChange}>
                      <option value="">Select budget range</option>
                      {budgetOptions.map(o => (
                        <option key={o} value={o}>{o}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="message">Message / Project Description <span>*</span></label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      placeholder="Tell us about your project, goals, and any specific requirements..."
                      value={form.message}
                      onChange={handleChange}
                      className={errors.message ? 'input-error' : ''}
                    />
                    {errors.message && <span className="form-error">{errors.message}</span>}
                  </div>

                  <button type="submit" className="btn btn-primary" style={{ width: '100%', justifyContent: 'center' }}>
                    Send Message <Send size={16} />
                  </button>
                  <p className="form-note">We typically respond within 24 hours.</p>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
