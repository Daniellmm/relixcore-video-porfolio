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


  const brandImages = [
    {
      id: 1,
      imageUrl: "/images/img1.jpg"
    },
    {
      id: 2,
      imageUrl: "/images/img2.jpg"
    },
    {
      id: 3,
      imageUrl: "/images/img3.jpg"
    },
    {
      id: 4,
      imageUrl: "/images/img5.jpg"
    },

  ]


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
        paddingTop: "120px",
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
        className="hidden lg:block"
        style={{
          position: "absolute",
          top: "100px",
          right: "140px",
          width: "220px",
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: "12px",
          overflow: "hidden",
          backdropFilter: "blur(10px)",
          zIndex: 2,
        }}
      >
        <div style={{ position: "relative", height: "140px", overflow: "hidden" }}>
          {/* <video
            src="/test2.mp4"
            autoPlay
            loop
            muted
            playsInline
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              display: "block",
            }}
          /> */}
          <iframe
            title="vimeo-player"
            src="https://player.vimeo.com/video/1193529706?h=473b83d5ab&autoplay=1&loop=1&muted=1&background=1"
            width="100%"
            height="100%"
            frameBorder="0"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="autoplay; fullscreen; picture-in-picture"
            allowFullScreen
          ></iframe>

        </div>

      </div>

      {/* Main headline */}
      <div className="hero-headline-wrap" style={{ position: "relative", zIndex: 1, padding: "0 40px" }}>
        <div style={{ overflow: "hidden" }}>
          <h1
            ref={line1Ref}
            className="hero-line1"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(80px, 10vw, 200px)",
              lineHeight: 0.9,
              color: "#f0f0f0",
              letterSpacing: "-0.01em",
              display: "block",
            }}
          >
            EDIT. GRADE.
          </h1>
        </div>

        <div style={{ overflow: "hidden" }}>
          <h1
            ref={line3Ref}
            className="hero-line3"
            style={{
              fontFamily: "'Bebas Neue', sans-serif",
              fontSize: "clamp(48px, 10vw, 160px)",
              lineHeight: 0.9,
              letterSpacing: "-0.01em",
              paddingTop: "30px",
              display: "block",
              whiteSpace: "nowrap",
              background: "linear-gradient(90deg, #f0f0f0 60%, #444 100%)",
              backgroundClip: "text",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            DELIVER THE BEST.
          </h1>
        </div>
      </div>

      {/* Bottom row */}
      <div
        ref={bottomRef}
        className="bottom-row"
        style={{
          position: "relative",
          zIndex: 1,
          padding: "38px 40px 0",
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

            {/* {brandImages.map((image, id) => (
              // <div
              //   key={image.id}
              //   style={{
              //     width: "56px",
              //     height: "56px",
              //     borderRadius: "100%",
              //     gap: "5px",
              //     //  marginLeft: id === 0 ? 0 : "-10px",
              //     display: "flex",
              //     alignItems: "center",
              //     justifyContent: "center",
              //     // zIndex: 4 - id,
              //     position: "relative"
              //   }}>
              //   <img src={image.imageUrl} alt={`Brand ${image.id}`}
              //     style={{
              //       width: "100%",
              //       height: "100%",
              //       objectFit: "cover",
              //       // borderRadius: "100%"
              //     }}
              //   />

              // </div>
            ))} */}

          </div>


          {/* Stars */}
          <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
            <div style={{ display: "flex", gap: "3px" }}>
              {[...Array(5)].map((_, i) => (
                <span key={i} style={{ color: "#ffb700ff", fontSize: "16px" }}>★</span>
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
        <div style={{ maxWidth: "420px", display: "flex", flexDirection: "column", paddingTop: "0px", gap: "24px" }}>
          <p style={{ color: "#888", fontSize: "15px", lineHeight: 1.7 }}>
           We transform ideas into impactful digital experiences from videography, 
           post-production, and motion graphics to web development, branding, 
           social media management, and creative training for brands and agencies worldwide.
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
                  color: "#f0f0f0",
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
          </div>
        </div>
      </div>

      {/* Stats bar */}
      <div
        className="stats-bar-wrap"
        style={{
          position: "relative",
          zIndex: 1,
          margin: "60px 40px 0",
          padding: "24px 0 0",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          display: "flex",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        {stats.map((s) => (
          <div key={s.label}>

            <p
              className="stats-bar"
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
      <style>{`
        @media (max-width: 600px) {
          .hero-headline-wrap { padding: 0 20px !important; }
          .hero-line1 { font-size: 36px !important; }
          .hero-line3 { font-size: 36px !important; white-space: normal !important; }
          .stats-bar { font-size: 24px !important; }
          .stats-bar-wrap { margin: 60px 20px 0 !important; }
          .bottom-row { padding: 38px 20px 0 !important; }
        }
      `}</style>
    </section>
  );
}
