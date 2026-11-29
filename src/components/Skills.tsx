import { skillGroups } from '../data/skills';
import { Panel } from './Panel';

export function Skills() {
  return (
    <Panel id="skills" title="toolbox" path="stack.json" className="panel--skills">
      <div className="skill-map">
        {skillGroups.map((group) => (
          <div className="skill-map__group" key={group.title}>
            <h3>{group.title}</h3>
            <ul className="tag-list">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Panel>
  );
}
