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

const tabBase =
  'group relative inline-flex h-[34px] shrink-0 items-center whitespace-nowrap rounded-t-md border border-b-transparent border-line bg-surface-strong font-mono text-[0.76rem] transition-[background-color,border-color,color,transform] duration-200 hover:-translate-y-px hover:border-[var(--tab-color)] hover:border-b-transparent hover:bg-surface hover:text-ink after:absolute after:-bottom-px after:h-0.5 after:bg-[var(--tab-color)] after:opacity-[0.65] after:transition-opacity hover:after:opacity-100 max-[680px]:h-[30px] max-[680px]:text-[0.7rem]';

const socialBase =
  'group relative grid size-[34px] place-items-center rounded-md border border-line bg-surface text-muted transition-[background-color,border-color,color,transform] duration-200 hover:-translate-y-px hover:border-[var(--social-color)] hover:text-[var(--social-color)] after:absolute after:inset-x-[0.35rem] after:-bottom-px after:h-0.5 after:bg-[var(--social-color)] after:opacity-[0.65] after:transition-opacity hover:after:opacity-100 [&_svg]:size-4 max-[680px]:size-[30px] max-[680px]:[&_svg]:size-3.5';

const github = profile.socials.find((social) => social.label === 'GitHub');
const linkedin = profile.socials.find((social) => social.label === 'LinkedIn');

export function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bg/95">
      <div className="mx-auto flex min-h-16 w-full max-w-[1120px] items-center justify-between gap-6 px-5 max-[680px]:min-h-0 max-[680px]:gap-2 max-[680px]:px-3 max-[680px]:py-2">
        <nav className="flex min-w-0 flex-1 items-end gap-1 overflow-x-auto" aria-label="Main navigation">
          <a
            className={`${tabBase} w-[34px] justify-center text-accent after:inset-x-1 max-[680px]:w-[30px]`}
            href="#top"
            aria-label="Back to top"
            style={{ '--tab-color': '#7aa2f7' } as CSSProperties}
          >
            <span className="text-[0.75rem]">&gt;_</span>
          </a>
          {navLinks.map((link) => (
            <a
              className={`${tabBase} px-3 text-muted after:inset-x-2 max-[680px]:px-[0.55rem]`}
              key={link.href}
              href={link.href}
              style={{ '--tab-color': link.color } as CSSProperties}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex flex-none items-center gap-[0.35rem]">
          {github ? (
            <a
              className={socialBase}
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
              className={socialBase}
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
            className={socialBase}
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
