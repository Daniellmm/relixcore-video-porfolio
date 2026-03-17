"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const projects = [
  {
    id: 1,
    title: "Alpine Drift",
    category: "Automotive",
    client: "DriveFilms",
    color: "#1a0a00",
    accent: "#ff0000",
    span: "tall",
  },
  {
    id: 2,
    title: "Neon Pulse",
    category: "Music Video",
    client: "Orbit Records",
    color: "#000a1a",
    accent: "#4d79ff",
    span: "normal",
  },
  {
    id: 3,
    title: "Savannah Gold",
    category: "Documentary",
    client: "WildLens Co.",
    color: "#0a0a00",
    accent: "#c9a84c",
    span: "normal",
  },
  {
    id: 4,
    title: "Concrete Dreams",
    category: "Brand Film",
    client: "Urban Collective",
    color: "#0a000a",
    accent: "#cc44ff",
    span: "wide",
  },
  {
    id: 5,
    title: "Pacific Blue",
    category: "Travel",
    client: "Horizon Media",
    color: "#000a0a",
    accent: "#33ccff",
    span: "normal",
  },
  {
    id: 6,
    title: "Ember & Ash",
    category: "Short Film",
    client: "Cinect Studio",
    color: "#0f0500",
    accent: "#ff8833",
    span: "normal",
  },
];

function WorkCard({ project, index, refCallback }) {
  const isTall = project.span === "tall";
  const isWide = project.span === "wide";

  return (
    <div
      ref={refCallback}
      style={{
        gridColumn: isWide ? "span 2" : "span 1",
        gridRow: isTall ? "span 2" : "span 1",
        background: project.color,
        borderRadius: "12px",
        overflow: "hidden",
        position: "relative",
        minHeight: isTall ? "480px" : "220px",
        border: "1px solid rgba(255,255,255,0.04)",
        cursor: "pointer",
        transition: "transform 0.35s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "scale(0.985)";
        e.currentTarget.querySelector(".overlay").style.opacity = "1";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "scale(1)";
        e.currentTarget.querySelector(".overlay").style.opacity = "0";
      }}
    >
      {/* Gradient visual */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse at 30% 60%, ${project.accent}22 0%, transparent 65%)`,
        }}
      />
      {/* Film-grain texture */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.06'/%3E%3C/svg%3E")`,
          opacity: 0.5,
        }}
      />
      {/* Category tag */}
      <div
        style={{
          position: "absolute",
          top: "20px",
          left: "20px",
          background: "rgba(0,0,0,0.6)",
          backdropFilter: "blur(8px)",
          border: `1px solid ${project.accent}44`,
          color: project.accent,
          fontSize: "10px",
          fontWeight: 700,
          letterSpacing: "0.15em",
          padding: "5px 12px",
          borderRadius: "100px",
          textTransform: "uppercase",
        }}
      >
        {project.category}
      </div>

      {/* Bottom info */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          padding: "20px 24px",
          background: "linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 100%)",
        }}
      >
        <h3
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "28px",
            color: "#f0f0f0",
            letterSpacing: "0.02em",
          }}
        >
          {project.title}
        </h3>
        <p style={{ color: "#555", fontSize: "12px" }}>{project.client}</p>
      </div>

      {/* Hover overlay */}
      <div
        className="overlay"
        style={{
          position: "absolute",
          inset: 0,
          background: `${project.accent}15`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: 0,
          transition: "opacity 0.35s ease",
        }}
      >
        <div
          style={{
            background: "#f0f0f0",
            color: "#080808",
            padding: "10px 22px",
            borderRadius: "100px",
            fontSize: "12px",
            fontWeight: 700,
            letterSpacing: "0.08em",
          }}
        >
          VIEW PROJECT →
        </div>
      </div>
    </div>
  );
}

export default function Work() {
  const sectionRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.9,
            ease: "power3.out",
            scrollTrigger: { trigger: card, start: "top 90%" },
            delay: (i % 3) * 0.12,
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="work"
      style={{ background: "#060606", padding: "120px 40px" }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
        <div style={{ width: "40px", height: "1px", background: "#ff0000" }} />
        <span style={{ color: "#ff0000", fontSize: "11px", fontWeight: 700, letterSpacing: "0.2em", textTransform: "uppercase" }}>
          Selected Work
        </span>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: "56px", flexWrap: "wrap", gap: "24px" }}>
        <h2
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(48px, 8vw, 100px)",
            color: "#f0f0f0",
            lineHeight: 0.95,
          }}
        >
          FEATURED
          <br />
          <span style={{ color: "#222" }}>PROJECTS</span>
        </h2>
        <a
          href="#contact"
          style={{
            color: "#888",
            fontSize: "13px",
            fontWeight: 500,
            textDecoration: "none",
            display: "flex",
            alignItems: "center",
            gap: "8px",
            transition: "color 0.2s ease",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#f0f0f0")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#888")}
        >
          View All Work <span>→</span>
        </a>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "12px",
          gridAutoRows: "220px",
        }}
      >
        {projects.map((p, i) => (
          <WorkCard
            key={p.id}
            project={p}
            index={i}
            refCallback={(el) => (cardsRef.current[i] = el)}
          />
        ))}
      </div>

      <style>{`
        @media (max-width: 900px) {
          #work .grid-container { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 600px) {
          #work .grid-container { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
