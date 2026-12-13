import { useInView } from '../hooks/useInView';

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  const { ref, inView } = useInView<HTMLElement>();

  return (
    <header className="reveal max-w-[46rem]" ref={ref} data-visible={inView}>
      <p className="font-mono text-[0.76rem] font-bold uppercase tracking-[0.1em] text-accent before:mr-2 before:text-green before:content-['~/']">
        {eyebrow}
      </p>
      <h2 className="mt-2 font-mono text-[clamp(1.6rem,3vw,2.2rem)] font-semibold leading-tight tracking-[-0.04em]">
        {title}
      </h2>
      {description ? <p className="mt-[0.6rem] text-[0.92rem] text-muted">{description}</p> : null}
    </header>
  );
}
