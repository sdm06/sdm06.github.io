import { skillGroups } from '../data/skills';
import { Panel } from './Panel';

export function Skills() {
  return (
    <Panel id="skills" title="toolbox" path="stack.json" className="lg:col-span-5" revealDelay={80}>
      <div className="mt-[0.85rem] grid gap-[0.9rem]">
        {skillGroups.map((group) => (
          <div key={group.title}>
            <h3 className="font-mono text-[0.78rem] font-bold uppercase tracking-[0.06em] text-ink">
              {group.title}
            </h3>
            <ul className="mt-[0.45rem] flex flex-wrap gap-[0.3rem] font-mono">
              {group.items.map((item) => (
                <li
                  className="rounded border border-line bg-surface px-[0.45rem] py-[0.15rem] text-[0.68rem] text-muted"
                  key={item}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Panel>
  );
}
