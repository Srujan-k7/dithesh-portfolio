import { ArrowUpRight, Box } from "lucide-react";
import { profile, projects } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="work-title"
          index="01"
          label="Selected work"
          title="Props, products and characters, modeled and textured end to end."
          intro="Personal projects where I took each asset through modeling, UV unwrapping and texturing to a finished render."
        />

        <ol className="space-y-20 md:space-y-28">
          {projects.map((project, i) => (
            <ProjectCard key={project.slug} project={project} index={i} />
          ))}
        </ol>

        {/* Interactive 3D viewer callout */}
        <Reveal className="mt-24 md:mt-32">
          <a
            href={profile.viewer}
            target="_blank"
            rel="noopener noreferrer"
            className="hairline group relative flex flex-col gap-8 overflow-hidden rounded-3xl bg-panel/60 p-8 transition-colors duration-500 hover:border-accent/40 sm:p-10 md:flex-row md:items-center md:justify-between"
          >
            <div
              aria-hidden
              className="absolute -right-24 -top-24 size-72 rounded-full bg-[radial-gradient(closest-side,rgba(95,227,208,0.16),transparent)] transition-opacity duration-700"
            />
            <div className="relative flex items-start gap-5">
              <span className="hairline flex size-14 shrink-0 items-center justify-center rounded-2xl bg-panel-2 text-accent">
                <Box className="size-6" strokeWidth={1.5} aria-hidden />
              </span>
              <div>
                <p className="hud mb-2 text-accent/80">Interactive 3D viewer</p>
                <h3 className="font-display text-xl font-medium tracking-tight sm:text-2xl">
                  Don&apos;t just look at renders. Spin the models.
                </h3>
                <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
                  Rotate, zoom and inspect my models in real time on my 3D works site.
                </p>
              </div>
            </div>
            <span className="relative inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-fg px-6 py-3.5 text-sm font-semibold text-ink transition-colors duration-300 group-hover:bg-accent md:self-center">
              Open 3D Viewer
              <ArrowUpRight className="size-4" aria-hidden />
              <span className="sr-only">(opens in a new tab)</span>
            </span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
