"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useRef, type ReactNode } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Entrance and scroll-reveal animation for the landing page. Content is fully visible without JS or with reduced motion. */
export function HomeMotion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({ defaults: { ease: "power3.out" } })
          .from("[data-hero]", { opacity: 0, y: 24, duration: 0.7, stagger: 0.1 })
          .from("[data-card]", { opacity: 0, y: 40, duration: 0.7, stagger: 0.12 }, "-=0.3")
          .addLabel("thumbs", "-=0.2")
          .from("[data-row]", { opacity: 0, x: -16, duration: 0.45, stagger: 0.07 }, "thumbs")
          .from("[data-tile]", { scale: 0, opacity: 0, duration: 0.5, stagger: { each: 0.03, from: "random" } }, "thumbs")
          .from("[data-bar]", { scaleY: 0, duration: 0.6, stagger: 0.07, ease: "back.out(1.4)" }, "thumbs+=0.1")
          .from("[data-line]", { strokeDashoffset: 1, duration: 1.1, stagger: 0.2, ease: "power2.inOut" }, "thumbs+=0.2")
          .from("[data-pin]", { y: -30, opacity: 0, duration: 0.7, ease: "bounce.out" }, "thumbs+=0.5");

        // Idle motion once the entrance has settled.
        gsap.to("[data-pulse]", { opacity: 0.6, duration: 1.4, ease: "sine.inOut", yoyo: true, repeat: -1, stagger: 0.25, delay: 2.5 });
        gsap.to("[data-bob]", { y: -4, duration: 1.1, ease: "sine.inOut", yoyo: true, repeat: -1, delay: 2 });

        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) =>
          gsap.from(el, {
            opacity: 0,
            y: 28,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%", once: true },
          }),
        );
      });
    },
    { scope: root },
  );

  return <div ref={root}>{children}</div>;
}
