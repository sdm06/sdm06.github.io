import { experience } from '../data/experience';
import { Panel } from './Panel';

export function Experience() {
  return (
    <Panel id="experience" title="work log" path="history.log" className="panel--experience">
      <ol className="compact-timeline">
        {experience.map((item) => (
          <li key={`${item.company}-${item.period}`}>
            <div className="compact-timeline__meta">
              <span>{item.period}</span>
              <span>
                {item.company}
                {item.location ? ` · ${item.location}` : ''}
              </span>
            </div>
            <h3>{item.role}</h3>
            <p>{item.description}</p>
            <ul className="tag-list">
              {item.tags.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Panel>
  );
}
