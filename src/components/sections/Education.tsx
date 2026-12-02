import { GraduationCap } from "lucide-react";
import { education } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="relative border-t border-white/[0.06] bg-panel/40 py-24 md:py-32"
    >
      <div className="mx-auto grid max-w-6xl gap-4 px-5 sm:px-8 md:grid-cols-12 md:gap-16">
        <div className="md:col-span-5">
          <SectionHeading id="education-title" index="04" label="Education & training" title="Grounded in animation, VFX and hands-on training." />
        </div>

        <ol className="relative md:col-span-7 md:pt-2">
          <span aria-hidden className="absolute bottom-3 left-[11px] top-3 w-px bg-white/10" />
          {education.map((item, i) => {
            const current = item.status === "in-progress";
            return (
            <Reveal as="li" key={item.qualification} delay={i * 0.1} className="relative pb-12 pl-12 last:pb-0">
              <span
                aria-hidden
                className={`absolute left-0 top-1 flex size-6 items-center justify-center rounded-full border ${
                  current ? "border-accent/60 bg-accent/10" : "border-white/15 bg-ink"
                }`}
              >
                <span className={`size-2 rounded-full ${current ? "bg-accent" : "bg-white/30"}`} />
              </span>

              <div className="flex flex-wrap items-center gap-3">
                <p className="hud tabular-nums text-fg/70">{item.period}</p>
                {current ? (
                  <span className="hud rounded-full bg-accent/10 px-2.5 py-0.5 text-accent">In progress</span>
                ) : (
                  <span className="hud rounded-full bg-white/[0.05] px-2.5 py-0.5">Completed</span>
                )}
              </div>
              <h3 className="mt-3 font-display text-xl font-medium tracking-tight sm:text-2xl">
                {item.qualification}
              </h3>
              <p className="mt-2 flex items-center gap-2 text-muted">
                <GraduationCap className="size-4 shrink-0 text-faint" aria-hidden />
                {item.institution}
              </p>
            </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
