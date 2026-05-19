"use client";

import { useEffect } from "react";
import Lenis from "@studio-freight/lenis";

export default function LenisProvider({ children }) {
  useEffect(() => {
    const lenis = new Lenis({
      smooth: true,           // enable smooth scrolling
      // optional tweaks you can play with:
      // duration: 1.2,
      // easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    // Lenis needs to be ticked on every RAF
    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    // clean‑up when the component unmounts (e.g. navigation)
    return () => lenis.destroy();
  }, []);

  // just render the children – Lenis works behind the scenes
  return <>{children}</>;
}
