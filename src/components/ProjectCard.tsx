import type { CSSProperties } from 'react';
import { useInView } from '../hooks/useInView';
import type { Project } from '../types';
import { ArrowUpRightIcon } from './Icons';
import { ProjectIcon } from './ProjectIcon';

type ProjectCardProps = {
  project: Project;
  index?: number;
};

export function ProjectCard({ project, index = 0 }: ProjectCardProps) {
  const { ref, inView } = useInView<HTMLElement>();
  const style = {
    '--accent': project.accent,
    '--reveal-delay': `${Math.min(index, 6) * 55}ms`,
  } as CSSProperties;

  return (
    <article
      className="reveal group relative overflow-hidden rounded-panel border border-line bg-surface transition-[border-color,transform,box-shadow] duration-300 hover:-translate-y-1 hover:border-[var(--accent)] hover:shadow-[0_18px_40px_-22px_var(--accent)] after:pointer-events-none after:absolute after:inset-x-0 after:top-0 after:h-px after:bg-[var(--accent)] after:opacity-0 after:transition-opacity after:duration-300 hover:after:opacity-100"
      ref={ref}
      data-visible={inView}
      style={style}
    >
      <div className="flex items-center gap-[0.35rem] border-b border-line bg-surface-strong px-3 py-[0.45rem]">
        <span className="ml-[0.45rem] overflow-hidden text-ellipsis whitespace-nowrap font-mono text-[0.73rem] text-muted">
          {project.id}.md
        </span>
        <ProjectIcon
          projectId={project.id}
          className="ml-auto size-4 flex-none text-muted transition-colors duration-300 group-hover:text-[var(--accent)]"
        />
      </div>

      <div className="p-[0.9rem] max-[680px]:p-4">
        <div className="flex flex-wrap items-center gap-[0.4rem] text-[0.74rem] text-muted">
          <span>{project.role}</span>
          {project.year ? (
            <>
              <span aria-hidden="true">·</span>
              <span>{project.year}</span>
            </>
          ) : null}
        </div>

        <h3 className="mt-[0.55rem] font-mono text-[1.02rem] tracking-[-0.03em]">{project.title}</h3>
        <p className="mt-[0.3rem] text-[0.82rem] leading-[1.45] text-muted">{project.summary}</p>

        <ul className="mt-[0.55rem] flex flex-wrap gap-[0.3rem] font-mono" aria-label="Technologies">
          {project.tags.slice(0, 5).map((tag) => (
            <li
              className="rounded border border-line bg-surface px-[0.45rem] py-[0.15rem] text-[0.68rem] text-muted transition-colors duration-300 group-hover:border-[color-mix(in_srgb,var(--accent)_45%,var(--color-line))]"
              key={tag}
            >
              {tag}
            </li>
          ))}
        </ul>

        <ul className="mt-[0.6rem] grid gap-[0.2rem] text-[0.76rem] leading-[1.4] text-muted">
          {project.highlights.slice(0, 2).map((highlight) => (
            <li
              className="relative pl-[0.8rem] before:absolute before:left-0 before:text-muted before:content-['-']"
              key={highlight}
            >
              {highlight}
            </li>
          ))}
        </ul>

        {project.repoUrl || project.demoUrl ? (
          <div className="mt-[0.7rem] flex flex-wrap gap-[0.8rem] border-t border-line pt-[0.6rem]">
            {project.repoUrl ? (
              <a
                className="group/link inline-flex items-center text-[0.84rem] font-semibold text-ink transition-colors duration-200 hover:text-[var(--accent)]"
                href={project.repoUrl}
                target="_blank"
                rel="noreferrer"
              >
                Source
                <ArrowUpRightIcon className="ml-1 size-3.5 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
              </a>
            ) : null}
            {project.demoUrl ? (
              <a
                className="group/link inline-flex items-center text-[0.84rem] font-semibold text-ink transition-colors duration-200 hover:text-[var(--accent)]"
                href={project.demoUrl}
                target="_blank"
                rel="noreferrer"
              >
                Live Demo
                <ArrowUpRightIcon className="ml-1 size-3.5 transition-transform duration-200 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5" />
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}
