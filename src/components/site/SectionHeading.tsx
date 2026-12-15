import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type EyebrowProps = { children: ReactNode; tone?: "dark" | "light"; className?: string };

/** Uppercase micro-label with the square pixel marker borrowed from the logo. */
export function Eyebrow({ children, tone = "dark", className }: EyebrowProps) {
  return (
    <p
      className={cn(
        "micro-label flex items-center gap-3",
        tone === "dark" ? "text-muted-foreground" : "text-ink-muted",
        className,
      )}
    >
      <span aria-hidden="true" className={cn("size-1.5", tone === "dark" ? "bg-cyan" : "bg-blue")} />
      {children}
    </p>
  );
}

type SectionHeadingProps = {
  eyebrow: ReactNode;
  title: ReactNode;
  id?: string;
  tone?: "dark" | "light";
  className?: string;
};

export function SectionHeading({ eyebrow, title, id, tone = "dark", className }: SectionHeadingProps) {
  return (
    <div className={className}>
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2
        {...(id ? { id } : {})}
        data-reveal
        className={cn(
          "text-headline mt-7 text-balance",
          tone === "dark" ? "text-foreground" : "text-ink",
        )}
      >
        {title}
      </h2>
    </div>
  );
}
