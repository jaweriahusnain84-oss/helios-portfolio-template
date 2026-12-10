import { useEffect, useRef, useState } from "react";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { STATS } from "./data";
import ThreeScene from "./ThreeScene";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const start = performance.now();
            const dur = 1600;
            const animate = (t: number) => {
              const p = Math.min(1, (t - start) / dur);
              const eased = 1 - Math.pow(1 - p, 3);
              setN(Math.round(eased * value));
              if (p < 1) requestAnimationFrame(animate);
            };
            requestAnimationFrame(animate);
            obs.disconnect();
          }
        }
      },
      { threshold: 0.4 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [value]);

  return (
    <span ref={ref} className="tabular-nums">
      {n}
      {suffix}
    </span>
  );
}

export function About() {
  const ref = useRef<HTMLElement>(null);
  useScrollAnimation(ref, {
    from: { y: 80, opacity: 0 },
    to: { y: 0, opacity: 1, duration: 1.2, ease: "expo.out" },
    stagger: { selector: "[data-fade]", amount: 0.15 },
  });

  return (
    <section
      id="about"
      ref={ref}
      className="relative overflow-hidden border-t border-white/5 bg-[#0a0a0a] py-32 md:py-44"
    >
      <ThreeScene
        shape="torus"
        color="#7b61ff"
        className="pointer-events-none absolute -right-32 top-1/2 h-[80vmin] w-[80vmin] -translate-y-1/2 opacity-25"
      />

      <div className="relative mx-auto grid max-w-7xl gap-16 px-6 md:grid-cols-2 md:px-10">
        <div>
          <p data-fade className="mb-10 text-xs uppercase tracking-[0.3em] text-[--lime]">
            ◆ 01 — About
          </p>
          <div className="space-y-10">
            {STATS.map((s, i) => (
              <div
                key={i}
                data-fade
                className="flex items-baseline justify-between border-b border-white/10 pb-4"
              >
                <span className="font-display text-6xl font-bold md:text-7xl">
                  <Counter value={s.value} suffix={s.suffix} />
                </span>
                <span className="text-xs uppercase tracking-[0.25em] text-white/50">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-end">
          <p
            data-fade
            className="font-display text-3xl leading-tight tracking-tight md:text-4xl"
          >
            We're a small, ferociously curious studio building digital products,
            brands and motion-first websites for ambitious teams.
          </p>
          <p data-fade className="mt-8 max-w-md text-base leading-relaxed text-white/60">
            From Series A startups to category leaders, we partner end-to-end —
            from positioning and identity through shipping production-grade web
            experiences. No agencies. No middlemen. Just craft.
          </p>
          <div data-fade className="mt-10 flex gap-4 text-xs uppercase tracking-[0.25em] text-white/40">
            <span>◆ Stockholm</span>
            <span>◆ Remote</span>
            <span>◆ 2017—</span>
          </div>
        </div>
      </div>
    </section>
  );
}
