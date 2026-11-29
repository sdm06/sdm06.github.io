import type { CSSProperties } from 'react';
import type { Project } from '../types';
import { ArrowUpRightIcon } from './Icons';
import { ProjectIcon } from './ProjectIcon';

type ProjectCardProps = {
  project: Project;
};

export function ProjectCard({ project }: ProjectCardProps) {
  const style = { '--accent': project.accent } as CSSProperties;

  return (
    <article className="project-card" style={style}>
      <div className="project-card__bar">
        <span className="project-card__path">{project.id}.md</span>
        <ProjectIcon projectId={project.id} className="project-card__icon" />
      </div>

      <div className="project-card__body">
        <div className="project-card__meta">
          <span>{project.role}</span>
          {project.year ? (
            <>
              <span aria-hidden="true">·</span>
              <span>{project.year}</span>
            </>
          ) : null}
        </div>

        <h3>{project.title}</h3>
        <p className="project-card__summary">{project.summary}</p>

        <ul className="tag-list" aria-label="Technologies">
          {project.tags.slice(0, 5).map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </ul>

        <ul className="project-card__highlights">
          {project.highlights.slice(0, 2).map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>

        {project.repoUrl || project.demoUrl ? (
          <div className="project-card__links">
            {project.repoUrl ? (
              <a href={project.repoUrl} target="_blank" rel="noreferrer">
                Source
                <ArrowUpRightIcon className="link-icon" />
              </a>
            ) : null}
            {project.demoUrl ? (
              <a href={project.demoUrl} target="_blank" rel="noreferrer">
                Demo
                <ArrowUpRightIcon className="link-icon" />
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}
