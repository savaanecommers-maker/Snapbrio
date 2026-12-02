import './Blog.css'

const posts = [
  {
    title: 'The Future of AI in Business Software: What to Expect in 2025',
    category: 'Artificial Intelligence',
    date: 'November 15, 2025',
    excerpt: 'Artificial intelligence is no longer a futuristic concept — it is actively reshaping how businesses operate. From intelligent chatbots to predictive analytics, we explore the most impactful AI trends transforming enterprise software.',
    readTime: '5 min read',
  },
  {
    title: 'Why Every Small Business Needs a Custom Mobile App in 2025',
    category: 'Mobile Development',
    date: 'November 8, 2025',
    excerpt: 'Mobile apps are no longer a luxury reserved for large enterprises. We break down how a custom mobile application can help small businesses improve customer engagement, streamline operations, and grow revenue.',
    readTime: '4 min read',
  },
  {
    title: 'Cloud vs On-Premise: Choosing the Right Infrastructure for Your Business',
    category: 'Cloud Computing',
    date: 'October 28, 2025',
    excerpt: 'Deciding between cloud infrastructure and on-premise servers is a critical choice that affects cost, scalability, and security. This guide walks you through the key factors to consider for your business.',
    readTime: '6 min read',
  },
]

export default function Blog() {
  return (
    <div className="blog-page">
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="section-label">Insights & Updates</span>
          <h1 className="section-title" style={{ fontSize: 'clamp(2rem, 5vw, 3.25rem)' }}>
            SnapBrio <span className="gradient-text">Blog</span>
          </h1>
          <div className="divider" />
          <p className="section-subtitle" style={{ maxWidth: 600 }}>
            Technology insights, development tips, and digital transformation guides from the SnapBrio team.
          </p>
        </div>
      </section>

      {/* Posts */}
      <section className="section">
        <div className="container">
          <div className="blog-grid">
            {posts.map(({ title, category, date, excerpt, readTime }) => (
              <article key={title} className="blog-card card">
                <div className="blog-card__meta">
                  <span className="badge badge-cyan">{category}</span>
                  <span className="blog-card__date">{date}</span>
                </div>
                <h2 className="blog-card__title">{title}</h2>
                <p className="blog-card__excerpt">{excerpt}</p>
                <div className="blog-card__footer">
                  <span className="blog-card__read-time">{readTime}</span>
                  <button className="blog-card__link" disabled>
                    Read More →
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Coming Soon Notice */}
          <div className="blog-coming-soon">
            <div className="blog-coming-soon__dot" />
            <p>More articles dropping soon. Check back regularly for the latest insights.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
