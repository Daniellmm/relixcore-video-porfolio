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
    tags: ["Premiere Pro", "DaVinci Resolve", "CapCut"],
  },
  {
    num: "02",
    title: "Web Development",
    desc: "We craft stunning, lightning-fast websites that convert. From custom designs to seamless functionality, we build online experiences that leave a lasting impression.",
    tags: ["ReactJS", "Webflow", "NextJS", "Framer"],
  },
  {
    num: "03",
    title: "Graphic Design",
    desc: "Elevate your brand with stunning visuals. From captivating social media graphics to professional print designs, we bring your ideas to life with creativity and precision.",
    tags: ["Photoshop", "Canva", "Figma"],
  },
  {
    num: "04",
    title: "Photography",
    desc: "Freeze moments in time with stunning photography that tells a story. From portraits to product shots, we capture the essence of your subject with creativity and precision.",
    tags: ["Canon", "Nikon", "Sony"],
  },
  {
    num: "05",
    title: "Social Media Management",
    desc: "Grow your online presence with strategic social media management. We handle everything from content creation and scheduling to engagement and analytics, ensuring your brand stays connected with your audience and achieves measurable results.",
    tags: ["Content Creation", "Scheduling", "Engagement", "Analytics"],
  },
  {
    num: "06",
    title: "Training",
    desc: "Learn the art of visual storytelling with personalized video editing training. From beginner fundamentals to advanced cinematic techniques, we tailor sessions to your goals and pace.",
    tags: ["Video Editing", "Color Grading", "Motion Graphics"],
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
          End-to-end creative and digital solutions for brands, businesses, 
          and agencies that demand strategy, precision, and high-quality execution.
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
