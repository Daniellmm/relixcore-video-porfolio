"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const services = [
  {
    num: "01",
    title: "Video Editing",
    desc: "Story-driven cuts that hold attention from first frame to last. We shape your raw clips into compelling narratives your audience can't look away from.",
    tags: ["Premiere Pro", "DaVinci Resolve"],
  },
  {
    num: "02",
    title: "Color Grading",
    desc: "Cinema-quality color science. We sculpt mood, atmosphere, and identity through precise color work that makes your footage feel intentional and premium.",
    tags: ["DaVinci Resolve", "Lumetri"],
  },
  {
    num: "03",
    title: "Motion Graphics",
    desc: "Dynamic titles, animated logos, lower thirds, and visual effects that elevate your content from amateur to broadcast-grade production.",
    tags: ["After Effects", "Cinema 4D"],
  },
  {
    num: "04",
    title: "Sound Design",
    desc: "Immersive audio mixing, SFX layering, and music licensing that completes the cinematic experience. What you hear is as important as what you see.",
    tags: ["Audition", "Resolve Fairlight"],
  },
  {
    num: "05",
    title: "Social Cuts",
    desc: "Platform-optimized short-form content from your long-form footage. Reels, TikToks, YouTube Shorts — cut for maximum retention and virality.",
    tags: ["Reels", "Shorts", "TikTok"],
  },
  {
    num: "06",
    title: "VFX & Compositing",
    desc: "Sky replacements, object removal, 3D integration, and cinematic compositing. Push your footage beyond what the camera captured.",
    tags: ["After Effects", "Nuke"],
  },
];

export default function Services() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const cards = cardsRef.current;
    const ctx = gsap.context(() => {
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
            },
            delay: (i % 3) * 0.1,
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      style={{ background: "#080808", padding: "120px 40px" }}
    >
      {/* Header */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
        <div style={{ width: "40px", height: "1px", background: "#ff0000" }} />
        <span style={{ color: "#ff0000", fontSize: "11px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase" }}>
          What We Do
        </span>
      </div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          marginBottom: "72px",
          flexWrap: "wrap",
          gap: "24px",
        }}
      >
        <h2
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(48px, 8vw, 100px)",
            color: "#f0f0f0",
            lineHeight: 0.95,
          }}
        >
          SERVICES
          <br />
          <span style={{ color: "#222" }}>WE OFFER</span>
        </h2>
        <p style={{ color: "#555", fontSize: "14px", maxWidth: "320px", lineHeight: 1.7 }}>
          End-to-end post-production for cinematographers, brands, and agencies
          who demand precision and cinematic quality.
        </p>
      </div>

      {/* Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
          gap: "1px",
          background: "rgba(255,255,255,0.06)",
          border: "1px solid rgba(255,255,255,0.06)",
          borderRadius: "16px",
          overflow: "hidden",
        }}
      >
        {services.map((s, i) => (
          <div
            key={s.num}
            ref={(el) => (cardsRef.current[i] = el)}
            style={{
              background: "#080808",
              padding: "40px 36px",
              display: "flex",
              flexDirection: "column",
              gap: "16px",
              transition: "background 0.3s ease",
              cursor: "default",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.background = "#0f0f0f")}
            onMouseLeave={(e) => (e.currentTarget.style.background = "#080808")}
          >
            <span
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "48px",
                color: "#1a1a1a",
                lineHeight: 1,
              }}
            >
              {s.num}
            </span>
            <h3
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "28px",
                color: "#f0f0f0",
                letterSpacing: "0.02em",
              }}
            >
              {s.title}
            </h3>
            <p style={{ color: "#666", fontSize: "14px", lineHeight: 1.7 }}>{s.desc}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", marginTop: "auto", paddingTop: "8px" }}>
              {s.tags.map((tag) => (
                <span
                  key={tag}
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    color: "#555",
                    fontSize: "11px",
                    padding: "4px 10px",
                    borderRadius: "100px",
                    letterSpacing: "0.05em",
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
