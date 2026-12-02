import { useParams, Link, Navigate } from 'react-router-dom'
import { ArrowLeft, Clock, Calendar, User, Tag, ArrowRight, Share2 } from 'lucide-react'
import { blogPosts } from '../data/blogPosts'
import './BlogPost.css'

function renderContent(block, i) {
  switch (block.type) {
    case 'intro':
      return <p key={i} className="bp__intro">{block.text}</p>
    case 'p':
      return <p key={i} className="bp__p">{block.text}</p>
    case 'h2':
      return <h2 key={i} className="bp__h2">{block.text}</h2>
    case 'h3':
      return <h3 key={i} className="bp__h3">{block.text}</h3>
    case 'list':
      return (
        <ul key={i} className="bp__list">
          {block.items.map((item, j) => (
            <li key={j}><span className="bp__list-dot" />{item}</li>
          ))}
        </ul>
      )
    case 'conclusion':
      return (
        <div key={i} className="bp__conclusion">
          <p>{block.text}</p>
        </div>
      )
    default:
      return null
  }
}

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

export default function BlogPost() {
  const { slug } = useParams()
  const post = blogPosts.find(p => p.slug === slug)

  if (!post) return <Navigate to="/blog" replace />

  const related = blogPosts.filter(p => p.id !== post.id).slice(0, 3)

  const shareUrl = `https://snapbrio.savaan.in/blog/${post.slug}`

  // JSON-LD schema for SEO
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.metaDesc,
    author: { '@type': 'Organization', name: 'SnapBrio' },
    publisher: {
      '@type': 'Organization',
      name: 'SnapBrio',
      logo: { '@type': 'ImageObject', url: 'https://snapbrio.savaan.in/favicon.svg' },
    },
    datePublished: post.dateISO,
    dateModified: post.dateISO,
    mainEntityOfPage: { '@type': 'WebPage', '@id': shareUrl },
    keywords: post.keywords,
  }

  return (
    <div className="bp-page">
      {/* Inject JSON-LD */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      {/* Hero */}
      <section className={`bp__hero bp__hero--${catColors[post.category] || 'blue'}`}>
        <div className="container">
          <Link to="/blog" className="bp__back">
            <ArrowLeft size={16} /> Back to Blog
          </Link>
          <div className="bp__hero-inner">
            <div className={`badge${catColors[post.category] === 'cyan' ? ' badge-cyan' : ''}`}>
              {post.category}
            </div>
            <h1 className="bp__title">{post.title}</h1>
            <div className="bp__meta">
              <span><User size={14} /> {post.author}</span>
              <span><Calendar size={14} /> {post.date}</span>
              <span><Clock size={14} /> {post.readTime}</span>
            </div>
            <div className="bp__tags">
              {post.tags.map(t => (
                <span key={t} className="blog-tag">{t}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Article body */}
      <section className="bp__body-section">
        <div className="container bp__layout">

          {/* Main article */}
          <article className="bp__article">
            {post.content.map((block, i) => renderContent(block, i))}

            {/* CTA inside article */}
            <div className="bp__inline-cta">
              <div className="bp__inline-cta-inner">
                <div>
                  <h3>Ready to Build Something Great?</h3>
                  <p>SnapBrio specialises in {post.category.toLowerCase()} solutions tailored to your business. Let's discuss your project.</p>
                </div>
                <Link to="/contact" className="btn btn-primary btn-sm">
                  Get a Free Quote <ArrowRight size={15} />
                </Link>
              </div>
            </div>

            {/* Share */}
            <div className="bp__share">
              <span>Share this article:</span>
              <a
                href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`}
                target="_blank" rel="noopener noreferrer"
                className="bp__share-btn"
              >LinkedIn</a>
              <a
                href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(post.title)}`}
                target="_blank" rel="noopener noreferrer"
                className="bp__share-btn"
              >Twitter / X</a>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(post.title + ' ' + shareUrl)}`}
                target="_blank" rel="noopener noreferrer"
                className="bp__share-btn bp__share-btn--wa"
              >WhatsApp</a>
            </div>
          </article>

          {/* Sidebar */}
          <aside className="bp__sidebar">
            {/* About SnapBrio */}
            <div className="bp__sidebar-card">
              <h4>About SnapBrio</h4>
              <p>SnapBrio is a software development company helping businesses build scalable websites, mobile apps, AI systems, and enterprise software.</p>
              <Link to="/contact" className="btn btn-primary btn-sm" style={{ width: '100%', justifyContent: 'center', marginTop: 12 }}>
                Start a Project
              </Link>
            </div>

            {/* Services */}
            <div className="bp__sidebar-card">
              <h4>Our Services</h4>
              <ul className="bp__sidebar-links">
                {[
                  ['Custom Software Development', '/services'],
                  ['Web Development',             '/services'],
                  ['Mobile App Development',      '/services'],
                  ['AI & Machine Learning',       '/services'],
                  ['E-commerce Development',      '/services'],
                  ['Cloud & DevOps',              '/services'],
                ].map(([label, to]) => (
                  <li key={label}>
                    <Link to={to}>
                      <ArrowRight size={12} /> {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* More articles */}
            <div className="bp__sidebar-card">
              <h4>More Articles</h4>
              <div className="bp__sidebar-posts">
                {related.map(r => (
                  <Link key={r.id} to={`/blog/${r.slug}`} className="bp__sidebar-post">
                    <span className={`badge badge-sm${catColors[r.category] === 'cyan' ? ' badge-cyan' : ''}`} style={{ fontSize: '0.625rem', marginBottom: 4 }}>{r.category}</span>
                    <span className="bp__sidebar-post-title">{r.title}</span>
                    <span className="bp__sidebar-post-meta"><Clock size={11} /> {r.readTime}</span>
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Related posts */}
      <section className="section-sm" style={{ background: 'var(--navy-mid)', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container">
          <span className="section-label">Related Articles</span>
          <h2 className="section-title" style={{ marginBottom: 32 }}>Keep Reading</h2>
          <div className="blog-grid blog-grid--3">
            {related.map(r => (
              <Link key={r.id} to={`/blog/${r.slug}`} className="blog-card card">
                <div className={`blog-card__visual blog-card__visual--${catColors[r.category] || 'blue'}`}>
                  <span className="blog-card__cat-label">{r.category}</span>
                </div>
                <div className="blog-card__body">
                  <div className="blog-card__meta">
                    <span className={`badge badge-sm${catColors[r.category] === 'cyan' ? ' badge-cyan' : ''}`}>{r.category}</span>
                    <span className="blog-meta-item"><Clock size={12} /> {r.readTime}</span>
                  </div>
                  <h3 className="blog-card__title">{r.title}</h3>
                  <p className="blog-card__excerpt">{r.excerpt}</p>
                  <div className="blog-card__footer">
                    <span className="blog-meta-item"><Calendar size={12} /> {r.date}</span>
                    <span className="blog-card__read">Read <ArrowRight size={13} /></span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
