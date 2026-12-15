import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonProps = {
  href: string;
  children: ReactNode;
  /** `dark` sits on near-black sections, `light` on paper sections. */
  tone?: "dark" | "light";
  external?: boolean;
  className?: string;
  onClick?: () => void;
};

function Arrow() {
  return (
    <svg viewBox="0 0 16 16" aria-hidden="true" className="size-3.5 fill-none stroke-current">
      <path d="M2 8h11M9 3.5 13.5 8 9 12.5" strokeWidth="1.4" />
    </svg>
  );
}

function linkProps(external: boolean | undefined) {
  return external ? { target: "_blank", rel: "noopener noreferrer" } : {};
}

const base =
  "group/btn inline-flex min-h-12 items-stretch text-sm font-medium tracking-tight transition-colors duration-300";

export function PrimaryButton({ href, children, tone = "dark", external, className, onClick }: ButtonProps) {
  return (
    <a
      href={href}
      {...linkProps(external)}
      {...(onClick ? { onClick } : {})}
      className={cn(
        base,
        tone === "dark"
          ? "bg-cyan text-primary-foreground hover:bg-foreground"
          : "bg-ink text-paper hover:bg-blue",
        className,
      )}
    >
      <span className="flex items-center px-5">{children}</span>
      <span
        className={cn(
          "flex w-12 items-center justify-center overflow-hidden border-l",
          tone === "dark" ? "border-primary-foreground/20" : "border-paper/20",
        )}
      >
        <span className="transition-transform duration-500 ease-out-expo group-hover/btn:translate-x-1">
          <Arrow />
        </span>
      </span>
    </a>
  );
}

export function SecondaryButton({ href, children, tone = "dark", external, className, onClick }: ButtonProps) {
  return (
    <a
      href={href}
      {...linkProps(external)}
      {...(onClick ? { onClick } : {})}
      className={cn(
        base,
        "items-center gap-3 border px-5",
        tone === "dark"
          ? "border-line-strong text-foreground hover:border-cyan hover:text-cyan"
          : "border-ink/30 text-ink hover:border-ink hover:bg-ink hover:text-paper",
        className,
      )}
    >
      {children}
      <span className="transition-transform duration-500 ease-out-expo group-hover/btn:translate-x-1">
        <Arrow />
      </span>
    </a>
  );
}
