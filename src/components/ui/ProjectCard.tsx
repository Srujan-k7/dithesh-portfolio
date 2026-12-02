import { ArrowUpRight, Box } from "lucide-react";
import Image from "next/image";
import type { Project } from "@/data/profile";
import { Reveal } from "./Reveal";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  const flipped = index % 2 === 1;
  const number = String(index + 1).padStart(2, "0");

  return (
    <Reveal as="li" className="group">
      <article
        aria-labelledby={`${project.slug}-title`}
        className="grid items-center gap-8 md:grid-cols-12 md:gap-12"
      >
        {/* Render */}
        <div className={`md:col-span-7 ${flipped ? "md:order-2" : ""}`}>
          <div
            className={`hairline relative overflow-hidden rounded-2xl ${
              project.tone === "studio" ? "bg-[#3a3a3a]" : "bg-black"
            } shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] transition-colors duration-500 group-hover:border-white/20`}
          >
            <div className="relative aspect-video">
              <Image
                src={project.image}
                alt={`${project.title}, ${project.category.toLowerCase()} by Dithesh`}
                fill
                sizes="(min-width: 1152px) 640px, (min-width: 768px) 58vw, 100vw"
                className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover:scale-[1.04]"
              />
              {/* Soft vignette + accent edge light on hover */}
              <div
                aria-hidden
                className="absolute inset-0 bg-[radial-gradient(120%_90%_at_50%_40%,transparent_55%,rgba(0,0,0,0.55))]"
              />
              <div
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-accent/70 to-transparent opacity-0 transition-opacity duration-700 group-hover:opacity-100"
              />
            </div>
            <span className="hud absolute left-4 top-4 rounded-full bg-black/50 px-2.5 py-1 backdrop-blur">
              {number} — {project.category}
            </span>
          </div>
        </div>

        {/* Details */}
        <div className={`md:col-span-5 ${flipped ? "md:order-1" : ""}`}>
          <span
            aria-hidden
            className="block font-mono text-5xl font-medium leading-none text-white/[0.07] md:text-7xl"
          >
            {number}
          </span>
          <h3
            id={`${project.slug}-title`}
            className="mt-4 font-display text-2xl font-medium tracking-tight sm:text-3xl"
          >
            {project.title}
          </h3>
          <p className="hud mt-2 text-accent/80">{project.category}</p>
          <p className="mt-5 text-base leading-relaxed text-muted">{project.description}</p>

          <div className="mt-6">
            <p className="hud mb-3">Focus</p>
            <ul className="flex flex-wrap gap-2" aria-label={`${project.title} focus areas`}>
              {project.focus.map((f) => (
                <li
                  key={f}
                  className="hairline rounded-full bg-white/[0.03] px-3 py-1.5 text-xs text-fg/80"
                >
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {project.viewer ? (
            <a
              href={project.viewer}
              target="_blank"
              rel="noopener noreferrer"
              className="group/link mt-8 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/[0.06] px-4 py-2.5 text-sm font-medium text-accent transition-colors hover:border-accent/60 hover:bg-accent/10"
            >
              <Box className="size-4" aria-hidden />
              View in 3D
              <ArrowUpRight
                className="size-3.5 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                aria-hidden
              />
              <span className="sr-only">: {project.title}, opens in a new tab</span>
            </a>
          ) : null}
        </div>
      </article>
    </Reveal>
  );
}
