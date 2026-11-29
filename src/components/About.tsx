import { profile } from '../data/profile';
import { Panel } from './Panel';

const facts = [
  { label: 'Based', value: profile.location },
  { label: 'Focus', value: profile.focus },
  { label: 'Learning', value: profile.learning },
  { label: 'Study', value: profile.currently },
];

export function About() {
  return (
    <Panel id="about" title="about" path="about.md" className="panel--about">
      <p className="panel__lead">{profile.description}</p>
      <p className="panel__lead panel__lead--small">
        Outside web work I build Go and Rust tools and a GCP data pipeline. I like Linux, containers
        and the small details that make a deployment boring in a good way.
      </p>
      <dl className="fact-grid">
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt>{fact.label}</dt>
            <dd>{fact.value}</dd>
          </div>
        ))}
      </dl>
    </Panel>
  );
}
