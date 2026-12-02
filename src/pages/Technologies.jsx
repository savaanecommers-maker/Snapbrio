import './Technologies.css'

const techStack = [
  {
    category: 'Frontend',
    color: 'blue',
    techs: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Next.js'],
  },
  {
    category: 'Backend',
    color: 'cyan',
    techs: ['Python', 'Node.js', 'PHP', 'Java'],
  },
  {
    category: 'Mobile',
    color: 'blue',
    techs: ['Kotlin', 'Flutter', 'React Native'],
  },
  {
    category: 'Database',
    color: 'cyan',
    techs: ['MySQL', 'PostgreSQL', 'MongoDB'],
  },
  {
    category: 'AI & Machine Learning',
    color: 'blue',
    techs: ['Python', 'TensorFlow', 'PyTorch'],
  },
  {
    category: 'Cloud',
    color: 'cyan',
    techs: ['AWS', 'Google Cloud'],
  },
  {
    category: 'Design',
    color: 'blue',
    techs: ['Figma', 'Adobe XD'],
  },
  {
    category: 'DevOps',
    color: 'cyan',
    techs: ['Docker', 'Git', 'CI/CD Pipelines'],
  },
]

export default function Technologies() {
  return (
    <div className="technologies-page">
      {/* Page Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="section-label">Tech Stack</span>
          <h1 className="section-title" style={{ fontSize: 'clamp(2rem, 5vw, 3.25rem)' }}>
            Technologies <span className="gradient-text">We Work With</span>
          </h1>
          <div className="divider" />
          <p className="section-subtitle" style={{ maxWidth: 650 }}>
            We use modern, battle-tested technologies to build fast, scalable, and maintainable digital solutions.
          </p>
        </div>
      </section>

      {/* Tech Grid */}
      <section className="section">
        <div className="container">
          <div className="tech-grid">
            {techStack.map(({ category, color, techs }) => (
              <div key={category} className="tech-category card">
                <div className={`tech-category__header tech-category__header--${color}`}>
                  <h2 className="tech-category__name">{category}</h2>
                  <span className="tech-category__count">{techs.length} technologies</span>
                </div>
                <div className="tech-category__pills">
                  {techs.map(t => (
                    <span
                      key={t}
                      className={`tech-pill${color === 'cyan' ? ' tech-pill--cyan' : ''}`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Summary Table */}
      <section className="section-sm" style={{ background: 'var(--navy-mid)', borderTop: '1px solid rgba(255,255,255,0.05)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
        <div className="container">
          <div className="text-center" style={{ marginBottom: 40 }}>
            <span className="section-label">At a Glance</span>
            <h2 className="section-title">Technology Overview</h2>
          </div>
          <div className="tech-table-wrap">
            <table className="tech-table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Technologies</th>
                </tr>
              </thead>
              <tbody>
                {techStack.map(({ category, techs }) => (
                  <tr key={category}>
                    <td className="tech-table__cat">{category}</td>
                    <td>{techs.join(', ')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  )
}
