import { education, languages } from '../data/education';
import { Panel } from './Panel';

export function Education() {
  return (
    <Panel id="education" title="education" path="degree.txt" className="lg:col-span-5" revealDelay={80}>
      <p className="mt-[0.7rem] text-[0.9rem] text-muted">{education.degree}</p>
      <p className="mt-[0.35rem] text-[0.85rem] text-muted">
        {education.school} · {education.location}
      </p>
      <p className="mt-[0.35rem] text-[0.85rem] text-muted">{education.period}</p>
      <div className="mt-4 border-t border-line pt-[0.9rem]">
        <h3 className="font-mono text-[0.78rem] font-bold uppercase tracking-[0.06em] text-ink">
          Languages
        </h3>
        <ul className="mt-2 grid gap-[0.45rem] font-mono text-[0.82rem]">
          {languages.map((item) => (
            <li className="flex items-baseline justify-between gap-4 text-muted" key={item.language}>
              <span className="text-ink">{item.language}</span>
              <span>{item.level}</span>
            </li>
          ))}
        </ul>
      </div>
    </Panel>
  );
}
