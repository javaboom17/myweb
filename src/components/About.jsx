import './About.css';

const stats = [
  { value: 'React', label: 'Primary framework' },
  { value: 'Frontend', label: 'Area of focus' },
  { value: '6', label: 'Core skill areas' },
  { value: 'REST', label: 'API integration' },
];

export default function About() {
  return (
    <section className="page-section about-section" id="about" aria-labelledby="about-title">
      <div className="about-section__content">
        <p className="about-section__eyebrow">About</p>
        <h2 className="section-title" id="about-title">
          A little <span>about me</span>
        </h2>
        <p className="about-section__copy">
          Hi, I am Javohir, a passionate Frontend Developer specializing in
          building modern, responsive, and interactive web applications using
          React. I love turning complex problems into beautiful, intuitive
          designs. My journey in web development is driven by a constant desire
          to learn new technologies and create impactful digital experiences.
        </p>
      </div>

      <div className="about-section__side">
        <img
          className="about-section__photo"
          src="/monkey.jpg"
          alt="Profile photo of Javohir"
        />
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
