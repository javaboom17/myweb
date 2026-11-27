import './Skills.css';

const skills = [
  {
    id: 1,
    name: 'React.js',
    description: 'Building responsive interfaces with reusable components and hooks.',
  },
  {
    id: 2,
    name: 'JavaScript (ES6+)',
    description: 'Writing modern JavaScript for interactive, maintainable applications.',
  },
  {
    id: 3,
    name: 'HTML5 & CSS3',
    description: 'Creating accessible page structures and polished, responsive layouts.',
  },
  {
    id: 4,
    name: 'Node.js & Express',
    description: 'Developing server-side features and lightweight API services.',
  },
  {
    id: 5,
    name: 'Git & GitHub',
    description: 'Tracking changes and managing code with version-control workflows.',
  },
  {
    id: 6,
    name: 'REST APIs',
    description: 'Connecting frontend applications with backend services and data.',
  },
];

export default function Skills() {
  return (
    <section className="page-section skills-section" id="skills" aria-labelledby="skills-title">
      <p className="skills-section__eyebrow">What I work with</p>
      <h2 className="section-title" id="skills-title">
        Skills &amp; <span>tools</span>
      </h2>
      <p className="section-sub">
        Core technologies and tools I use to build responsive interfaces and
        connect them to backend services.
      </p>

      <div className="skills-section__grid">
        {skills.map(({ id, name, description }) => (
          <article className="skills-section__card" key={id}>
            <span className="skills-section__number" aria-hidden="true">
              {String(id).padStart(2, '0')}
            </span>
            <div>
              <h3>{name}</h3>
              <p>{description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
