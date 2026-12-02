import Image from "next/image";
import { education, profile } from "@/data/profile";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function About() {
  const training = education.find((e) => e.status === "in-progress");
  const degree = education.find((e) => e.qualification.startsWith("BSc"));

  const facts = [
    { label: "Based in", value: profile.location },
    training ? { label: "Currently", value: `${training.qualification}, ${training.institution}` } : null,
    degree ? { label: "Degree", value: `${degree.qualification}, ${degree.period.replace(/\s/g, "")}` } : null,
    { label: "Languages", value: profile.languages.join(", ") },
  ].filter((f): f is { label: string; value: string } => f !== null);

  return (
    <section
      id="about"
      aria-labelledby="about-title"
      className="relative border-t border-white/[0.06] bg-panel/40 py-24 md:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          id="about-title"
          index="02"
          label="About me"
          title="Clean topology, honest materials and a lot of practice."
        />

        <div className="grid gap-12 md:grid-cols-12 md:gap-16">
          <Reveal className="md:col-span-5 lg:col-span-4">
            <figure className="hairline relative mx-auto max-w-sm overflow-hidden rounded-2xl bg-panel-2">
              <div className="relative aspect-[4/5]">
                <Image
                  src={profile.photo}
                  alt="Portrait of Dithesh"
                  fill
                  sizes="(min-width: 768px) 360px, 90vw"
                  className="object-cover grayscale-[15%]"
                />
                <div
                  aria-hidden
                  className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent"
                />
              </div>
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5">
                <div>
                  <p className="font-display text-base font-medium">{profile.name}</p>
                  <p className="hud mt-1">{profile.title}</p>
                </div>
              </figcaption>
            </figure>
          </Reveal>

          <div className="md:col-span-7 lg:col-span-8">
            <Reveal delay={0.1} className="space-y-5 text-lg leading-relaxed text-fg/80">
              <p>
                I&apos;m an aspiring 3D modeling artist with a BSc in Animation and VFX from Sharada
                College, currently in a training program with Magic Bus India Foundation. Most of
                what I know, I&apos;ve learned by building: self-driven personal projects where I take
                an asset from modeling through UV unwrapping to the final texture.
              </p>
              <p className="text-base text-muted sm:text-lg">
                I care about the parts of the craft that hold up up close: clean topology, accurate
                proportions, and texture detail that tells you what a surface is made of, whether
                that&apos;s worn blade edges, leather and metal, or a polished product finish.
              </p>
              <p className="text-base text-muted sm:text-lg">
                Next, I&apos;m looking to grow in a professional studio environment, bringing concepts
                to life alongside experienced artists.
              </p>
            </Reveal>

            <Reveal delay={0.2}>
              <dl className="mt-12 grid gap-px overflow-hidden rounded-2xl bg-white/[0.06] sm:grid-cols-2">
                {facts.map((fact) => (
                  <div key={fact.label} className="bg-ink p-5">
                    <dt className="hud mb-2">{fact.label}</dt>
                    <dd className="text-sm text-fg/90">{fact.value}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
