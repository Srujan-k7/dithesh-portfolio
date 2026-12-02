"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowDownToLine, ArrowRight, ArrowUpRight, Box } from "lucide-react";
import { profile } from "@/data/profile";
import { Button } from "@/components/ui/Button";
import { Viewport } from "@/components/ui/Viewport";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();

  const item = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 28 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 1, delay, ease },
  });

  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="grain relative isolate flex min-h-dvh flex-col justify-center overflow-hidden pb-20 pt-28 sm:pt-32 lg:pb-24 lg:pt-28"
    >
      {/* Backdrop: studio glow + perspective grid floor */}
      <div aria-hidden className="absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-[-20%] h-[70vh] w-[90vw] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(95,227,208,0.10),transparent)]" />
        <div className="grid-floor absolute inset-x-[-50%] top-[55%] h-[90vh]" />
        <div className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-b from-transparent via-ink/80 to-ink" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
        <div>
          <motion.p {...item(0.05)} className="hud mb-7 flex items-center gap-2.5">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            <span className="text-muted">Open to studio opportunities</span>
          </motion.p>

          <motion.h1
            {...item(0.15)}
            id="hero-title"
            className="font-display text-[clamp(3.25rem,11vw,7rem)] font-medium leading-[0.9] tracking-[-0.03em]"
          >
            {profile.name}
            <span className="text-accent">.</span>
          </motion.h1>

          <motion.p
            {...item(0.25)}
            className="mt-5 font-display text-lg font-normal tracking-tight text-muted sm:text-xl"
          >
            {profile.title}
          </motion.p>

          <motion.p {...item(0.35)} className="mt-7 max-w-md text-base leading-relaxed text-fg/80 sm:text-lg">
            I build 3D assets with clean topology and bring them to life through detailed,
            material-driven texturing, from hard-surface props to stylized characters.
          </motion.p>

          <motion.div {...item(0.45)} className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Button href="#work" icon={<ArrowRight className="size-4" aria-hidden />}>
              Explore My Work
            </Button>
            <Button
              href={profile.resume}
              download
              variant="ghost"
              icon={<ArrowDownToLine className="size-4" aria-hidden />}
            >
              Download Resume
            </Button>
          </motion.div>

          <motion.a
            {...item(0.5)}
            href={profile.viewer}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-5 inline-flex items-center gap-2 text-sm text-muted transition-colors hover:text-accent"
          >
            <Box className="size-4 text-accent" aria-hidden />
            Explore my models in interactive 3D
            <ArrowUpRight
              className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              aria-hidden
            />
            <span className="sr-only">(opens in a new tab)</span>
          </motion.a>
        </div>

        <motion.div
          initial={reduce ? false : { opacity: 0, y: 40, rotateX: 8 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1.3, delay: 0.3, ease }}
          style={{ transformPerspective: 1200 }}
        >
          <Viewport />
        </motion.div>
      </div>

      {/* Scroll cue */}
      <motion.a
        href="#work"
        aria-label="Scroll to selected work"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="scroll-cue absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-3 text-faint transition-colors hover:text-fg"
      >
        <span className="hud">Scroll</span>
        <span className="relative h-10 w-px overflow-hidden bg-white/10">
          <span className="absolute inset-x-0 top-0 h-4 animate-[scroll-cue_2s_ease-in-out_infinite] bg-accent motion-reduce:animate-none" />
        </span>
      </motion.a>
    </section>
  );
}
