import { profile } from '../data/profile';
import { projects } from '../data/projects';

const stats = [
  { value: String(projects.length), label: 'projects' },
  { value: '2', label: 'production roles' },
  { value: '2027', label: 'BSc expected' },
];

const buttonBase =
  'inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md px-4 py-[0.6rem] font-mono text-[0.88rem] font-bold transition-[background-color,border-color,color,transform,box-shadow] duration-200 active:translate-y-0';

export function Hero() {
  return (
    <section className="pb-6 pt-10 max-[680px]:pt-9 lg:pt-16" id="top">
      <div className="mx-auto grid w-full max-w-[1120px] items-center gap-8 px-5 max-[680px]:px-3 lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)] lg:gap-16">
        <div className="hero-stagger">
          <p className="inline-flex items-center gap-2 font-mono text-[0.78rem] font-semibold uppercase tracking-[0.08em] text-muted">
            <span className="font-mono font-bold text-accent" aria-hidden="true">
              $
            </span>
            {profile.availability}
          </p>

          <h1 className="mt-4 text-[clamp(2.3rem,5vw,3.8rem)] font-bold leading-[1.05] tracking-[-0.055em] max-[680px]:text-[2.35rem]">
            Sviatoslav Diachuk
            <span className="mt-2 block font-mono text-[clamp(1rem,2.2vw,1.55rem)] font-medium tracking-[-0.03em] text-green">
              // full-stack developer · Linux, cloud &amp; security
            </span>
          </h1>

          <p className="mt-4 max-w-[44rem] text-base text-muted">{profile.intro}</p>

          <div className="mt-6 flex flex-wrap gap-3">
            <a
              className={`${buttonBase} border border-transparent bg-accent text-accent-contrast hover:-translate-y-0.5 hover:bg-accent-strong hover:shadow-[0_12px_28px_-14px_var(--color-accent)]`}
              href="#projects"
            >
              View projects
            </a>
            <a
              className={`${buttonBase} border border-line bg-surface text-ink hover:-translate-y-0.5 hover:border-accent hover:shadow-[0_12px_28px_-16px_var(--color-accent)]`}
              href="#contact"
            >
              Contact
            </a>
          </div>

          <dl className="mt-8 flex flex-wrap gap-x-8 gap-y-5 border-t border-line pt-5 max-[680px]:mt-6 max-[680px]:gap-x-5">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="font-mono text-[1.35rem] font-bold tracking-[-0.04em]">
                  {stat.value}
                </dt>
                <dd className="font-mono text-[0.78rem] text-muted">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div
          className="hero-rise max-w-[640px] overflow-hidden rounded-[10px] border border-line bg-surface shadow-panel transition-[border-color,box-shadow] duration-300 hover:border-accent/40 hover:shadow-[0_24px_70px_-34px_var(--color-accent)] lg:max-w-none"
          aria-label="Profile summary"
        >
          <div
            className="flex items-center gap-[0.35rem] border-b border-line bg-surface-strong px-3 py-[0.55rem]"
            aria-hidden="true"
          >
            <span className="size-[7px] rounded-full bg-ansi-red" />
            <span className="size-[7px] rounded-full bg-ansi-yellow" />
            <span className="size-[7px] rounded-full bg-green" />
            <span className="ml-[0.45rem] overflow-hidden text-ellipsis whitespace-nowrap font-mono text-[0.73rem] text-muted">
              ~/whoami — bash
            </span>
          </div>

          <div className="p-5 font-mono text-[0.8rem] leading-[1.95] max-[680px]:px-4 max-[680px]:text-[0.72rem]">
            <p className="mt-[0.45rem] text-ink">
              <span className="font-mono font-bold text-accent" aria-hidden="true">
                sviatoslav@portfolio:~$
              </span>
              whoami
            </p>
            <p className="break-words pl-[1.1rem] text-muted">sviatoslav</p>
            <p className="mt-[0.45rem] text-ink">
              <span className="font-mono font-bold text-accent" aria-hidden="true">
                sviatoslav@portfolio:~$
              </span>
              uname -srm
            </p>
            <p className="break-words pl-[1.1rem] text-muted">Linux 7.3 x86_64</p>
            <p className="mt-[0.45rem] text-ink">
              <span className="font-mono font-bold text-accent" aria-hidden="true">
                sviatoslav@portfolio:~$
              </span>
              cat stack.txt
            </p>
            <p className="break-words pl-[1.1rem] text-muted">
              web: Next.js, Nest.js, React, TypeScript, Node.js
              <br />
              systems: Go, Rust, C, Zig
              <br />
              infra: Linux, Docker, Kubernetes
              <br />
              cloud: AWS, Azure
            </p>
            <p className="mt-[0.45rem] text-ink">
              <span className="font-mono font-bold text-accent" aria-hidden="true">
                sviatoslav@portfolio:~$
              </span>
              uptime
            </p>
            <p className="break-words pl-[1.1rem] text-muted">up 4 days, 2:17</p>
            <p className="mt-[0.45rem] text-ink">
              <span className="font-mono font-bold text-accent" aria-hidden="true">
                sviatoslav@portfolio:~$
              </span>
              <span className="terminal-caret ml-1" aria-hidden="true" />
            </p>
          </div>

          <div
            className="flex justify-between gap-4 border-t border-line bg-surface-strong px-[0.8rem] py-[0.45rem] font-mono text-[0.68rem] text-muted"
            aria-hidden="true"
          >
            <span>● bash</span>
            <span>UTF-8</span>
            <span>Ln 11, Col 1</span>
          </div>
        </div>
      </div>
    </section>
  );
}
