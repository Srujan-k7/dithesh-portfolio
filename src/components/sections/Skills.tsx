import { Aperture, Box, Grid3x3, Paintbrush, type LucideIcon } from "lucide-react";
import { skills, software, type Skill } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

const icons: Record<Skill["icon"], LucideIcon> = {
  modeling: Box,
  uv: Grid3x3,
  texturing: Paintbrush,
  lighting: Aperture,
};

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="skills-title"
          index="03"
          label="Skills & tools"
          title="The full asset pipeline, from first polygon to final render."
        />

        {/* Pipeline */}
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
          {skills.map((skill, i) => {
            const Icon = icons[skill.icon];
            const isLast = i === skills.length - 1;
            return (
              <Reveal as="li" key={skill.name} delay={i * 0.08} className="relative lg:pr-8">
                <div className="hairline h-full rounded-2xl bg-panel/60 p-6 transition-colors duration-500 hover:border-accent/30 hover:bg-panel lg:border-0 lg:bg-transparent lg:p-0 lg:hover:bg-transparent">
                  <div className="flex items-center gap-4">
                    <span className="hairline flex size-12 shrink-0 items-center justify-center rounded-2xl bg-panel-2 text-accent lg:size-[4.5rem]">
                      <Icon className="size-6" strokeWidth={1.5} aria-hidden />
                    </span>
                    <span className="hud shrink-0">Step {String(i + 1).padStart(2, "0")}</span>
                    {/* Connector to the next step (desktop only); it starts after the label and stops before the next icon */}
                    {!isLast ? (
                      <span aria-hidden className="hidden flex-1 items-center lg:flex">
                        <span className="h-px flex-1 bg-gradient-to-r from-accent/45 to-white/10" />
                        <span className="size-1.5 rotate-45 border-r border-t border-white/25" />
                      </span>
                    ) : null}
                  </div>
                  <h3 className="mt-6 font-display text-lg font-medium tracking-tight">{skill.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{skill.detail}</p>
                </div>
              </Reveal>
            );
          })}
        </ol>

        {/* Software */}
        <Reveal className="mt-20">
          <p className="hud mb-5">Software I use</p>
          <ul className="grid gap-3 sm:grid-cols-3">
            {software.map((s) => (
              <li
                key={s.name}
                className="hairline group flex items-center gap-4 rounded-2xl bg-panel/60 p-4 transition-all duration-500 ease-out-expo hover:-translate-y-0.5 hover:border-white/20"
              >
                <span
                  aria-hidden
                  className={`flex size-12 shrink-0 items-center justify-center rounded-xl font-display text-lg font-semibold ${s.tile}`}
                >
                  {s.mark}
                </span>
                <span className="min-w-0">
                  <span className="block font-medium text-fg">{s.name}</span>
                  <span className="block truncate text-xs text-faint">{s.fullName}</span>
                </span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
