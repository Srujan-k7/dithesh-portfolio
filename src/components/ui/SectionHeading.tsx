import { Reveal } from "./Reveal";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: string;
  id?: string;
  intro?: string;
};

export function SectionHeading({ index, label, title, id, intro }: SectionHeadingProps) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <div className="mb-5 flex items-center gap-3">
        <span className="hud text-accent">{index}</span>
        <span className="h-px w-10 bg-white/15" aria-hidden />
        <span className="hud">{label}</span>
      </div>
      <h2
        id={id}
        className="max-w-3xl font-display text-3xl font-medium leading-[1.1] tracking-tight text-fg sm:text-4xl md:text-5xl"
      >
        {title}
      </h2>
      {intro ? <p className="mt-5 max-w-xl text-base leading-relaxed text-muted">{intro}</p> : null}
    </Reveal>
  );
}
