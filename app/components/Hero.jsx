"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";

const stats = [
  { value: "200+", label: "Projects Delivered" },
  { value: "50+", label: "Brands Served" },
  { value: "8", label: "Years Experience" },
];

export default function Hero() {
  const containerRef = useRef(null);
  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const line3Ref = useRef(null);
  const badgeRef = useRef(null);
  const bottomRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power4.out" } });

      // Animate headline lines
      tl.fromTo(
        [line1Ref.current, line2Ref.current, line3Ref.current],
        { yPercent: 105, opacity: 0 },
        { yPercent: 0, opacity: 1, duration: 1.1, stagger: 0.13 }
      )
        .fromTo(
          badgeRef.current,
          { opacity: 0, y: -20, scale: 0.92 },
          { opacity: 1, y: 0, scale: 1, duration: 0.8 },
          "-=0.6"
        )
        .fromTo(
          bottomRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 0.9 },
          "-=0.5"
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      id="hero"
      style={{
        minHeight: "100vh",
        background: "#080808",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        paddingBottom: "60px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle noise grain overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E")`,
          opacity: 0.4,
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      {/* Floating preview badge — top right */}
      <div
        ref={badgeRef}
        style={{
          position: "absolute",
          top: "100px",
          right: "40px",
          width: "220px",
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: "12px",
          overflow: "hidden",
          backdropFilter: "blur(10px)",
          zIndex: 2,
        }}
      >
        <div
          style={{
            background: "linear-gradient(135deg, #1a1a1a 0%, #111 100%)",
            height: "120px",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
          }}
        >
          {/* Fake film-frame mockup */}
          <div style={{ display: "flex", gap: "3px" }}>
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                style={{
                  width: "28px",
                  height: "70px",
                  background: i === 2 ? "rgba(255,77,0,0.5)" : "rgba(255,255,255,0.06)",
                  borderRadius: "3px",
                  border: "1px solid rgba(255,255,255,0.06)",
                }}
              />
            ))}
          </div>
          <div
            style={{
              position: "absolute",
              top: "8px",
              left: "10px",
              background: "#ff0000",
              color: "#fff",
              fontSize: "9px",
              fontWeight: 700,
              letterSpacing: "0.1em",
              padding: "2px 8px",
              borderRadius: "4px",
            }}
          >
            GRADING
          </div>
        </div>
        <div style={{ padding: "14px 16px" }}>
          <p style={{ color: "#f0f0f0", fontSize: "11px", fontWeight: 600, lineHeight: 1.5 }}>
            Cinema-grade color
            <br />
            Your raw → Our art
          </p>
          <p style={{ color: "#555", fontSize: "10px", marginTop: "4px" }}>
            relixcore.studio
          </p>
        </div>
      </div>

      {/* Main headline */}
      <div style={{ position: "relative", zIndex: 1, padding: "0 40px" }}>
        <div style={{ overflow: "hidden" }}>
          <h1
            ref={line1Ref}
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(80px, 14vw, 200px)",
              lineHeight: 0.9,
              color: "#f0f0f0",
              letterSpacing: "-0.01em",
              display: "block",
            }}
          >
            EDIT.
          </h1>
        </div>
        <div style={{ overflow: "hidden" }}>
          <h1
            ref={line2Ref}
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(80px, 14vw, 200px)",
              lineHeight: 0.9,
              color: "#f0f0f0",
              letterSpacing: "-0.01em",
              display: "block",
            }}
          >
            GRADE.
          </h1>
        </div>
        <div style={{ overflow: "hidden" }}>
          <h1
            ref={line3Ref}
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(80px, 14vw, 200px)",
              lineHeight: 0.9,
              letterSpacing: "-0.01em",
              display: "block",
              background: "linear-gradient(90deg, #f0f0f0 60%, #444 100%)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            DELIVER.
          </h1>
        </div>
      </div>

      {/* Bottom row */}
      <div
        ref={bottomRef}
        style={{
          position: "relative",
          zIndex: 1,
          padding: "48px 40px 0",
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "40px",
        }}
      >
        {/* Left: social proof */}
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          {/* Avatar stack */}
          <div style={{ display: "flex", alignItems: "center", gap: "0" }}>
            {["#ff0000", "#c9a84c", "#4d79ff", "#33cc88"].map((color, i) => (
              <div
                key={i}
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  background: `${color}33`,
                  border: `2px solid ${color}`,
                  marginLeft: i === 0 ? 0 : "-10px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "12px",
                  fontWeight: 700,
                  color: color,
                  zIndex: 4 - i,
                  position: "relative",
                }}
              >
                {["RC", "MG", "FX", "CG"][i]}
              </div>
            ))}
          </div>
          {/* Stars */}
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <div style={{ display: "flex", gap: "3px" }}>
              {[...Array(5)].map((_, i) => (
                <span key={i} style={{ color: "#ff0000", fontSize: "16px" }}>★</span>
              ))}
            </div>
            <p style={{ color: "#888", fontSize: "13px", fontWeight: 400 }}>
              Trusted by{" "}
              <span style={{ color: "#f0f0f0", fontWeight: 600 }}>50+ brands</span>{" "}
              &amp; creators
            </p>
          </div>
        </div>

        {/* Right: description + CTA */}
        <div style={{ maxWidth: "420px", display: "flex", flexDirection: "column", gap: "24px" }}>
          <p style={{ color: "#888", fontSize: "15px", lineHeight: 1.7 }}>
            We transform raw footage into cinematic stories — color grading, motion
            graphics, and professional post-production for creators &amp; agencies
            worldwide.
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <a
              href="#work"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "10px",
                background: "#f0f0f0",
                color: "#080808",
                padding: "14px 28px",
                borderRadius: "100px",
                fontSize: "13px",
                fontWeight: 700,
                letterSpacing: "0.06em",
                textDecoration: "none",
                transition: "all 0.25s ease",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#ff0000";
                e.currentTarget.style.color = "#fff";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#f0f0f0";
                e.currentTarget.style.color = "#080808";
              }}
            >
              VIEW WORK
              <span
                style={{
                  width: "28px",
                  height: "28px",
                  background: "#080808",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "14px",
                }}
              >
                →
              </span>
            </a>
            <a
              href="#showreel"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                color: "#888",
                fontSize: "13px",
                fontWeight: 500,
                textDecoration: "none",
                transition: "color 0.2s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#f0f0f0")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "#888")}
            >
              <span
                style={{
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  border: "1px solid rgba(255,255,255,0.15)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                ▶
              </span>
              Watch Reel
            </a>
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          margin: "60px 40px 0",
          padding: "24px 0 0",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          display: "flex",
          gap: "60px",
          flexWrap: "wrap",
        }}
      >
        {stats.map((s) => (
          <div key={s.label}>
            <p
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "42px",
                color: "#f0f0f0",
                lineHeight: 1,
              }}
            >
              {s.value}
            </p>
            <p style={{ color: "#555", fontSize: "12px", marginTop: "4px", letterSpacing: "0.05em" }}>
              {s.label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
