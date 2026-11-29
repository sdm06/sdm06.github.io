import { About } from './About';
import { Certifications } from './Certifications';
import { Education } from './Education';
import { Experience } from './Experience';
import { Skills } from './Skills';

export function Overview() {
  return (
    <section className="section section--overview" id="overview">
      <div className="container overview__grid">
        <About />
        <Skills />
        <Experience />
        <Education />
        <Certifications />
      </div>
    </section>
  );
}
