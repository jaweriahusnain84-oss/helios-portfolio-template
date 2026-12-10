import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

const SOCIALS = [
  { label: "GitHub", href: "https://github.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
  { label: "Dribbble", href: "https://dribbble.com" },
  { label: "Twitter", href: "https://twitter.com" },
];

export function Contact() {
  const ref = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const section = ref.current;
    const h = headingRef.current;
    if (!section || !h) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        h,
        { scale: 0.7, opacity: 0.4 },
        {
          scale: 1,
          opacity: 1,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top bottom",
            end: "center center",
            scrub: 1.2,
          },
        },
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={ref}
      className="relative overflow-hidden border-t border-white/5 bg-[#0a0a0a] pb-12 pt-32 md:pt-44"
    >
      <div className="mx-auto max-w-7xl px-6 text-center md:px-10">
        <p className="mb-6 text-xs uppercase tracking-[0.3em] text-[--lime]">
          ◆ 06 — Contact
        </p>
        <h2
          ref={headingRef}
          className="font-display text-[14vw] font-bold leading-[0.85] tracking-tight md:text-[12vw]"
        >
          LET'S WORK
          <br />
          <span className="text-[--lime]">TOGETHER.</span>
        </h2>

        <a
          href="mailto:hello@helios.studio"
          className="mt-12 inline-block font-display text-2xl tracking-tight md:text-4xl"
        >
          <span className="relative">
            hello@helios.studio
            <span className="absolute -bottom-2 left-0 h-px w-full origin-left scale-x-0 bg-[--lime] transition-transform duration-500 group-hover:scale-x-100" />
          </span>
        </a>

        <div className="mt-16 flex flex-wrap items-center justify-center gap-6">
          {SOCIALS.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="text-xs uppercase tracking-[0.25em] text-white/60 transition-colors hover:text-[--lime]"
            >
              {s.label} ↗
            </a>
          ))}
        </div>
      </div>

      <footer className="mx-auto mt-32 flex max-w-7xl flex-col items-center justify-between gap-4 border-t border-white/10 px-6 py-8 text-xs uppercase tracking-[0.2em] text-white/40 md:flex-row md:px-10">
        <span>© {new Date().getFullYear()} Helios Studio. Crafted with intent.</span>
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="hover:text-[--lime]"
        >
          Back to top ↑
        </button>
      </footer>
    </section>
  );
}
