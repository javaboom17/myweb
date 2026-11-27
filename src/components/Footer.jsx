import './Footer.css';

const socials = [
  { label: 'GitHub', href: 'https://github.com/javaboom17' },
  { label: 'Telegram', href: 'https://t.me/Java1234237' },
  { label: 'Email', href: 'mailto:javjavohir244@gmail.com' },
];

export default function Footer() {
  return (
    <footer className="portfolio-footer">
      <p className="portfolio-footer__message">
        Building thoughtful digital experiences with React.
      </p>
      <nav className="portfolio-footer__socials" aria-label="Social links">
        {socials.map(({ label, href }) => (
          <a key={label} href={href} target="_blank" rel="noreferrer">
            {label}
          </a>
        ))}
      </nav>
      <p className="portfolio-footer__copyright">
        © 2026 Javohir. All rights reserved.
      </p>
    </footer>
  );
}
