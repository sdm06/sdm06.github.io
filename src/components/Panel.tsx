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
    <article
      className={`overflow-hidden rounded-panel border border-line bg-surface ${className}`.trim()}
      id={id}
      aria-labelledby={headingId}
    >
      <div
        className="flex items-center gap-[0.35rem] border-b border-line bg-surface-strong px-3 py-[0.55rem]"
        aria-hidden="true"
      >
        <span className="size-[7px] rounded-full bg-ansi-red" />
        <span className="size-[7px] rounded-full bg-ansi-yellow" />
        <span className="size-[7px] rounded-full bg-green" />
        <span className="ml-[0.45rem] overflow-hidden text-ellipsis whitespace-nowrap font-mono text-[0.73rem] text-muted">
          {path ?? `${title.toLowerCase()}.md`}
        </span>
      </div>
      <div className="p-[1.15rem]">
        <h2
          className="flex items-baseline gap-[0.15rem] font-mono text-[1.06rem] font-bold tracking-[-0.03em]"
          id={headingId}
        >
          <span className="font-mono font-bold text-accent" aria-hidden="true">
            ~/
          </span>
          {title}
        </h2>
        {children}
      </div>
    </article>
  );
}
