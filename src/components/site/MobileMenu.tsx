import { useEffect, useRef } from "react";
import { NAV_ITEMS, PRIMARY_CTA, WHATSAPP_URL } from "@/lib/site";
import { Logo } from "./Logo";
import { PrimaryButton, SecondaryButton } from "./Buttons";
import { WhatsAppIcon } from "./WhatsAppIcon";

type MobileMenuProps = { open: boolean; onClose: () => void };

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function MobileMenu({ open, onClose }: MobileMenuProps) {
  const panel = useRef<HTMLDivElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButton.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panel.current) return;
      const items = Array.from(panel.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previous?.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      ref={panel}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-background animate-in fade-in duration-300"
    >
      <div aria-hidden="true" className="tech-grid pointer-events-none absolute inset-0 opacity-60" />
      <div className="container-site relative flex h-20 shrink-0 items-center justify-between">
        <Logo className="h-7" />
        <button
          ref={closeButton}
          type="button"
          onClick={onClose}
          className="micro-label flex min-h-12 items-center gap-3 border border-line-strong px-4 text-foreground transition-colors hover:border-cyan hover:text-cyan"
        >
          Close
          <svg viewBox="0 0 14 14" aria-hidden="true" className="size-3 fill-none stroke-current">
            <path d="M1 1l12 12M13 1 1 13" strokeWidth="1.4" />
          </svg>
        </button>
      </div>

      <nav aria-label="Mobile" className="container-site relative flex-1 py-6">
        <ul className="border-t border-line">
          {NAV_ITEMS.map((item, index) => (
            <li
              key={item.label}
              className="animate-menu-in border-b border-line"
              style={{ animationDelay: `${80 + index * 55}ms` }}
            >
              <a
                href={item.href}
                onClick={onClose}
                className="group flex items-baseline gap-4 py-3 text-[clamp(2.25rem,9.5vw,4.5rem)] font-medium leading-[1.05] tracking-[-0.045em] text-foreground transition-colors hover:text-cyan"
              >
                <span className="micro-label w-7 shrink-0 text-muted-foreground group-hover:text-cyan">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0">{item.label}</span>
                {item.upcoming ? (
                  <span className="micro-label ml-auto shrink-0 self-center text-muted-foreground">Soon</span>
                ) : null}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="container-site relative flex shrink-0 flex-col gap-3 pb-8 sm:flex-row">
        <PrimaryButton href={PRIMARY_CTA.href} onClick={onClose} className="justify-between sm:justify-start">
          {PRIMARY_CTA.label}
        </PrimaryButton>
        <SecondaryButton href={WHATSAPP_URL} external className="justify-between sm:justify-start">
          <span className="flex items-center gap-2.5">
            <WhatsAppIcon className="size-4" />
            WhatsApp Direct
          </span>
        </SecondaryButton>
      </div>
    </div>
  );
}
