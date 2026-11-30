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
    <Panel id="about" title="about" path="about.md" className="lg:col-span-7">
      <p className="mt-[0.7rem] text-[0.9rem] text-muted">{profile.description}</p>
      <p className="mt-2 text-[0.84rem] text-muted">
        Outside web work I build Go and Rust tools and a GCP data pipeline. I like Linux, containers
        and the small details that make a deployment boring in a good way.
      </p>
      <dl className="mt-4 grid grid-cols-1 gap-x-4 gap-y-3 border-t border-line pt-4 sm:grid-cols-2">
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt className="font-mono text-[0.7rem] font-bold uppercase tracking-[0.08em] text-accent">
              {fact.label}
            </dt>
            <dd className="mt-[0.2rem] text-[0.84rem] text-muted">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </Panel>
  );
}
