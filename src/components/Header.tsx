import type { CSSProperties } from 'react';
import { profile } from '../data/profile';
import { GitHubIcon, LinkedInIcon, MailIcon } from './Icons';

const navLinks = [
  { label: 'about.md', href: '#about', color: '#7aa2f7' },
  { label: 'stack.json', href: '#skills', color: '#9ece6a' },
  { label: 'projects/', href: '#projects', color: '#bb9af7' },
  { label: 'work.log', href: '#experience', color: '#e0af68' },
  { label: 'contact.md', href: '#contact', color: '#f7768e' },
];

const github = profile.socials.find((social) => social.label === 'GitHub');
const linkedin = profile.socials.find((social) => social.label === 'LinkedIn');

export function Header() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <nav className="terminal-tabs" aria-label="Main navigation">
          <a
            className="terminal-tab terminal-tab--home"
            href="#top"
            aria-label="Back to top"
            style={{ '--tab-color': '#7aa2f7' } as CSSProperties}
          >
            <span className="terminal-tab__mark">&gt;_</span>
          </a>
          {navLinks.map((link) => (
            <a
              className="terminal-tab"
              key={link.href}
              href={link.href}
              style={{ '--tab-color': link.color } as CSSProperties}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="header-socials">
          {github ? (
            <a
              className="header-social"
              href={github.href}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              title="GitHub"
              style={{ '--social-color': '#c8d3f5' } as CSSProperties}
            >
              <GitHubIcon />
            </a>
          ) : null}
          {linkedin ? (
            <a
              className="header-social"
              href={linkedin.href}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              style={{ '--social-color': '#7aa2f7' } as CSSProperties}
            >
              <LinkedInIcon />
            </a>
          ) : null}
          <a
            className="header-social"
            href={`mailto:${profile.email}`}
            aria-label="Send email"
            title={profile.email}
            style={{ '--social-color': '#9ece6a' } as CSSProperties}
          >
            <MailIcon />
          </a>
        </div>
      </div>
    </header>
  );
}
