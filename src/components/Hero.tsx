import { profile } from '../data/profile';

const stats = [
  { value: '5', label: 'projects' },
  { value: '2', label: 'production roles' },
  { value: '2027', label: 'BSc expected' },
];

export function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="eyebrow">
            <span className="prompt" aria-hidden="true">
              $
            </span>
            {profile.availability}
          </p>

          <h1 className="hero__title">
            Sviatoslav Diachuk
            <span className="hero__title-accent">
              // full-stack developer · Linux, cloud &amp; security
            </span>
          </h1>

          <p className="hero__intro">{profile.intro}</p>

          <div className="hero__actions">
            <a className="button" href="#projects">
              View projects
            </a>
            <a className="button button--ghost" href="#contact">
              Contact
            </a>
          </div>

          <dl className="hero__stats">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt>{stat.value}</dt>
                <dd>{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hero__panel" aria-label="Profile summary">
          <div className="hero__panel-bar" aria-hidden="true">
            <span className="hero__panel-dot" />
            <span className="hero__panel-dot" />
            <span className="hero__panel-dot" />
            <span className="hero__panel-title">~/whoami — bash</span>
          </div>

          <div className="hero__panel-body">
            <p className="panel-line panel-line--command">
              <span className="prompt" aria-hidden="true">
                sviatoslav@portfolio:~$
              </span>
              whoami
            </p>
            <p className="panel-line panel-line--output">sviatoslav</p>
            <p className="panel-line panel-line--command">
              <span className="prompt" aria-hidden="true">
                sviatoslav@portfolio:~$
              </span>
              uname -srm
            </p>
            <p className="panel-line panel-line--output">Linux 7.3 x86_64</p>
            <p className="panel-line panel-line--command">
              <span className="prompt" aria-hidden="true">
                sviatoslav@portfolio:~$
              </span>
              cat stack.txt
            </p>
            <p className="panel-line panel-line--output">
              web: Next.js, Nest.js, React, TypeScript, Node.js
              <br />
              systems: Go, Rust, C, Zig
              <br />
              infra: Linux, Docker, Kubernetes
              <br />
              cloud: AWS, Azure
            </p>
            <p className="panel-line panel-line--command">
              <span className="prompt" aria-hidden="true">
                sviatoslav@portfolio:~$
              </span>
              uptime
            </p>
            <p className="panel-line panel-line--output">up 4 days, 2:17</p>
          </div>

          <div className="hero__panel-status" aria-hidden="true">
            <span>● bash</span>
            <span>UTF-8</span>
            <span>Ln 11, Col 1</span>
          </div>
        </div>
      </div>
    </section>
  );
}
