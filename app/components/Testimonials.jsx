"use client";

import { useEffect, useRef, useState } from "react";
import { testimonials, videoTestimonials } from "../projects";

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    intervalRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(intervalRef.current);
  }, []);

  const [activeVideo, setActiveVideo] = useState(0);

  const t = testimonials[active];
  const v = videoTestimonials[activeVideo];
  const stepVideo = (dir) =>
    setActiveVideo((prev) => (prev + dir + videoTestimonials.length) % videoTestimonials.length);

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

      <div className="testimonials-grid">
      {/* Video testimonial (one at a time) */}
      <div style={{ width: "100%", maxWidth: "340px", justifySelf: "center" }}>
        <div
          key={v.vimeoId}
          style={{
            animation: "fadeSlide 0.5s ease forwards",
            position: "relative",
            aspectRatio: v.aspect,
            background: "#0d0d0d",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: "20px",
            overflow: "hidden",
            boxShadow: "0 30px 80px -20px rgba(255,0,0,0.25), 0 0 0 1px rgba(255,255,255,0.02)",
          }}
        >
          <iframe
            src={`https://player.vimeo.com/video/${v.vimeoId}?title=0&byline=0&portrait=0&dnt=1&color=ff0000`}
            style={{ position: "absolute", inset: 0, width: "100%", height: "100%", border: "none" }}
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
            loading="lazy"
            title={v.name ? `Video testimonial from ${v.name}` : "Client video testimonial"}
          />
        </div>
        {(v.name || v.company) && (
          <p style={{ color: "#555", fontSize: "12px", marginTop: "16px" }}>
            <span style={{ color: "#f0f0f0", fontWeight: 600, fontSize: "15px" }}>{v.name}</span>
            {v.name && v.company && " — "}
            {v.company}
          </p>
        )}

        {videoTestimonials.length > 1 && (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginTop: "24px" }}>
            <span style={{ color: "#555", fontSize: "12px", fontWeight: 600, letterSpacing: "0.2em" }}>
              <span style={{ color: "#f0f0f0" }}>{String(activeVideo + 1).padStart(2, "0")}</span>
              {" / "}
              {String(videoTestimonials.length).padStart(2, "0")}
            </span>
            <div style={{ display: "flex", gap: "8px" }}>
              {[
                { dir: -1, label: "Previous video", icon: "←" },
                { dir: 1, label: "Next video", icon: "→" },
              ].map(({ dir, label, icon }) => (
                <button
                  key={dir}
                  onClick={() => stepVideo(dir)}
                  aria-label={label}
                  className="video-nav-btn"
                >
                  {icon}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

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
      </div>

      <style>{`
        .testimonials-grid {
          display: grid;
          grid-template-columns: minmax(0, 340px) minmax(0, 1fr);
          gap: 96px;
          align-items: center;
        }
        .video-nav-btn {
          width: 44px;
          height: 44px;
          border-radius: 50%;
          background: transparent;
          border: 1px solid rgba(255,255,255,0.15);
          color: #f0f0f0;
          font-size: 16px;
          cursor: pointer;
          transition: border-color 0.2s ease, background 0.2s ease;
        }
        .video-nav-btn:hover {
          border-color: #ff0000;
          background: rgba(255,0,0,0.1);
        }
        @media (max-width: 900px) {
          .testimonials-grid {
            grid-template-columns: minmax(0, 1fr);
            gap: 56px;
          }
        }
        @keyframes fadeSlide {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
