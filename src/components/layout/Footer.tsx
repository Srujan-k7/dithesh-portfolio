import { ArrowUp, Box, Mail, Phone } from "lucide-react";
import { navLinks, profile } from "@/data/profile";
import { Logo } from "@/components/ui/Logo";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/[0.06]">
      <div className="mx-auto flex max-w-6xl flex-col gap-10 px-5 py-12 sm:px-8 md:flex-row md:items-start md:justify-between">
        <div>
          <a href="#top" className="flex items-center gap-2.5">
            <Logo className="size-6" />
            <span className="font-display text-sm font-medium uppercase tracking-[0.18em]">{profile.name}</span>
          </a>
          <p className="mt-3 text-sm text-muted">{profile.title} · {profile.location}</p>
        </div>

        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="transition-colors hover:text-fg">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="flex items-center gap-2" aria-label="Contact links">
          <li>
            <a
              href={`mailto:${profile.email}`}
              aria-label={`Email ${profile.name}`}
              className="hairline flex size-10 items-center justify-center rounded-full text-muted transition-colors hover:border-accent/40 hover:text-accent"
            >
              <Mail className="size-4" aria-hidden />
            </a>
          </li>
          <li>
            <a
              href={profile.phone.href}
              aria-label={`Call ${profile.name}`}
              className="hairline flex size-10 items-center justify-center rounded-full text-muted transition-colors hover:border-accent/40 hover:text-accent"
            >
              <Phone className="size-4" aria-hidden />
            </a>
          </li>
          <li>
            <a
              href={profile.viewer}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Interactive 3D viewer (opens in a new tab)"
              className="hairline flex size-10 items-center justify-center rounded-full text-muted transition-colors hover:border-accent/40 hover:text-accent"
            >
              <Box className="size-4" aria-hidden />
            </a>
          </li>
          <li>
            <a
              href="#top"
              aria-label="Back to top"
              className="hairline flex size-10 items-center justify-center rounded-full text-muted transition-colors hover:border-accent/40 hover:text-accent"
            >
              <ArrowUp className="size-4" aria-hidden />
            </a>
          </li>
        </ul>
      </div>
      <div className="border-t border-white/[0.06]">
        <p className="mx-auto max-w-6xl px-5 py-6 text-xs text-faint sm:px-8">
          © {year} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
