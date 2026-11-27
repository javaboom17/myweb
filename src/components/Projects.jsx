import './Projects.css';

const projects = [
  {
    title: 'AI Personal Assistant',
    description: 'Placeholder',
    featured: true,
    action: 'Chat with assistant',
  },
  { title: 'Project Title', description: 'Project description' },
  { title: 'Project Title', description: 'Project description' },
];

export default function Projects({ onOpenChat }) {
  return (
    <section
      className="page-section projects-section"
      id="projects"
      aria-labelledby="projects-title"
    >
      <p className="projects-section__eyebrow">Selected work</p>
      <h2 className="section-title" id="projects-title">
        Featured <span>projects</span>
      </h2>
      <p className="section-sub">Placeholder</p>

      <div className="projects-section__grid">
        {projects.map(({ title, description, featured, action }, index) => (
          <article
            className={`projects-section__card${featured ? ' is-featured' : ''}`}
            key={`${title}-${index}`}
          >
            <span className="projects-section__icon" aria-hidden="true">
              {featured ? '✦' : '↗'}
            </span>
            {featured && <span className="projects-section__badge">Featured</span>}
            <h3>{title}</h3>
            <p>{description}</p>
            <div className="projects-section__tags" aria-label="Project tags">
              <span>Placeholder</span>
              <span>Placeholder</span>
            </div>
            {featured && (
              <button
                className="projects-section__action"
                type="button"
                onClick={onOpenChat}
              >
                {action}
                <span aria-hidden="true">→</span>
              </button>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}
