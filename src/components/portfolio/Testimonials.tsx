import { TESTIMONIALS } from "./data";

export function Testimonials() {
  const row = [...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS];
  return (
    <section className="relative overflow-hidden border-t border-white/5 bg-[#0a0a0a] py-32 md:py-44">
      <div className="mx-auto mb-16 max-w-7xl px-6 md:px-10">
        <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[--lime]">
          ◆ 05 — Kind words
        </p>
        <h2 className="font-display text-5xl font-bold tracking-tight md:text-7xl">
          Trusted by <span className="text-white/40">people who ship.</span>
        </h2>
      </div>

      <div className="marquee-wrap overflow-hidden">
        <div className="marquee-track flex w-max gap-6 px-6">
          {row.map((t, i) => (
            <article
              key={i}
              className="flex w-[420px] flex-shrink-0 flex-col justify-between gap-8 border border-white/10 bg-[#111] p-8"
            >
              <p className="font-display text-xl leading-snug text-white">
                "{t.quote}"
              </p>
              <div className="flex items-center gap-4">
                <img
                  src={t.avatar}
                  alt={t.name}
                  loading="lazy"
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <div className="text-sm text-white">{t.name}</div>
                  <div className="text-xs uppercase tracking-[0.2em] text-white/40">
                    {t.company}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
