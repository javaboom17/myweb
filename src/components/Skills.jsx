import './Skills.css';

const skills = Array.from({ length: 6 }, (_, index) => ({
  id: index + 1,
  name: 'Skill Name',
  description: 'Skill description',
}));

export default function Skills() {
  return (
    <section className="page-section skills-section" id="skills" aria-labelledby="skills-title">
      <p className="skills-section__eyebrow">What I work with</p>
      <h2 className="section-title" id="skills-title">
        Skills &amp; <span>tools</span>
      </h2>
      <p className="section-sub">Placeholder</p>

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
