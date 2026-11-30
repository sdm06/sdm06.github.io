import { About } from './About';
import { Certifications } from './Certifications';
import { Education } from './Education';
import { Experience } from './Experience';
import { Skills } from './Skills';

export function Overview() {
  return (
    <section className="py-6" id="overview">
      <div className="mx-auto grid w-full max-w-[1120px] grid-cols-1 items-start gap-4 px-5 max-[680px]:px-3 lg:grid-cols-12">
        <About />
        <Skills />
        <Experience />
        <Education />
        <Certifications />
      </div>
    </section>
  );
}
