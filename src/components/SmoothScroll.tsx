"use client";

import Lenis from "lenis";
import { useEffect } from "react";

export function SmoothScroll() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let scroll: Lenis | undefined;

    function configure() {
      scroll?.destroy();
      scroll = undefined;
      if (reduced.matches) return;

      scroll = new Lenis({
        autoRaf: true,
        smoothWheel: true,
        syncTouch: false,
        lerp: 0.14,
        anchors: true,
        allowNestedScroll: true,
        stopInertiaOnNavigate: true,
      });
    }

    configure();
    reduced.addEventListener("change", configure);
    return () => {
      reduced.removeEventListener("change", configure);
      scroll?.destroy();
    };
  }, []);

  return null;
}
