import { certifications } from '../data/certifications';
import { Panel } from './Panel';

export function Certifications() {
  return (
    <Panel
      id="certifications"
      title="certifications"
      path="certs.yml"
      className="panel--certifications"
    >
      <ul className="compact-list compact-list--grid">
        {certifications.map((certification) => (
          <li key={certification.title}>
            <span>{certification.title}</span>
            <span>
              {certification.issuer} · {certification.date}
            </span>
          </li>
        ))}
      </ul>
    </Panel>
  );
}
