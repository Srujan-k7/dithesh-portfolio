"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { projects } from "@/data/profile";

const INTERVAL = 4200;

/**
 * Hero visual: a 3D-viewport-style frame that cycles through the project renders.
 * Pauses on hover/focus and when the user prefers reduced motion.
 */
export function Viewport() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const current = projects[index];

  useEffect(() => {
    if (paused || reduce) return;
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % projects.length), INTERVAL);
    return () => window.clearTimeout(id);
  }, [index, paused, reduce]);

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      {/* Glow behind the frame */}
      <div
        aria-hidden
        className="absolute -inset-10 -z-10 rounded-[3rem] bg-[radial-gradient(closest-side,rgba(95,227,208,0.16),transparent)] blur-2xl"
      />

      <figure className="hairline relative overflow-hidden rounded-2xl bg-black shadow-[0_40px_120px_-40px_rgba(0,0,0,0.9)]">
        {/* Top HUD bar */}
        <div className="relative z-10 flex items-center justify-between border-b border-white/[0.06] bg-black/60 px-4 py-2.5 backdrop-blur">
          <div className="flex items-center gap-3">
            <span className="flex gap-1.5" aria-hidden>
              <span className="size-2 rounded-full bg-white/15" />
              <span className="size-2 rounded-full bg-white/15" />
              <span className="size-2 rounded-full bg-white/15" />
            </span>
            <span className="hud">persp</span>
            <span className="hud flex items-center gap-1.5 text-accent/80">
              <span className="size-1.5 rounded-full bg-accent" aria-hidden />
              lit
            </span>
          </div>
          <span className="hud tabular-nums" aria-live="polite">
            {String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
          </span>
        </div>

        {/* Render */}
        <div className="relative aspect-video">
          {/* All renders stay mounted and crossfade, so nothing pops or goes stale mid-transition */}
          {projects.map((p, i) => (
            <motion.div
              key={p.slug}
              className="absolute inset-0"
              initial={false}
              animate={{ opacity: i === index ? 1 : 0, scale: i === index || reduce ? 1 : 1.04 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              aria-hidden={i !== index}
            >
              <Image
                src={p.image}
                alt={i === index ? `${p.title}, ${p.category.toLowerCase()} by Dithesh` : ""}
                fill
                priority={i === 0}
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
            </motion.div>
          ))}

          {/* Corner brackets */}
          <div aria-hidden className="pointer-events-none absolute inset-3 sm:inset-4">
            {[
              "left-0 top-0 border-l border-t",
              "right-0 top-0 border-r border-t",
              "bottom-0 left-0 border-b border-l",
              "bottom-0 right-0 border-b border-r",
            ].map((pos) => (
              <span key={pos} className={`absolute size-4 border-white/30 ${pos}`} />
            ))}
          </div>

          {/* Axis gizmo (Maya colors: X red, Y green, Z blue) */}
          <svg
            aria-hidden
            viewBox="0 0 48 48"
            className="absolute bottom-5 left-5 size-10 opacity-80 sm:bottom-6 sm:left-6"
          >
            <line x1="14" y1="34" x2="34" y2="34" stroke="#f05454" strokeWidth="1.5" />
            <line x1="14" y1="34" x2="14" y2="12" stroke="#7bd85a" strokeWidth="1.5" />
            <line x1="14" y1="34" x2="6" y2="42" stroke="#4f8cff" strokeWidth="1.5" />
            <text x="36" y="37" fontSize="7" fill="#f05454" fontFamily="monospace">x</text>
            <text x="12" y="9" fontSize="7" fill="#7bd85a" fontFamily="monospace">y</text>
            <text x="1" y="47" fontSize="7" fill="#4f8cff" fontFamily="monospace">z</text>
          </svg>
        </div>

        <figcaption className="flex items-center justify-between gap-4 border-t border-white/[0.06] bg-black/60 px-4 py-3">
          {/* Keyed so each change remounts with a quick fade-in; there is no exit to get stuck */}
          <motion.div
            key={current.slug}
            initial={reduce ? false : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="min-w-0"
          >
            <p className="truncate text-sm font-medium text-fg">{current.title}</p>
            <p className="hud mt-0.5 truncate">{current.category}</p>
          </motion.div>

          <div className="flex shrink-0 items-center gap-1.5" role="group" aria-label="Choose a render">
            {projects.map((p, i) => (
              <button
                key={p.slug}
                type="button"
                onClick={() => setIndex(i)}
                aria-label={`Show ${p.title}`}
                aria-pressed={i === index}
                className="group/dot flex h-6 items-center px-0.5"
              >
                <span
                  className={`block h-1 rounded-full transition-all duration-500 ease-out-expo ${
                    i === index ? "w-6 bg-accent" : "w-2.5 bg-white/20 group-hover/dot:bg-white/45"
                  }`}
                />
              </button>
            ))}
          </div>
        </figcaption>
      </figure>
    </div>
  );
}
