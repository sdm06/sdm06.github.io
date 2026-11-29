import { profile } from '../data/profile';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p>
          <span className="status-dot" aria-hidden="true" /> main · © {new Date().getFullYear()}{' '}
          {profile.name}
        </p>
        <p>React + TypeScript · GitHub Pages</p>
        <a href="#top">:top ↑</a>
      </div>
    </footer>
  );
}
