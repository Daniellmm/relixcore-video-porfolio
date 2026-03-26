"use client";

import { useRef, useState } from "react";
import Link from "next/link";

export default function ProjectDetailContent({ project }) {
  const [sliderPos, setSliderPos] = useState(50);
  const sliderRef = useRef(null);
  const isDragging = useRef(false);

  const handleMove = (e) => {
    if (!isDragging.current || !sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    setSliderPos((x / rect.width) * 100);
  };

  const handleTouchMove = (e) => {
    if (!isDragging.current || !sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.touches[0].clientX - rect.left, rect.width));
    setSliderPos((x / rect.width) * 100);
  };

  const accent = project.accent || "#ff0000";

  return (
    <div style={{ background: "#080808", minHeight: "100vh", color: "#e8e8e8" }}>

      {/* ── Back nav ── */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "108px 40px 0" }}>
        <Link
          href="/portfolio"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            color: "#666",
            fontSize: "12px",
            fontWeight: 600,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            textDecoration: "none",
            transition: "color 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#e8e8e8")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#666")}
        >
          ← Back to Portfolio
        </Link>
      </div>

      {/* ── Hero header ── */}
      <header style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 40px 0" }}>
        {/* Category pill */}
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "20px" }}>
          <span style={{
            display: "inline-block",
            padding: "5px 14px",
            borderRadius: "100px",
            border: `1px solid ${accent}44`,
            fontSize: "10px",
            fontWeight: 700,
            letterSpacing: "0.16em",
            textTransform: "uppercase",
            color: accent,
          }}>
            {project.category}
          </span>
        </div>

        {/* Title + meta row */}
        <div className="pdc-hero-row" style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: "24px" }}>
          <h1 style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(56px, 8vw, 110px)",
            letterSpacing: "0.04em",
            lineHeight: 0.92,
            color: "#f0f0f0",
            margin: 0,
          }}>
            {project.title}
          </h1>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "4px", paddingBottom: "8px" }}>
            <p style={{ margin: 0, fontSize: "11px", fontWeight: 600, letterSpacing: "0.14em", textTransform: "uppercase", color: "#444" }}>Client</p>
            <p style={{ margin: 0, fontSize: "18px", fontWeight: 500, color: "#c0c0c0" }}>{project.client}</p>
          </div>
        </div>

        {/* Divider */}
        <div style={{ width: "100%", height: "1px", background: "rgba(255,255,255,0.07)", margin: "32px 0 0" }} />
      </header>

      {/* ── Video Player ── */}
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "40px 40px 0" }}>
        <div style={{
          position: "relative",
          width: "100%",
          paddingTop: "56.25%", /* 16:9 */
          borderRadius: "16px",
          overflow: "hidden",
          background: "#0e0e0e",
          border: "1px solid rgba(255,255,255,0.06)",
        }}>
          <iframe
            src={`${project.fullVideoUrl}?autoplay=0&rel=0&modestbranding=1`}
            title={project.title}
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
            }}
          />
        </div>
      </div>

      {/* ── Description + meta ── */}
      <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "72px 40px" }}>
        <div className="pdc-overview" style={{ display: "grid", gridTemplateColumns: "1fr 320px", gap: "80px", alignItems: "start" }}>

          {/* Left: description */}
          <div>
            <p style={{
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              color: accent,
              marginBottom: "20px",
            }}>
              About this project
            </p>
            <p style={{
              fontSize: "18px",
              lineHeight: 1.75,
              color: "#888",
              fontWeight: 300,
              margin: 0,
            }}>
              {project.description}
            </p>
          </div>

          {/* Right: meta card */}
          <div style={{
            background: "#0e0e0e",
            border: "1px solid rgba(255,255,255,0.06)",
            borderRadius: "16px",
            padding: "32px",
            display: "flex",
            flexDirection: "column",
            gap: "28px",
          }}>
            <MetaItem label="Client" value={project.client} />
            <MetaItem label="Category" value={project.category} />
            <div style={{ width: "100%", height: "1px", background: "rgba(255,255,255,0.06)" }} />
            <a
              href={project.fullVideoUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                padding: "12px 24px",
                borderRadius: "100px",
                background: accent,
                color: "#fff",
                fontSize: "12px",
                fontWeight: 700,
                letterSpacing: "0.1em",
                textTransform: "uppercase",
                textDecoration: "none",
                transition: "opacity 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.opacity = "0.82")}
              onMouseLeave={(e) => (e.currentTarget.style.opacity = "1")}
            >
              Watch Full Video →
            </a>
          </div>
        </div>
      </section>

      {/* ── Process / Approach ── */}
      <section style={{ background: "#0a0a0a", borderTop: "1px solid rgba(255,255,255,0.05)", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "80px 40px" }}>
          <p style={{
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: accent,
            marginBottom: "12px",
          }}>
            Process
          </p>
          <h2 style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(36px, 5vw, 60px)",
            letterSpacing: "0.06em",
            color: "#f0f0f0",
            margin: "0 0 56px",
          }}>
            The Approach
          </h2>

          <div className="pdc-process" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "32px" }}>
            {project.editingBreakdown.map((item, i) => (
              <div
                key={i}
                style={{
                  background: "#111",
                  border: "1px solid rgba(255,255,255,0.06)",
                  borderRadius: "16px",
                  padding: "32px",
                  position: "relative",
                  overflow: "hidden",
                }}
              >
                {/* Ghost number */}
                <span style={{
                  position: "absolute",
                  top: "-10px",
                  right: "20px",
                  fontFamily: "'Bebas Neue', sans-serif",
                  fontSize: "96px",
                  color: "rgba(255,255,255,0.03)",
                  lineHeight: 1,
                  userSelect: "none",
                }}>
                  0{i + 1}
                </span>

                {/* Step number badge */}
                <div style={{
                  display: "inline-flex",
                  alignItems: "center",
                  justifyContent: "center",
                  width: "36px",
                  height: "36px",
                  borderRadius: "50%",
                  border: `1px solid ${accent}55`,
                  color: accent,
                  fontSize: "12px",
                  fontWeight: 700,
                  marginBottom: "20px",
                }}>
                  {String(i + 1).padStart(2, "0")}
                </div>

                <h3 style={{
                  fontSize: "16px",
                  fontWeight: 600,
                  letterSpacing: "0.04em",
                  color: "#e8e8e8",
                  marginBottom: "12px",
                }}>
                  {item.step}
                </h3>
                <p style={{
                  fontSize: "14px",
                  lineHeight: 1.7,
                  color: "#666",
                  margin: 0,
                }}>
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Before / After ── */}
      <section style={{ maxWidth: "1200px", margin: "0 auto", padding: "80px 40px" }}>
        <p style={{
          fontSize: "11px",
          fontWeight: 700,
          letterSpacing: "0.18em",
          textTransform: "uppercase",
          color: accent,
          marginBottom: "12px",
        }}>
          Color & Compositing
        </p>
        <h2 style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: "clamp(36px, 5vw, 60px)",
          letterSpacing: "0.06em",
          color: "#f0f0f0",
          margin: "0 0 16px",
        }}>
          Before vs After
        </h2>
        <p style={{ fontSize: "15px", color: "#666", margin: "0 0 40px" }}>
          Drag the handle to compare the raw log footage with the final graded deliverable.
        </p>

        <div
          ref={sliderRef}
          onMouseMove={handleMove}
          onTouchMove={handleTouchMove}
          onMouseDown={() => { isDragging.current = true; }}
          onMouseUp={() => { isDragging.current = false; }}
          onMouseLeave={() => { isDragging.current = false; }}
          onTouchStart={() => { isDragging.current = true; }}
          onTouchEnd={() => { isDragging.current = false; }}
          style={{
            position: "relative",
            width: "100%",
            paddingTop: "56.25%",
            borderRadius: "16px",
            overflow: "hidden",
            background: "#111",
            border: "1px solid rgba(255,255,255,0.08)",
            cursor: "ew-resize",
            touchAction: "none",
            userSelect: "none",
          }}
        >
          {/* After image (base layer) */}
          <div style={{
            position: "absolute",
            inset: 0,
            backgroundImage: `url(${project.beforeVsAfter.after})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }} />
          <span style={{
            position: "absolute",
            top: "16px",
            right: "16px",
            padding: "5px 12px",
            borderRadius: "6px",
            background: "rgba(0,0,0,0.55)",
            backdropFilter: "blur(8px)",
            fontSize: "10px",
            fontWeight: 700,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: "#fff",
          }}>
            Final
          </span>

          {/* Before image (clipped) */}
          <div style={{
            position: "absolute",
            inset: 0,
            width: `${sliderPos}%`,
            backgroundImage: `url(${project.beforeVsAfter.before})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            borderRight: `2px solid ${accent}`,
          }}>
            <span style={{
              position: "absolute",
              top: "16px",
              left: "16px",
              padding: "5px 12px",
              borderRadius: "6px",
              background: "rgba(0,0,0,0.55)",
              backdropFilter: "blur(8px)",
              fontSize: "10px",
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#fff",
            }}>
              Raw / Log
            </span>
          </div>

          {/* Drag handle */}
          <div style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `calc(${sliderPos}% - 20px)`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            pointerEvents: "none",
          }}>
            <div style={{
              width: "40px",
              height: "40px",
              borderRadius: "50%",
              background: "#fff",
              border: `2px solid ${accent}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "3px",
              boxShadow: "0 2px 16px rgba(0,0,0,0.5)",
            }}>
              <div style={{ width: "2px", height: "14px", background: "#333", borderRadius: "2px" }} />
              <div style={{ width: "2px", height: "14px", background: "#333", borderRadius: "2px" }} />
            </div>
          </div>
        </div>
      </section>

      {/* ── Responsive overrides ── */}
      <style>{`
        @media (max-width: 900px) {
          .pdc-overview { grid-template-columns: 1fr !important; gap: 40px !important; }
          .pdc-process { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 600px) {
          .pdc-process { grid-template-columns: 1fr !important; }
          .pdc-hero-row { flex-direction: column !important; align-items: flex-start !important; }
        }
      `}</style>

      {/* ── Back to portfolio CTA ── */}
      <section style={{
        borderTop: "1px solid rgba(255,255,255,0.05)",
        padding: "80px 40px",
        textAlign: "center",
      }}>
        <p style={{
          fontSize: "11px",
          fontWeight: 700,
          letterSpacing: "0.2em",
          textTransform: "uppercase",
          color: "#444",
          marginBottom: "20px",
        }}>
          Continue Exploring
        </p>
        <Link
          href="/portfolio"
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(48px, 7vw, 88px)",
            letterSpacing: "0.06em",
            color: "#f0f0f0",
            textDecoration: "none",
            transition: "color 0.25s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = accent)}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#f0f0f0")}
        >
          Back to Portfolio
        </Link>
      </section>

    </div>
  );
}

function MetaItem({ label, value }) {
  return (
    <div>
      <p style={{
        margin: "0 0 4px",
        fontSize: "10px",
        fontWeight: 700,
        letterSpacing: "0.16em",
        textTransform: "uppercase",
        color: "#444",
      }}>
        {label}
      </p>
      <p style={{
        margin: 0,
        fontSize: "16px",
        fontWeight: 500,
        color: "#c0c0c0",
      }}>
        {value}
      </p>
    </div>
  );
}
