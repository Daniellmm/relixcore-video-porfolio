"use client";

import { useEffect, useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import styles from "./Showreel.module.css";
import { GALLERY_MEDIA } from "../projects";

gsap.registerPlugin(ScrollTrigger, Flip);

export default function Showreel() {
  const wrapRef = useRef(null);
  const galleryRef = useRef(null);
  const flipCtxRef = useRef(null);

  const createTween = () => {
    const galleryElement = galleryRef.current;
    if (!galleryElement) return;

    const galleryItems = galleryElement.querySelectorAll(`.${styles.bentoItem}`);

    // Clean up any existing context
    if (flipCtxRef.current) {
      flipCtxRef.current.revert();
    }
    galleryElement.classList.remove("bento--final");

    flipCtxRef.current = gsap.context(() => {
      galleryElement.classList.add("bento--final");
      const flipState = Flip.getState(galleryItems);
      galleryElement.classList.remove("bento--final");

      const flip = Flip.to(flipState, {
        simple: true,
        ease: "expoScale(1, 5)",
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: galleryElement,
          start: "center center",
          end: "+=100%",
          scrub: true,
          pin: galleryElement.parentNode,
          anticipatePin: 1,   // smoother pinning
          invalidateOnRefresh: true,
        },
      });

      tl.add(flip);

      return () => gsap.set(galleryItems, { clearProps: "all" });
    });
  };

  useLayoutEffect(() => {
    const timer = setTimeout(createTween, 100);
    return () => {
      clearTimeout(timer);
      if (flipCtxRef.current) {
        flipCtxRef.current.revert();
      }
    };
  }, []);

  useEffect(() => {
    // Only rebuild on real width changes; mobile address bars fire height-only resizes while scrolling
    let lastWidth = window.innerWidth;
    let timer;
    const handleResize = () => {
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      clearTimeout(timer);
      timer = setTimeout(createTween, 200);
    };
    window.addEventListener("resize", handleResize);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <section id="showreel" className={styles.showreelSection}>
      {/* Label + heading */}
      <div className={styles.showreelHeader}>
        <div className={styles.showreelLabel}>
          <div className={styles.showreelLine} />
          <span className={styles.showreelLabelText}>Our Work</span>
          <div className={styles.showreelLine} />
        </div>
        <h2 className={styles.showreelTitle}>
          SEE THE CRAFT
          <br />
          <span className={styles.showreelTitleMuted}>IN MOTION</span>
        </h2>
      </div>

      {/* Pinned bento wrapper */}
      <div className={styles.bentoWrap} ref={wrapRef}>
        <div
          className={styles.bentoGallery}
          id="bento-gallery-main"
          ref={galleryRef}
        >
          {GALLERY_MEDIA.map((item, i) => {
            const isVimeo = item.src.includes("vimeo.com");
            let iframeSrc = "";

            if (isVimeo) {
              if (isVimeo) {
                const videoIdMatch = item.src.match(/(?:vimeo\.com\/|player\.vimeo\.com\/video\/)(\d+)/);
                const videoId = videoIdMatch ? videoIdMatch[1] : "";
                const hashMatch = item.src.match(/[?&]h=([^&]+)/);
                const hashParam = hashMatch ? `&h=${hashMatch[1]}` : "";
                iframeSrc = `https://player.vimeo.com/video/${videoId}?background=1&autoplay=1&loop=1&byline=0&title=0${hashParam}`;
              }
            }

            return (
              <div className={styles.bentoItem} key={i}>
                {isVimeo ? (
                  <iframe
                    src={iframeSrc}
                    style={{ width: "100%", height: "100%", border: "none", pointerEvents: "none" }}
                    allow="autoplay; fullscreen; picture-in-picture"
                    title={item.label}
                  />
                ) : item.type === "image" ? (
                  <img
                    src={item.src}
                    alt={item.label}
                    style={{ width: "100%", height: "100%", objectFit: "cover" }}
                  />
                ) : (
                  <video
                    src={item.src}
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="auto"
                    aria-label={item.label}
                  />
                )}
              </div>
            );
          })}

        </div>
      </div>
    </section>
  );
}
