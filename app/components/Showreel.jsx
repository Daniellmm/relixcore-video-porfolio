"use client";

import { useEffect, useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import styles from "./Showreel.module.css";

gsap.registerPlugin(ScrollTrigger, Flip);

// Public domain sample videos from Google's open CDN
const GALLERY_VIDEOS = [
  {
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    label: "Cinematic fire",
  },
  {
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
    label: "Action sequence",
  },
  {
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
    label: "Dynamic visuals",
  },
  {
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
    label: "Cinematic drive",
  },
  {
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    label: "Epic moment",
  },
  {
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
    label: "On location shoot",
  },
  {
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
    label: "Sci-fi reel",
  },
  {
    src: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4",
    label: "Commercial production",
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
          {GALLERY_VIDEOS.map((vid, i) => (
            <div className={styles.bentoItem} key={i}>
              <video
                src={vid.src}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                aria-label={vid.label}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
