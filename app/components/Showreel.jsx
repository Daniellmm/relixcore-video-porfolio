"use client";

import { useEffect, useRef, useLayoutEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";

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

    const galleryItems = galleryElement.querySelectorAll(".bento__item");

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
    // Slight delay to let layout settle
    const timer = setTimeout(createTween, 100);
    return () => {
      clearTimeout(timer);
      if (flipCtxRef.current) {
        flipCtxRef.current.revert();
      }
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      createTween();
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <section id="showreel" className="showreel-section">
      {/* Label + heading above the pinned area */}
      <div className="showreel-header">
        <div className="showreel-label">
          <div className="showreel-line" />
          <span className="showreel-label-text">Our Work</span>
          <div className="showreel-line" />
        </div>
        <h2 className="showreel-title">
          SEE THE CRAFT
          <br />
          <span className="showreel-title-muted">IN MOTION</span>
        </h2>
      </div>

      {/* This is the pinned wrapper */}
      <div className="bento-wrap" ref={wrapRef}>
        <div className="bento-gallery" id="bento-gallery-main" ref={galleryRef}>
          {GALLERY_VIDEOS.map((vid, i) => (
            <div className="bento__item" key={i}>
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

      <style jsx>{`
        .showreel-section {
          background: #050505;
          padding-top: 100px;
        }

        .showreel-header {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 24px;
          padding: 0 40px 60px;
        }

        .showreel-label {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .showreel-line {
          width: 40px;
          height: 1px;
          background: #ff0000;
        }

        .showreel-label-text {
          color: #ff0000;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.2em;
          text-transform: uppercase;
        }

        .showreel-title {
          font-family: "Bebas Neue", sans-serif;
          font-size: clamp(40px, 7vw, 90px);
          color: #f0f0f0;
          text-align: center;
          line-height: 0.95;
          letter-spacing: -0.01em;
        }

        .showreel-title-muted {
          color: #333;
        }

        /* === Bento Gallery === */
        .bento-wrap {
          position: relative;
          width: 100%;
          height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }

        .bento-gallery {
          position: relative;
          width: 100%;
          height: 100%;
          display: grid;
          gap: 1vh;
          grid-template-columns: repeat(3, 32.5vw);
          grid-template-rows: repeat(4, 23vh);
          justify-content: center;
          align-content: center;
        }

        /* Final expanded state */
        .bento-gallery.bento--final {
          grid-template-columns: repeat(3, 100vw);
          grid-template-rows: repeat(4, 49.5vh);
          gap: 1vh;
        }

        .bento__item {
          background-position: 50% 50%;
          background-size: cover;
          flex: none;
          position: relative;
          overflow: hidden;
        }

        .bento__item video {
          object-fit: cover;
          width: 100%;
          height: 100%;
          display: block;
        }

        /* Grid area assignments */
        .bento__item:nth-child(1) {
          grid-area: 1 / 1 / 3 / 2;
        }
        .bento__item:nth-child(2) {
          grid-area: 1 / 2 / 2 / 3;
        }
        .bento__item:nth-child(3) {
          grid-area: 2 / 2 / 4 / 3;
        }
        .bento__item:nth-child(4) {
          grid-area: 1 / 3 / 3 / 3;
        }
        .bento__item:nth-child(5) {
          grid-area: 3 / 1 / 3 / 2;
        }
        .bento__item:nth-child(6) {
          grid-area: 3 / 3 / 5 / 4;
        }
        .bento__item:nth-child(7) {
          grid-area: 4 / 1 / 5 / 2;
        }
        .bento__item:nth-child(8) {
          grid-area: 4 / 2 / 5 / 3;
        }
      `}</style>
    </section>
  );
}
