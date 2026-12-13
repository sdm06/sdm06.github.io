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
    <section className="pb-6 pt-8" id="projects">
      <div className="mx-auto w-full max-w-[1120px] px-5 max-[680px]:px-3">
        <SectionHeading
          eyebrow="Selected work"
          title="Projects / repos"
          description="Production work, security tooling and open-source experiments. Select a technology to narrow the list."
        />

        <div className="mb-[0.8rem] mt-4 flex flex-wrap gap-[0.4rem]" role="group" aria-label="Filter projects by technology">
          {projectFilters.map((filter) => (
            <button
              className={
                filter === activeFilter
                  ? 'rounded border border-accent bg-accent px-3 py-[0.35rem] font-mono text-[0.78rem] text-accent-contrast transition-[background-color,border-color,color,transform] duration-200 active:scale-95'
                  : 'rounded border border-line bg-transparent px-3 py-[0.35rem] font-mono text-[0.78rem] text-muted transition-[background-color,border-color,color,transform] duration-200 hover:border-accent hover:text-ink active:scale-95'
              }
              key={filter}
              type="button"
              aria-pressed={filter === activeFilter}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, index) => (
            <ProjectCard key={`${activeFilter}-${project.id}`} project={project} index={index} />
          ))}
        </div>

        {github ? (
          <a
            className="mt-6 inline-flex min-h-[42px] items-center justify-center gap-2 rounded-md border border-line bg-surface px-4 py-[0.6rem] font-mono text-[0.88rem] font-bold text-ink transition-colors hover:border-accent"
            href={github.href}
            target="_blank"
            rel="noreferrer"
          >
            More projects on GitHub
            <ArrowUpRightIcon className="size-4" />
          </a>
        ) : null}
      </div>
    </section>
  );
}
