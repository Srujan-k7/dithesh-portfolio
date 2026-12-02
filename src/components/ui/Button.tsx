import type { AnchorHTMLAttributes, ReactNode } from "react";

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "primary" | "ghost";
  icon?: ReactNode;
};

const base =
  "group inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 ease-out-expo active:scale-[0.98]";

const variants = {
  primary:
    "bg-fg text-ink hover:bg-accent shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_8px_30px_-8px_rgba(95,227,208,0.35)]",
  ghost: "hairline bg-white/[0.03] text-fg backdrop-blur hover:border-white/25 hover:bg-white/[0.07]",
};

/** Link styled as a button. All CTAs on this site navigate or download, so they are anchors. */
export function Button({ variant = "primary", icon, className = "", children, ...props }: ButtonProps) {
  return (
    <a className={`${base} ${variants[variant]} ${className}`} {...props}>
      {children}
      {icon ? (
        <span className="transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5">
          {icon}
        </span>
      ) : null}
    </a>
  );
}
