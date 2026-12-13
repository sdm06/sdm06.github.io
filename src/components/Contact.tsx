import { useState } from 'react';
import { profile } from '../data/profile';
import { Panel } from './Panel';

export function Contact() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section className="pb-12 pt-4" id="contact">
      <div className="mx-auto w-full max-w-[1120px] px-5 max-[680px]:px-3">
        <Panel title="contact" path="contact.md">
          <p className="mt-[0.7rem] max-w-[44rem] text-[0.9rem] text-muted">
            Full-stack, DevOps and security are all fair game. I like work where I can own the messy
            parts — from a bug in the UI to a locked-down deployment.
          </p>

          <p className="mt-4 font-mono text-[0.72rem] font-bold uppercase tracking-[0.08em] text-accent">
            Email
          </p>
          <div className="mt-[0.3rem] flex items-center justify-between gap-3">
            <a
              className="break-all text-base font-bold transition-colors hover:text-accent"
              href={`mailto:${profile.email}`}
            >
              {profile.email}
            </a>
            <button
              className={`grid h-[34px] min-w-[46px] flex-none place-items-center rounded-md border bg-transparent px-2 font-mono text-[0.65rem] font-bold transition-[background-color,border-color,color,transform] duration-200 active:scale-95 ${
                copied
                  ? 'border-green text-green'
                  : 'border-line text-muted hover:border-accent hover:text-accent'
              }`}
              type="button"
              onClick={copyEmail}
              aria-label={copied ? 'Email copied' : 'Copy email address'}
              title={copied ? 'Copied' : 'Copy email'}
            >
              {copied ? 'OK' : 'COPY'}
            </button>
          </div>

          <p className="mt-4 font-mono text-[0.72rem] font-bold uppercase tracking-[0.08em] text-accent">
            Elsewhere
          </p>
          <ul className="mt-[0.3rem] flex flex-wrap gap-4">
            {profile.socials.map((social) => (
              <li key={social.label}>
                <a
                  className="inline-flex items-center text-[0.84rem] font-semibold text-ink transition-colors hover:text-accent"
                  href={social.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  {social.label} ↗
                </a>
              </li>
            ))}
          </ul>

          <p className="mt-[1.1rem] border-t border-line pt-[0.9rem] text-[0.82rem] text-muted">
            Based in {profile.location} · {profile.availability}
          </p>
        </Panel>
      </div>
    </section>
  );
}
