"use client";

import { useEffect, useRef, useState } from "react";

const testimonials = [
  {
    quote:
      "RelixCore transformed our documentary footage into something we're genuinely proud of. The color grade alone made it feel like a completely different film. Couldn't recommend more.",
    name: "James Okafor",
    role: "Independent Filmmaker",
    company: "WildLens Co.",
    initials: "JO",
    accent: "#c9a84c",
  },
  {
    quote:
      "Working with RelixCore is like having an in-house post team. Turnaround is insane, communication is excellent, and the quality keeps getting better with every project.",
    name: "Sara Chen",
    role: "Creative Director",
    company: "Orbit Records",
    initials: "SC",
    accent: "#4d79ff",
  },
  {
    quote:
      "We outsource all our client video projects to RelixCore. As an agency, reliability is everything — they've never missed a deadline in 18 months.",
    name: "Marcus Vella",
    role: "Head of Production",
    company: "Urban Collective",
    initials: "MV",
    accent: "#cc44ff",
  },
  {
    quote:
      "The motion graphics they added to my travel content elevated everything. My engagement doubled after the first video they edited for me. Worth every penny.",
    name: "Aisha Morales",
    role: "Content Creator",
    company: "Horizon Media",
    initials: "AM",
    accent: "#33ccff",
  },
];

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(intervalRef.current);
  }, []);

  const t = testimonials[active];

  return (
    <section
      id="about"
      style={{
        background: "#050505",
        padding: "120px 40px",
        overflow: "hidden",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
        <div style={{ width: "40px", height: "1px", background: "#ff0000" }} />
        <span style={{ color: "#ff0000", fontSize: "11px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase" }}>
          Testimonials
        </span>
      </div>
      <h2
        style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: "clamp(48px, 7vw, 90px)",
          color: "#f0f0f0",
          lineHeight: 0.95,
          marginBottom: "72px",
        }}
      >
        WHAT CLIENTS
        <br />
        <span style={{ color: "#222" }}>SAY ABOUT US</span>
      </h2>

      <div style={{ maxWidth: "900px" }}>
        {/* Active testimonial */}
        <div
          key={active}
          style={{
            animation: "fadeSlide 0.5s ease forwards",
          }}
        >
          <p
            style={{
              fontSize: "clamp(18px, 2.5vw, 26px)",
              color: "#c0c0c0",
              lineHeight: 1.6,
              fontWeight: 300,
              fontStyle: "italic",
              marginBottom: "40px",
              borderLeft: `3px solid ${t.accent}`,
              paddingLeft: "28px",
            }}
          >
            &ldquo;{t.quote}&rdquo;
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: "16px", paddingLeft: "28px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "50%",
                background: `${t.accent}22`,
                border: `2px solid ${t.accent}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "16px",
                color: t.accent,
                flexShrink: 0,
              }}
            >
              {t.initials}
            </div>
            <div>
              <p style={{ color: "#f0f0f0", fontWeight: 600, fontSize: "15px" }}>{t.name}</p>
              <p style={{ color: "#555", fontSize: "12px" }}>
                {t.role} — {t.company}
              </p>
            </div>
          </div>
        </div>

        {/* Dots */}
        <div style={{ display: "flex", gap: "8px", marginTop: "48px", paddingLeft: "28px" }}>
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => {
                setActive(i);
                clearInterval(intervalRef.current);
              }}
              style={{
                width: i === active ? "32px" : "8px",
                height: "8px",
                borderRadius: "100px",
                background: i === active ? "#ff0000" : "rgba(255,255,255,0.15)",
                border: "none",
                cursor: "pointer",
                transition: "all 0.3s ease",
                padding: 0,
              }}
            />
          ))}
        </div>
      </div>

      <style>{`
        @keyframes fadeSlide {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
