import { useRef } from "react";
import { useScrollAnimation } from "../../hooks/useScrollAnimation";
import { SERVICES } from "./data";

function ServiceCard({ s, i }: { s: (typeof SERVICES)[number]; i: number }) {
  const ref = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(1200px) rotateY(${px * 10}deg) rotateX(${-py * 10}deg) translateZ(0)`;
  };
  const onLeave = () => {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "perspective(1200px) rotateY(0) rotateX(0)";
  };

  return (
    <div
      data-card
      className="group relative min-w-[80vw] flex-shrink-0 snap-center md:min-w-0"
    >
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
        className="relative flex h-[480px] flex-col justify-between overflow-hidden border border-white/10 bg-[#0f0f0f] p-10 transition-colors duration-500 will-change-transform hover:border-[--lime]/40 hover:bg-[#141414]"
        style={{ transformStyle: "preserve-3d", transition: "transform 0.5s var(--ease-out-cinematic), background 0.5s, border-color 0.5s" }}
      >
        <div className="flex items-start justify-between">
          <span className="font-display text-xs uppercase tracking-[0.3em] text-white/40">
            {s.number}
          </span>
          <span
            className="text-5xl text-[--lime] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            style={{ transform: "translateZ(40px)" }}
            aria-hidden
          >
            {s.icon}
          </span>
        </div>

        <div>
          <h3 className="font-display text-4xl font-semibold leading-tight md:text-5xl">
            {s.title}
          </h3>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/60">
            {s.description}
          </p>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1 origin-left scale-x-0 bg-[--lime] transition-transform duration-700 group-hover:scale-x-100" />
      </div>
    </div>
  );
}

export function Services() {
  const ref = useRef<HTMLElement>(null);
  useScrollAnimation(ref, {
    from: { y: 60, opacity: 0 },
    to: { y: 0, opacity: 1, duration: 1, ease: "expo.out" },
    stagger: { selector: "[data-card]", amount: 0.4 },
  });

  return (
    <section
      id="services"
      ref={ref}
      className="relative border-t border-white/5 bg-[#0a0a0a] py-32 md:py-44"
    >
      <div className="mx-auto mb-16 flex max-w-7xl flex-col gap-6 px-6 md:flex-row md:items-end md:justify-between md:px-10">
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[--lime]">
            ◆ 02 — Services
          </p>
          <h2 className="font-display text-5xl font-bold tracking-tight md:text-7xl">
            What we do, <br />
            <span className="text-white/40">obsessively well.</span>
          </h2>
        </div>
        <p className="max-w-sm text-white/50">
          Four practices. One team. Engagements span identity systems, marketing
          sites, product UI and launch direction.
        </p>
      </div>

      <div className="no-scrollbar snap-x-cards flex w-full gap-6 overflow-x-auto px-6 pb-10 md:mx-auto md:grid md:max-w-7xl md:grid-cols-4 md:overflow-visible md:px-10">
        {SERVICES.map((s, i) => (
          <ServiceCard s={s} i={i} key={s.number} />
        ))}
      </div>
    </section>
  );
}
