import { education, languages } from '../data/education';
import { Panel } from './Panel';

export function Education() {
  return (
    <Panel id="education" title="education" path="degree.txt" className="panel--education">
      <p className="panel__lead">{education.degree}</p>
      <p className="panel__meta">
        {education.school} · {education.location}
      </p>
      <p className="panel__meta">{education.period}</p>
      <div className="mini-section">
        <h3>Languages</h3>
        <ul className="compact-list">
          {languages.map((item) => (
            <li key={item.language}>
              <span>{item.language}</span>
              <span>{item.level}</span>
            </li>
          ))}
        </ul>
      </div>
    </Panel>
  );
}
