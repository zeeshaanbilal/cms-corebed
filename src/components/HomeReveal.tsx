"use client";
import { useEffect, useRef, type ReactNode } from "react";

export function HomeReveal({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const home = root.current;
    if (!home || !("IntersectionObserver" in window)) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches) return;

    const sections = home.querySelectorAll<HTMLElement>(
      "[data-reveal], .tiles > article",
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          observer.unobserve(entry.target);
          entry.target.classList.remove("awaiting");
        }
      },
      { rootMargin: "0px 0px -5% 0px" },
    );

    // Only hide content below the fold. Restored scroll positions and no-JS remain readable.
    for (const element of sections) {
      if (element.getBoundingClientRect().top < window.innerHeight) continue;
      element.classList.add("awaiting");
      observer.observe(element);
    }
    function finish() {
      observer.disconnect();
      sections.forEach((element) => element.classList.remove("awaiting"));
    }
    motion.addEventListener("change", finish);
    return () => {
      motion.removeEventListener("change", finish);
      finish();
    };
  }, []);
  return (
    <div ref={root} className="cb-home">
      {children}
    </div>
  );
}
