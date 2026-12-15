import { useCallback, useEffect, useState } from "react";
import { NAV_ITEMS, PRIMARY_CTA, WHATSAPP_URL } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { PrimaryButton } from "./Buttons";
import { WhatsAppIcon } from "./WhatsAppIcon";

export function Header() {
  const [compact, setCompact] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const onScroll = () => setCompact(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      data-compact={compact}
      className={cn(
        "fixed inset-x-0 top-0 z-50 px-3 transition-[padding] duration-500 ease-out-expo sm:px-5",
        compact ? "pt-2 sm:pt-3" : "pt-3 sm:pt-6",
      )}
    >
      <a
        href="#main"
        className="micro-label absolute left-4 top-4 z-10 -translate-y-24 bg-cyan px-4 py-3 text-primary-foreground focus-visible:translate-y-0"
      >
        Skip to content
      </a>
      <div
        className={cn(
          "mx-auto flex max-w-[88rem] items-center justify-between gap-4 border backdrop-blur-xl transition-[height,background-color,border-color,padding] duration-500 ease-out-expo",
          compact
            ? "h-14 border-line-strong bg-background/80 pl-4 pr-2"
            : "h-[4.25rem] border-line bg-background/45 pl-5 pr-2.5 sm:pl-6",
        )}
      >
        <a href="#top" aria-label="TabKey Digital — home" className="flex shrink-0 items-center">
          <Logo
            eager
            className={cn("transition-[height] duration-500 ease-out-expo", compact ? "h-6" : "h-7 sm:h-8")}
          />
        </a>

        <nav aria-label="Primary" className="hidden xl:block">
          <ul className="flex items-center gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  className="group relative flex h-10 items-center px-3.5 text-[0.8125rem] tracking-tight text-muted-foreground transition-colors duration-300 hover:text-foreground"
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-3.5 bottom-1.5 h-px origin-left scale-x-0 bg-cyan transition-transform duration-500 ease-out-expo group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden h-10 items-center gap-2.5 px-3.5 text-[0.8125rem] tracking-tight text-foreground transition-colors duration-300 hover:text-cyan md:flex"
          >
            <WhatsAppIcon className="size-4" />
            WhatsApp Direct
          </a>
          <PrimaryButton
            href={PRIMARY_CTA.href}
            className={cn("hidden sm:inline-flex", compact ? "min-h-10" : "min-h-11")}
          >
            {PRIMARY_CTA.label}
          </PrimaryButton>
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            className="micro-label flex h-11 items-center gap-3 border border-line-strong px-4 text-foreground transition-colors hover:border-cyan hover:text-cyan xl:hidden"
          >
            Menu
            <span aria-hidden="true" className="flex w-4 flex-col gap-1">
              <span className="h-px w-full bg-current" />
              <span className="h-px w-2/3 self-end bg-current" />
            </span>
          </button>
        </div>
      </div>
      <MobileMenu open={menuOpen} onClose={closeMenu} />
    </header>
  );
}
