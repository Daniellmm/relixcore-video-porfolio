"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";
import { isFiverrSafeMode } from "../lib/siteMode";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function CTA() {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        contentRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 70%",
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      style={{
        background: "#080808",
        padding: "140px 40px",
        position: "relative",
        overflow: "hidden",
        borderTop: "1px solid rgba(255,255,255,0.04)",
      }}
    >
      {/* Background glow */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "800px",
          height: "400px",
          background: "radial-gradient(ellipse, rgba(255,77,0,0.08) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      <div ref={contentRef} style={{ position: "relative", zIndex: 1, textAlign: "center" }}>
        <span
          style={{
            display: "inline-block",
            background: "rgba(255,77,0,0.1)",
            border: "1px solid rgba(255,77,0,0.25)",
            color: "#ff0000",
            fontSize: "11px",
            fontWeight: 700,
            letterSpacing: "0.2em",
            padding: "6px 18px",
            borderRadius: "100px",
            marginBottom: "32px",
            textTransform: "uppercase",
          }}
        >
          Start a Project
        </span>

        <h2
          className="cta-headline"
          style={{
            fontFamily: "'Bebas Neue', sans-serif",
            fontSize: "clamp(56px, 4vw, 130px)",
            lineHeight: 0.95,
            color: "#f0f0f0",
            marginBottom: "32px",
          }}
        >
          READY TO

          <br />
          TRANSFORM YOUR
          <br />
          <span
            style={{
              background: "linear-gradient(90deg, #ff0000, #c9a84c)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            BRAND & DIGITAL PRESENCE?
          </span>
        </h2>

        {isFiverrSafeMode ? (
          <>
            <p
              style={{
                color: "#666",
                fontSize: "16px",
                lineHeight: 1.7,
                maxWidth: "560px",
                margin: "0 auto 32px",
              }}
            >
              We are currently taking projects through Upwork to keep communication and
              delivery in one place.
            </p>
            {/* <div style={{ display: "flex", justifyContent: "center" }}>
              <Link
                href="/portfolio"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  background: "#ff0000",
                  color: "#fff",
                  padding: "16px 36px",
                  borderRadius: "100px",
                  fontSize: "14px",
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  textDecoration: "none",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#e04400";
                  e.currentTarget.style.transform = "scale(1.04)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#ff0000";
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >
                VIEW PORTFOLIO →
              </Link>
            </div> */}
          </>
        ) : (
          <>
            <p
              style={{
                color: "#666",
                fontSize: "16px",
                lineHeight: 1.7,
                maxWidth: "500px",
                margin: "0 auto 48px",
              }}
            >
              Send us your project details and goals. We’ll get back to you within 24 hours with a tailored quote, strategy, and timeline.
            </p>

            <div style={{ display: "flex", gap: "16px", justifyContent: "center", flexWrap: "wrap" }}>
              <a
                href="mailto:relixcore@gmail.com"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  background: "#ff0000",
                  color: "#fff",
                  padding: "16px 36px",
                  borderRadius: "100px",
                  fontSize: "14px",
                  fontWeight: 700,
                  letterSpacing: "0.06em",
                  textDecoration: "none",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#e04400";
                  e.currentTarget.style.transform = "scale(1.04)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#ff0000";
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >
                GET A FREE QUOTE →
              </a>
              <a
                href="mailto:relixcore@gmail.com"
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: "10px",
                  background: "transparent",
                  color: "#f0f0f0",
                  padding: "16px 36px",
                  borderRadius: "100px",
                  fontSize: "14px",
                  fontWeight: 500,
                  letterSpacing: "0.04em",
                  textDecoration: "none",
                  border: "1px solid rgba(255,255,255,0.12)",
                  transition: "all 0.25s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.3)";
                  e.currentTarget.style.background = "rgba(255,255,255,0.04)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)";
                  e.currentTarget.style.background = "transparent";
                }}
              >
                relixcore@gmail.com
              </a>
            </div>
          </>
        )}
      </div>
      <style>{`
        @media (max-width: 600px) {
          
          .cta-headline { font-size: 36px !important; }
        }
      `}</style>
    </section>
  );
}
