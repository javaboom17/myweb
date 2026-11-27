import './About.css';

const stats = [
  { value: 'Placeholder', label: 'Placeholder' },
  { value: 'Placeholder', label: 'Placeholder' },
  { value: 'Placeholder', label: 'Placeholder' },
  { value: 'Placeholder', label: 'Placeholder' },
];

export default function About() {
  return (
    <section className="page-section about-section" id="about" aria-labelledby="about-title">
      <div className="about-section__content">
        <p className="about-section__eyebrow">About</p>
        <h2 className="section-title" id="about-title">
          A little <span>about you</span>
        </h2>
        <p className="about-section__copy">About you text goes here...</p>
        <p className="about-section__copy">About you text goes here...</p>
      </div>

      <div className="about-section__side">
        <div
          className="about-section__image-placeholder"
          role="img"
          aria-label="Profile image placeholder"
        >
          <span aria-hidden="true">A</span>
          <small>Profile image placeholder</small>
        </div>
        <div className="about-section__stats" aria-label="Quick stats">
          {stats.map(({ value, label }, index) => (
            <div className="about-section__stat" key={index}>
              <strong>{value}</strong>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
