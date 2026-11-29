import { useState } from 'react';
import { profile } from '../data/profile';
import { projectFilters, projects } from '../data/projects';
import { ArrowUpRightIcon } from './Icons';
import { ProjectCard } from './ProjectCard';
import { SectionHeading } from './SectionHeading';

const github = profile.socials.find((social) => social.label === 'GitHub');

export function Projects() {
  const [activeFilter, setActiveFilter] = useState(projectFilters[0]);

  const visibleProjects =
    activeFilter === projectFilters[0]
      ? projects
      : projects.filter((project) => project.tags.includes(activeFilter));

  return (
    <section className="section section--projects" id="projects">
      <div className="container">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects / repos"
          description="Production work, security tooling and open-source experiments. Select a technology to narrow the list."
        />

        <div className="filters" role="group" aria-label="Filter projects by technology">
          {projectFilters.map((filter) => (
            <button
              className={filter === activeFilter ? 'filter filter--active' : 'filter'}
              key={filter}
              type="button"
              aria-pressed={filter === activeFilter}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="projects__grid">
          {visibleProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {github ? (
          <a
            className="button button--ghost projects__more"
            href={github.href}
            target="_blank"
            rel="noreferrer"
          >
            More projects on GitHub
            <ArrowUpRightIcon className="button__icon" />
          </a>
        ) : null}
      </div>
    </section>
  );
}
