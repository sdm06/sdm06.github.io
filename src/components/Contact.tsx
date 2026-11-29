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
    <section className="section section--contact" id="contact">
      <div className="container">
        <Panel title="contact" path="contact.md" className="panel--contact">
          <p className="panel__lead">
            Full-stack, DevOps and security are all fair game. I like work where I can own the messy parts — from a bug in the UI to a locked-down deployment.
          </p>

          <p className="contact__label">Email</p>
          <div className="contact__email-row">
            <a className="contact__email" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <button
              className="icon-button"
              type="button"
              onClick={copyEmail}
              aria-label={copied ? 'Email copied' : 'Copy email address'}
              title={copied ? 'Copied' : 'Copy email'}
            >
              {copied ? 'OK' : 'COPY'}
            </button>
          </div>

          <p className="contact__label">Elsewhere</p>
          <ul className="contact__links">
            {profile.socials.map((social) => (
              <li key={social.label}>
                <a href={social.href} target="_blank" rel="noreferrer">
                  {social.label} ↗
                </a>
              </li>
            ))}
          </ul>

          <p className="contact__note">
            Based in {profile.location} · {profile.availability}
          </p>
        </Panel>
      </div>
    </section>
  );
}
