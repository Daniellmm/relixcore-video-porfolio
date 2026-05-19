"use client";

import React, { useEffect } from "react";
import Lenis from "@studio-freight/lenis";

export default function LenisProvider({ children }) {
  const lenisRef = React.useRef(null);

  useEffect(() => {
    const lenis = new Lenis({
      smooth: true,           
      duration: 1.5,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });
    lenisRef.current = lenis;

    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    // Helper to scroll to hash target using Lenis
    const scrollToHash = () => {
      const { hash } = window.location;
      if (hash) {
        const el = document.querySelector(hash);
        if (el) {
          // lenis.scrollTo accepts pixel value or element
          lenis.scrollTo(el, { offset: 0, immediate: false, duration: 0.6 });
        }
      }
    };

    // Initial load with hash (e.g., direct link to /#services)
    scrollToHash();

    // Listen for hash changes (e.g., clicking a hash link)
    window.addEventListener("hashchange", scrollToHash);

    // Clean‑up listeners on unmount
    return () => {
      window.removeEventListener("hashchange", scrollToHash);
      lenis.destroy();
    };
  }, []);
  return <>{children}</>;
}
