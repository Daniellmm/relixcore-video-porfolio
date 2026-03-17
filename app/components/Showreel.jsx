"use client";

import { useRef, useState } from "react";

export default function Showreel() {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef(null);

  const handlePlay = () => {
    setPlaying(true);
    if (videoRef.current) videoRef.current.play();
  };

  return (
    <section
      id="showreel"
      style={{
        background: "#050505",
        padding: "120px 40px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "40px",
      }}
    >
      {/* Label */}
      <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
        <div style={{ width: "40px", height: "1px", background: "#ff0000" }} />
        <span
          style={{
            color: "#ff0000",
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
          }}
        >
          Our Showreel
        </span>
        <div style={{ width: "40px", height: "1px", background: "#ff0000" }} />
      </div>

      <h2
        style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: "clamp(40px, 7vw, 90px)",
          color: "#f0f0f0",
          textAlign: "center",
          lineHeight: 0.95,
          letterSpacing: "-0.01em",
        }}
      >
        SEE THE CRAFT
        <br />
        <span style={{ color: "#333" }}>IN MOTION</span>
      </h2>

      {/* Video wrapper */}
      <div
        style={{
          width: "100%",
          maxWidth: "1100px",
          aspectRatio: "16/9",
          background: "#0f0f0f",
          borderRadius: "16px",
          overflow: "hidden",
          position: "relative",
          border: "1px solid rgba(255,255,255,0.06)",
          cursor: "pointer",
        }}
        onClick={handlePlay}
      >
        {/* Placeholder gradient frame */}
        <div
          style={{
            width: "100%",
            height: "100%",
            background: "linear-gradient(135deg, #0a0a0a 0%, #151515 50%, #0a0a0a 100%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            position: "absolute",
            inset: 0,
          }}
        >
          {/* Film strips decoration */}
          <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: "60px", display: "flex", flexDirection: "column", justifyContent: "space-around", padding: "8px 4px", opacity: 0.3 }}>
            {[...Array(10)].map((_, i) => (
              <div key={i} style={{ height: "8px", background: "rgba(255,255,255,0.15)", borderRadius: "2px", margin: "2px 0" }} />
            ))}
          </div>
          <div style={{ position: "absolute", right: 0, top: 0, bottom: 0, width: "60px", display: "flex", flexDirection: "column", justifyContent: "space-around", padding: "8px 4px", opacity: 0.3 }}>
            {[...Array(10)].map((_, i) => (
              <div key={i} style={{ height: "8px", background: "rgba(255,255,255,0.15)", borderRadius: "2px", margin: "2px 0" }} />
            ))}
          </div>

          {/* Center text overlay */}
          <div style={{ textAlign: "center", zIndex: 1 }}>
            <p style={{ color: "#333", fontSize: "12px", letterSpacing: "0.3em", marginBottom: "24px", textTransform: "uppercase" }}>
              2024 — 2025 Reel
            </p>
            {/* Play button */}
            {!playing && (
              <div
                style={{
                  width: "80px",
                  height: "80px",
                  borderRadius: "50%",
                  border: "1px solid rgba(255,255,255,0.2)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto",
                  transition: "all 0.3s ease",
                  background: "rgba(255,77,0,0.15)",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#ff0000";
                  e.currentTarget.style.transform = "scale(1.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "rgba(255,77,0,0.15)";
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >
                <span style={{ color: "#fff", fontSize: "24px", marginLeft: "4px" }}>▶</span>
              </div>
            )}
          </div>
        </div>

        {/* Actual video (hidden until play) */}
        {playing && (
          <iframe
            style={{ width: "100%", height: "100%", border: "none", position: "absolute", inset: 0 }}
            src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
            allow="autoplay; fullscreen"
            allowFullScreen
            title="RelixCore Showreel"
          />
        )}
      </div>
    </section>
  );
}
