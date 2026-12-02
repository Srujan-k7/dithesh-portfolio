import { ArrowDownToLine, ArrowUpRight, Box, MapPin, Phone } from "lucide-react";
import { profile } from "@/data/profile";
import { Button } from "@/components/ui/Button";
import { CopyEmail } from "@/components/ui/CopyEmail";
import { Reveal } from "@/components/ui/Reveal";

export function Contact() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="relative isolate overflow-hidden py-24 md:py-36">
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute bottom-[-30%] left-1/2 h-[80%] w-[110%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(95,227,208,0.12),transparent)]" />
        <div className="grid-floor absolute inset-x-[-50%] top-[60%] h-[80vh] opacity-60" />
      </div>

      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <div className="mb-6 flex items-center gap-3">
            <span className="hud text-accent">05</span>
            <span className="h-px w-10 bg-white/15" aria-hidden />
            <span className="hud">Contact</span>
          </div>
          <h2
            id="contact-title"
            className="max-w-4xl font-display text-[clamp(2.25rem,7vw,5rem)] font-medium leading-[1] tracking-[-0.03em]"
          >
            Have a role or project in mind? <span className="text-muted">Let&apos;s talk.</span>
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-12 md:mt-16">
          <div className="hairline rounded-3xl bg-panel/50 p-6 backdrop-blur-xl sm:p-10">
            <p className="hud mb-3">Email</p>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <a
                href={`mailto:${profile.email}`}
                className="group inline-flex items-center gap-3 break-all font-display text-2xl font-medium tracking-tight transition-colors hover:text-accent sm:text-3xl md:text-4xl"
              >
                {profile.email}
                <ArrowUpRight
                  className="size-6 shrink-0 text-accent transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 sm:size-8"
                  aria-hidden
                />
              </a>
              <CopyEmail email={profile.email} />
            </div>

            <div className="mt-10 grid gap-px overflow-hidden rounded-2xl bg-white/[0.06] sm:grid-cols-2">
              <a
                href={profile.phone.href}
                className="group flex items-center gap-4 bg-ink/80 p-5 transition-colors hover:bg-ink"
              >
                <span className="hairline flex size-10 items-center justify-center rounded-full text-accent">
                  <Phone className="size-4" aria-hidden />
                </span>
                <span>
                  <span className="hud block">Phone</span>
                  <span className="mt-1 block text-fg/90 group-hover:text-fg">{profile.phone.display}</span>
                </span>
              </a>
              <div className="flex items-center gap-4 bg-ink/80 p-5">
                <span className="hairline flex size-10 items-center justify-center rounded-full text-accent">
                  <MapPin className="size-4" aria-hidden />
                </span>
                <span>
                  <span className="hud block">Location</span>
                  <span className="mt-1 block text-fg/90">{profile.location}</span>
                </span>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Button href={`mailto:${profile.email}?subject=Hello%20Dithesh`} icon={<ArrowUpRight className="size-4" aria-hidden />}>
                Send an Email
              </Button>
              <Button
                href={profile.resume}
                download
                variant="ghost"
                icon={<ArrowDownToLine className="size-4" aria-hidden />}
              >
                Download Resume
              </Button>
              <Button
                href={profile.viewer}
                target="_blank"
                rel="noopener noreferrer"
                variant="ghost"
                icon={<Box className="size-4 text-accent" aria-hidden />}
              >
                3D Viewer<span className="sr-only"> (opens in a new tab)</span>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
