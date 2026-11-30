import { profile } from '../data/profile';

export function Footer() {
  return (
    <footer className="relative z-10 border-t border-line py-[1.1rem] font-mono text-[0.76rem] text-muted">
      <div className="mx-auto flex w-full max-w-[1120px] flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 max-[680px]:px-3">
        <p className="inline-flex items-center gap-2">
          <span
            className="size-2 rounded-full bg-green shadow-[0_0_0_4px_rgba(158,206,106,0.12)]"
            aria-hidden="true"
          />{' '}
          main · © {new Date().getFullYear()} {profile.name}
        </p>
        <p>React + TypeScript · Tailwind CSS · GitHub Pages</p>
        <a className="transition-colors hover:text-accent" href="#top">
          :top ↑
        </a>
      </div>
    </footer>
  );
}
