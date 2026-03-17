"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const steps = [
  {
    num: "01",
    title: "Share Your Footage",
    desc: "Upload your raw files via our secure transfer portal. Any format, any camera, any codec — we handle everything from LOG footage to ProRes RAW.",
    icon: "📁",
  },
  {
    num: "02",
    title: "Creative Brief",
    desc: "We hop on a 30-minute call or you fill out our brief. Tone, references, pacing, grade style — we align on vision before touching a single clip.",
    icon: "🎬",
  },
  {
    num: "03",
    title: "Edit & Grade",
    desc: "Our team builds your cut and develops a custom color grade in DaVinci Resolve. You get a private review link within the agreed turnaround time.",
    icon: "✨",
  },
  {
    num: "04",
    title: "Review & Revise",
    desc: "Up to 3 rounds of revisions included. Leave timestamped feedback directly on the video using our review platform — no endless email chains.",
    icon: "🔄",
  },
  {
    num: "05",
    title: "Final Delivery",
    desc: "Approved? We export in every format you need — H.264, ProRes, DNxHD, platform-specific exports. Delivered to your Dropbox or Frame.io.",
    icon: "🚀",
  },
];

export default function Process() {
  const sectionRef = useRef(null);
  const stepsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      stepsRef.current.forEach((step, i) => {
        gsap.fromTo(
          step,
          { opacity: 0, x: i % 2 === 0 ? -40 : 40 },
          {
            opacity: 1,
            x: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: step, start: "top 88%" },
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      style={{ background: "#080808", padding: "120px 40px" }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
        <div style={{ width: "40px", height: "1px", background: "#ff0000" }} />
        <span style={{ color: "#ff0000", fontSize: "11px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase" }}>
          How It Works
        </span>
      </div>
      <h2
        style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: "clamp(48px, 7vw, 90px)",
          color: "#f0f0f0",
          lineHeight: 0.95,
          marginBottom: "80px",
        }}
      >
        OUR PROCESS
        <br />
        <span style={{ color: "#222" }}>SIMPLE &amp; FAST</span>
      </h2>

      <div style={{ maxWidth: "900px", margin: "0 auto" }}>
        {steps.map((step, i) => (
          <div
            key={step.num}
            ref={(el) => (stepsRef.current[i] = el)}
            style={{
              display: "flex",
              gap: "32px",
              alignItems: "flex-start",
              marginBottom: i < steps.length - 1 ? "0" : "0",
              position: "relative",
            }}
          >
            {/* Left: number + connector line */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", flexShrink: 0 }}>
              <div
                style={{
                  width: "56px",
                  height: "56px",
                  borderRadius: "50%",
                  background: "rgba(255,77,0,0.08)",
                  border: "1px solid rgba(255,77,0,0.25)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "20px",
                  color: "#ff0000",
                  flexShrink: 0,
                }}
              >
                {step.num}
              </div>
              {i < steps.length - 1 && (
                <div
                  style={{
                    width: "1px",
                    height: "64px",
                    background: "linear-gradient(to bottom, rgba(255,77,0,0.25), rgba(255,77,0,0.05))",
                    margin: "8px 0",
                  }}
                />
              )}
            </div>

            {/* Right: content */}
            <div style={{ paddingBottom: i < steps.length - 1 ? "48px" : "0", paddingTop: "10px" }}>
              <h3
                style={{
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "26px",
                  color: "#f0f0f0",
                  letterSpacing: "0.04em",
                  marginBottom: "10px",
                }}
              >
                {step.title}
              </h3>
              <p style={{ color: "#666", fontSize: "14px", lineHeight: 1.8, maxWidth: "600px" }}>
                {step.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
