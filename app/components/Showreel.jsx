"use client";

import { useEffect, useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import styles from "./Showreel.module.css";

gsap.registerPlugin(ScrollTrigger, Flip);

// Replace these placeholder URLs with your own video files when ready
const GALLERY_MEDIA = [
  // Video entries

  {
    src: "/images/test.png",
    label: "On location shoot",
    type: "image",
  },
  {
    src: "https://images.unsplash.com/photo-1571171637578-41bc2dd41cd2?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHdlYiUyMGRldmVsb3BtZW50fGVufDB8fDB8fHww",
    label: "Cinematic drive",
    type: "image",
  },
  {
    src: "https://player.vimeo.com/video/1193529706?share=copy&fl=sv&fe=ci",
    label: "Dynamic visuals",
    type: "video",
  },
  {
    src: "https://images.unsplash.com/photo-1501780392773-287d506245a5?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8bW90aW9uJTIwZ3JhcGhpY3N8ZW58MHx8MHx8fDA%3D",
    label: "Cinematic drive",
    type: "image",
  },
  {
    src: "https://images.unsplash.com/photo-1683721003111-070bcc053d8b?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c29jaWFsJTIwbWVkaWElMjBtYW5hZ2VtZW50fGVufDB8fDB8fHww",
    label: "Epic moment",
    type: "image",
  },
  {
    src: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fHBob3RvZ3JhcGh5fGVufDB8fDB8fHww",
    label: "Cinematic drive",
    type: "image",
  },
  {
    src: "https://images.unsplash.com/photo-1609921212029-bb5a28e60960?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fGdyYXBoaWMlMjBkZXNpZ258ZW58MHx8MHx8fDA%3D",
    label: "Stunning still",
    type: "image",
  },
  {
    src: "https://images.unsplash.com/photo-1614963326505-843868e1d83a?w=900&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8dmlkZW8lMjBlZGl0aW5nfGVufDB8fDB8fHww",
    label: "Creative capture",
    type: "image",
  },
];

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
      // Temporarily add the final class to capture the final state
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
    const handleResize = () => createTween();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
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
