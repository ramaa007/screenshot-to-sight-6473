import { useRef } from "react";
import { PRIMARY_CTA } from "@/lib/site";
import { gsap, useMotion } from "@/lib/motion";
import { PrimaryButton, SecondaryButton } from "./Buttons";
import { Eyebrow } from "./SectionHeading";
import { HeroVisual } from "./HeroVisual";

const HEADLINE = ["We Create Digital", "Experiences That", "Move Businesses"] as const;

function offset(element: Element, key: "fx" | "fy") {
  return Number((element as SVGElement).dataset[key] ?? 0);
}

export function Hero() {
  const scope = useRef<HTMLElement>(null);

  useMotion(scope, (root) => {
    const q = gsap.utils.selector(root);

    const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
    tl.set(q("[data-hero-visual]"), { opacity: 1 })
      .fromTo(
        q(".hv-plane"),
        { opacity: 0, x: (_i, el: Element) => offset(el, "fx"), y: (_i, el: Element) => offset(el, "fy") },
        { opacity: 1, x: 0, y: 0, duration: 1.9, stagger: 0.05 },
        0.15,
      )
      .fromTo(
        q(".hv-line"),
        { strokeDashoffset: 1 },
        { strokeDashoffset: 0, duration: 2, stagger: 0.06, ease: "power3.inOut" },
        0.1,
      )
      .fromTo(q(".hv-fade"), { opacity: 0 }, { opacity: 1, duration: 1.4, stagger: 0.04, ease: "power2.out" }, 0.9)
      .fromTo(q("[data-hero-eyebrow]"), { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 1 }, 0.35)
      .fromTo(
        q("[data-hero-line]"),
        { opacity: 1, yPercent: 112 },
        { yPercent: 0, duration: 1.35, stagger: 0.11 },
        0.5,
      )
      .fromTo(q("[data-hero-copy]"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 1.1 }, 1.25)
      .fromTo(
        q("[data-hero-cta]"),
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 1, stagger: 0.1 },
        1.5,
      )
      .fromTo(q("[data-hero-foot]"), { opacity: 0 }, { opacity: 1, duration: 1.2, ease: "power2.out" }, 1.8);

    // Controlled parallax: the composition drifts as the hero leaves the viewport.
    gsap.to(q("[data-hero-visual]"), {
      yPercent: 14,
      ease: "none",
      scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: 0.6 },
    });
    gsap.to(q("[data-hero-content]"), {
      yPercent: -6,
      ease: "none",
      scrollTrigger: { trigger: root, start: "top top", end: "bottom top", scrub: 0.6 },
    });

    // Pointer depth, only for devices with a precise pointer.
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const layers = q("[data-depth]").map((layer) => {
      const depth = Number((layer as SVGElement).dataset["depth"] ?? 1);
      return {
        depth,
        x: gsap.quickTo(layer, "x", { duration: 1.4, ease: "power3.out" }),
        y: gsap.quickTo(layer, "y", { duration: 1.4, ease: "power3.out" }),
      };
    });
    const onMove = (event: PointerEvent) => {
      const rect = root.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      for (const layer of layers) {
        layer.x(nx * -26 * layer.depth);
        layer.y(ny * -18 * layer.depth);
      }
    };
    root.addEventListener("pointermove", onMove);
    return () => root.removeEventListener("pointermove", onMove);
  });

  return (
    <section
      ref={scope}
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-background"
    >
      <div
        aria-hidden="true"
        className="tech-grid pointer-events-none absolute inset-0 -z-20 [mask-image:linear-gradient(to_bottom,black,transparent_85%)]"
      />

      <div
        data-hero-visual
        data-hero-reveal
        className="pointer-events-none absolute -right-[38%] -top-[4%] -z-10 aspect-square w-[125%] opacity-60 sm:-right-[22%] sm:-top-[6%] sm:w-[95%] md:opacity-80 lg:inset-y-0 lg:-right-[7%] lg:top-0 lg:aspect-auto lg:h-full lg:w-[66%] lg:opacity-100"
      >
        <HeroVisual />
      </div>

      {/* Keeps the typography readable where the structure passes behind it */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-background via-background/75 to-transparent lg:bg-linear-to-r lg:from-background lg:via-background/55 lg:to-transparent"
      />

      <div
        data-hero-content
        className="container-site relative flex flex-1 flex-col justify-end pb-8 pt-40 lg:pb-10 lg:pt-44"
      >
        <div data-hero-eyebrow data-hero-reveal>
          <Eyebrow>Creative thinking. Connected technology.</Eyebrow>
        </div>

        <h1 id="hero-title" className="text-display mt-7 text-foreground lg:mt-9">
          {HEADLINE.map((line) => (
            <span key={line} className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
              <span data-hero-line data-hero-reveal className="block will-change-transform">
                {line}{" "}
              </span>
            </span>
          ))}
          <span className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
            <span data-hero-line data-hero-reveal className="block will-change-transform">
              Forward<span className="text-cyan">.</span>
            </span>
          </span>
        </h1>

        <div className="mt-9 grid gap-9 lg:mt-12 lg:grid-cols-12 lg:items-end lg:gap-8">
          <p data-hero-copy data-hero-reveal className="text-lead max-w-xl text-muted-foreground lg:col-span-5">
            From distinctive brands and high-performance websites to digital marketing, intelligent
            automation and custom software, we bring creativity and technology together to help
            businesses stand out, operate smarter and grow.
          </p>
          <div className="flex flex-col gap-3 sm:flex-row lg:col-span-6 lg:col-start-7 lg:justify-end">
            <div data-hero-cta data-hero-reveal className="flex">
              <PrimaryButton href={PRIMARY_CTA.href} className="flex-1 justify-between sm:flex-none">
                {PRIMARY_CTA.label}
              </PrimaryButton>
            </div>
            <div data-hero-cta data-hero-reveal className="flex">
              <SecondaryButton href="#portfolio" className="flex-1 justify-between sm:flex-none">
                Explore Our Work
              </SecondaryButton>
            </div>
          </div>
        </div>

        <div
          data-hero-foot
          data-hero-reveal
          className="mt-12 flex items-center justify-between gap-6 border-t border-line pt-5 lg:mt-16"
        >
          <p className="micro-label text-foreground">Strategy. Creativity. Technology. Growth.</p>
          <p className="micro-label hidden text-muted-foreground md:block">Brisbane, Queensland — Australia</p>
          <a
            href="#about"
            className="micro-label hidden items-center gap-3 text-muted-foreground transition-colors hover:text-cyan sm:flex"
          >
            Scroll
            <span aria-hidden="true" className="h-px w-10 bg-current" />
          </a>
        </div>
      </div>
    </section>
  );
}
