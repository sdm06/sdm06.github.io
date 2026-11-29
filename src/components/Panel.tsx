import type { ReactNode } from 'react';

type PanelProps = {
  id?: string;
  title: string;
  path?: string;
  className?: string;
  children: ReactNode;
};

export function Panel({ id, title, path, className = '', children }: PanelProps) {
  const headingId = id ? `${id}-title` : undefined;

  return (
    <article className={`panel ${className}`.trim()} id={id} aria-labelledby={headingId}>
      <div className="panel__bar" aria-hidden="true">
        <span className="panel__dot" />
        <span className="panel__dot" />
        <span className="panel__dot" />
        <span className="panel__path">{path ?? `${title.toLowerCase()}.md`}</span>
      </div>
      <div className="panel__body">
        <h2 className="panel__title" id={headingId}>
          <span className="prompt" aria-hidden="true">
            ~/
          </span>
          {title}
        </h2>
        {children}
      </div>
    </article>
  );
}
