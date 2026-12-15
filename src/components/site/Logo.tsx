import logo from "@/assets/tabkey-digital-logo.png.asset.json";
import { cn } from "@/lib/utils";

/** The official TabKey Digital logo, unaltered. Screen blending drops its black backing on dark surfaces. */
export function Logo({ className, eager = false }: { className?: string; eager?: boolean }) {
  return (
    <img
      src={logo.url}
      alt="TabKey Digital"
      width={1647}
      height={373}
      {...(eager ? { fetchPriority: "high" as const } : { loading: "lazy" as const })}
      decoding="async"
      className={cn("w-auto mix-blend-screen", className)}
    />
  );
}
