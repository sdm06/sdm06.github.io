import { certifications } from '../data/certifications';
import { Panel } from './Panel';

export function Certifications() {
  return (
    <Panel id="certifications" title="certifications" path="certs.yml" className="lg:col-span-12">
      <ul className="mt-2 grid grid-cols-1 gap-x-8 font-mono text-[0.82rem] sm:grid-cols-2">
        {certifications.map((certification) => (
          <li
            className="flex items-baseline justify-between gap-4 border-b border-line py-[0.3rem] text-muted"
            key={certification.title}
          >
            <span className="text-ink">{certification.title}</span>
            <span>
              {certification.issuer} · {certification.date}
            </span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
