import './Footer.css';

const socials = [
  { label: 'GitHub', href: 'https://github.com/' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/' },
  { label: 'Email', href: 'mailto:placeholder@example.com' },
];

export default function Footer() {
  return (
    <footer className="portfolio-footer" id="contact">
      <p className="portfolio-footer__message">About you text goes here...</p>
      <nav className="portfolio-footer__socials" aria-label="Social links">
        {socials.map(({ label, href }) => (
          <a key={label} href={href} target="_blank" rel="noreferrer">
            {label}
          </a>
        ))}
      </nav>
      <p className="portfolio-footer__copyright">
        © {new Date().getFullYear()} Javohir Abduvohidov. <span>Placeholder</span>
      </p>
    </footer>
  );
}
