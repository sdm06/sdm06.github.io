import { experience } from '../data/experience';
import { Panel } from './Panel';

export function Experience() {
  return (
    <Panel id="experience" title="work log" path="history.log" className="lg:col-span-7">
      <ol className="mt-[0.85rem] grid gap-[0.9rem]">
        {experience.map((item) => (
          <li className="border-l border-line pl-4" key={`${item.company}-${item.period}`}>
            <div className="flex flex-wrap gap-x-4 gap-y-[0.35rem] font-mono text-[0.72rem] text-accent">
              <span>{item.period}</span>
              <span>
                {item.company}
                {item.location ? ` · ${item.location}` : ''}
              </span>
            </div>
            <h3 className="mt-[0.2rem] text-base tracking-[-0.02em]">{item.role}</h3>
            <p className="mt-[0.3rem] text-[0.85rem] text-muted">{item.description}</p>
            <ul className="mt-[0.55rem] flex flex-wrap gap-[0.3rem] font-mono">
              {item.tags.map((tag) => (
                <li
                  className="rounded border border-line bg-surface px-[0.45rem] py-[0.15rem] text-[0.68rem] text-muted"
                  key={tag}
                >
                  {tag}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Panel>
  );
}
