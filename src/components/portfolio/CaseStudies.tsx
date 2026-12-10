import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CASE_STUDIES, type CaseStudy } from "./data";
import { CaseStudyModal } from "./CaseStudyModal";

if (typeof window !== "undefined") gsap.registerPlugin(ScrollTrigger);

export function CaseStudies() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState<CaseStudy | null>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const distance = () => track.scrollWidth - window.innerWidth;
      const tween = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => "+=" + distance(),
          pin: true,
          scrub: 1.5,
          invalidateOnRefresh: true,
          onUpdate: (st) => {
            if (progressRef.current) {
              progressRef.current.style.transform = `scaleX(${st.progress})`;
            }
          },
        },
      });

      // Animate per-project title reveal
      const frames = track.querySelectorAll<HTMLElement>("[data-frame]");
      frames.forEach((frame) => {
        const reveal = frame.querySelector<HTMLElement>("[data-reveal]");
        if (!reveal) return;
        gsap.fromTo(
          reveal,
          { clipPath: "inset(0 100% 0 0)" },
          {
            clipPath: "inset(0 0% 0 0)",
            ease: "expo.out",
            duration: 1.2,
            scrollTrigger: {
              trigger: frame,
              containerAnimation: tween,
              start: "left center",
              toggleActions: "play none none reverse",
            },
          },
        );
      });
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section
        id="work"
        ref={sectionRef}
        className="relative h-screen w-full overflow-hidden border-t border-white/5 bg-black"
      >
        <div className="absolute left-6 top-8 z-10 md:left-10">
          <p className="text-xs uppercase tracking-[0.3em] text-[--lime]">◆ 03 — Selected Work</p>
        </div>

        <div
          ref={trackRef}
          className="flex h-full will-change-transform"
          style={{ width: `${CASE_STUDIES.length * 100}vw` }}
        >
          {CASE_STUDIES.map((p, i) => (
            <button
              key={p.id}
              data-frame
              onClick={() => setActive(p)}
              className="group relative flex h-screen w-screen flex-shrink-0 items-end overflow-hidden text-left"
            >
              <img
                src={p.hero}
                alt={p.name}
                loading={i === 0 ? "eager" : "lazy"}
                className="absolute inset-0 h-full w-full object-cover opacity-70 transition-transform duration-[1.4s] group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />

              <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-24 md:px-10">
                <p className="mb-4 text-xs uppercase tracking-[0.3em] text-white/60">
                  {String(i + 1).padStart(2, "0")} · {p.category} · {p.year}
                </p>
                <h3
                  data-reveal
                  className="font-display text-[14vw] font-bold leading-[0.9] tracking-tight md:text-[9vw]"
                >
                  {p.name}
                </h3>
                <p className="mt-6 text-sm uppercase tracking-[0.2em] text-[--lime]">
                  Open case study →
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Scrubber */}
        <div className="absolute bottom-6 left-6 right-6 z-10 flex items-center gap-4 md:left-10 md:right-10">
          <span className="font-mono text-xs text-white/40">01</span>
          <div className="relative h-px flex-1 bg-white/15">
            <div
              ref={progressRef}
              className="absolute inset-y-0 left-0 origin-left bg-[--lime]"
              style={{ width: "100%", transform: "scaleX(0)" }}
            />
          </div>
          <span className="font-mono text-xs text-white/40">
            {String(CASE_STUDIES.length).padStart(2, "0")}
          </span>
        </div>
      </section>

      <CaseStudyModal project={active} onClose={() => setActive(null)} />
    </>
  );
}
