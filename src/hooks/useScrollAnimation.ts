import { useEffect, type RefObject } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type Options = {
  /** GSAP "from" vars (initial state) */
  from?: gsap.TweenVars;
  /** GSAP "to" vars (animated state) */
  to?: gsap.TweenVars;
  /** ScrollTrigger config overrides */
  scrollTrigger?: ScrollTrigger.Vars;
  /** Stagger children selector */
  stagger?: { selector: string; amount?: number };
};

/**
 * Reusable scroll-triggered animation hook wrapping GSAP ScrollTrigger.
 * Returns nothing — attach the passed ref to the section element.
 */
export function useScrollAnimation<T extends HTMLElement>(
  ref: RefObject<T | null>,
  options: Options = {},
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const target = options.stagger
        ? el.querySelectorAll(options.stagger.selector)
        : el;

      gsap.fromTo(
        target,
        options.from ?? { y: 60, opacity: 0 },
        {
          ...(options.to ?? { y: 0, opacity: 1, duration: 1.1, ease: "expo.out" }),
          stagger: options.stagger?.amount ?? 0,
          scrollTrigger: {
            trigger: el,
            start: "top 80%",
            toggleActions: "play none none reverse",
            ...options.scrollTrigger,
          },
        },
      );
    }, el);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

}
