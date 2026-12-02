import { Link } from 'react-router-dom'
import { ArrowRight, Clock, Calendar, Tag } from 'lucide-react'
import { blogPosts } from '../data/blogPosts'
import './Blog.css'

const catColors = {
  'Artificial Intelligence': 'cyan',
  'Software Development':    'blue',
  'Mobile Development':      'blue',
  'E-commerce':              'cyan',
  'Digital Marketing':       'blue',
  'Web Development':         'cyan',
  'Cloud Computing':         'blue',
  'Enterprise Software':     'cyan',
}

export default function Blog() {
  const featured = blogPosts[0]
  const rest     = blogPosts.slice(1)

  return (
    <div className="blog-page">
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="section-label">Insights & Guides</span>
          <h1 className="section-title" style={{ fontSize: 'clamp(2rem, 5vw, 3.25rem)' }}>
            SnapBrio <span className="gradient-text">Blog</span>
          </h1>
          <div className="divider" />
          <p className="section-subtitle" style={{ maxWidth: 620 }}>
            Expert articles on software development, AI, digital marketing, cloud computing, and technology strategy — written to help your business grow.
          </p>
        </div>
      </section>

      {/* Featured Article */}
      <section className="section-sm">
        <div className="container">
          <span className="section-label">Featured Article</span>
          <Link to={`/blog/${featured.slug}`} className="blog-featured">
            <div className={`blog-featured__visual blog-featured__visual--${catColors[featured.category] || 'blue'}`}>
              <span className="blog-featured__cat-bg">{featured.category}</span>
            </div>
            <div className="blog-featured__body">
              <div className="blog-featured__meta">
                <span className={`badge${catColors[featured.category] === 'cyan' ? ' badge-cyan' : ''}`}>
                  {featured.category}
                </span>
                <span className="blog-meta-item"><Calendar size={13} /> {featured.date}</span>
                <span className="blog-meta-item"><Clock size={13} /> {featured.readTime}</span>
              </div>
              <h2 className="blog-featured__title">{featured.title}</h2>
              <p className="blog-featured__excerpt">{featured.excerpt}</p>
              <div className="blog-featured__tags">
                {featured.tags.slice(0, 4).map(t => (
                  <span key={t} className="blog-tag">{t}</span>
                ))}
              </div>
              <span className="blog-featured__cta">
                Read Full Article <ArrowRight size={15} />
              </span>
            </div>
          </Link>
        </div>
      </section>

      {/* All Articles */}
      <section className="section" style={{ paddingTop: 20 }}>
        <div className="container">
          <span className="section-label">All Articles</span>
          <div className="blog-grid">
            {rest.map(post => (
              <Link key={post.id} to={`/blog/${post.slug}`} className="blog-card card">
                <div className={`blog-card__visual blog-card__visual--${catColors[post.category] || 'blue'}`}>
                  <span className="blog-card__cat-label">{post.category}</span>
                </div>
                <div className="blog-card__body">
                  <div className="blog-card__meta">
                    <span className={`badge badge-sm${catColors[post.category] === 'cyan' ? ' badge-cyan' : ''}`}>
                      {post.category}
                    </span>
                    <span className="blog-meta-item"><Clock size={12} /> {post.readTime}</span>
                  </div>
                  <h3 className="blog-card__title">{post.title}</h3>
                  <p className="blog-card__excerpt">{post.excerpt}</p>
                  <div className="blog-card__footer">
                    <span className="blog-meta-item"><Calendar size={12} /> {post.date}</span>
                    <span className="blog-card__read">Read Article <ArrowRight size={13} /></span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-sm" style={{ background: 'var(--navy-mid)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container text-center">
          <h2 className="section-title">Need a Technology Partner?</h2>
          <p className="section-subtitle" style={{ margin: '0 auto 32px' }}>
            From custom software to AI solutions, SnapBrio builds digital products that drive real business results.
          </p>
          <Link to="/contact" className="btn btn-primary">
            Start a Project <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  )
}
