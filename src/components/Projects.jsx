import './Projects.css';

const projects = [
  {
    title: 'AI Personal Assistant',
    description:
      'An interactive chatbot integrated into my portfolio. Features include voice input, chat history, and a secure backend proxy.',
    tags: ['React', 'Node.js'],
    featured: true,
    action: 'Chat with assistant',
  },
  {
    title: "Java's Portfolio Website",
    description:
      'The website you are currently viewing. Built with React and Vite, featuring Particle Text animations, custom scroll effects, and a responsive dark/light theme.',
    tags: ['React', 'Vite', 'CSS3', 'Vercel'],
  },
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
      <p className="section-sub">
        A selection of interactive applications and web experiences.
      </p>

      <div className="projects-section__grid">
        {projects.map(({ title, description, tags, featured, action }, index) => (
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
            <div className="projects-section__tags" aria-label={`${title} tech stack`}>
              {tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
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
