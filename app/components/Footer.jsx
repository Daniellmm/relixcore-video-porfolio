"use client";

import Image from "next/image";
import { isFiverrSafeMode } from "../lib/siteMode";

const links = {
  company: [
    { label: "Home", href: "/" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "About", href: "/about" },
    { label: "Services", href: "/services" },
  ],
  social: [
    { label: "Instagram", href: "https://www.instagram.com/core_viewer?igsh=MTJkYmtvc3JoY2Z2MA%3D%3D&utm_source=qr" },
    { label: "TikTok", href: "https://www.tiktok.com/@relix.core?_r=1&_t=ZS-96WH2iB1lXo" },
    // { label: "YouTube", href: "#" },
    // { label: "LinkedIn", href: "#" },
  ],
};

export default function Footer() {
  if (isFiverrSafeMode) {
    return (
      <footer
        style={{
          background: "black",
          padding: "0 40px 40px",
        }}
      >
        <div
          style={{
            maxWidth: "1400px",
            margin: "0 auto",
            borderTop: "1px solid rgba(255,255,255,0.04)",
            paddingTop: "32px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <p style={{ color: "#333", fontSize: "12px" }}>
            © {new Date().getFullYear()} RelixCore Studio. All rights reserved.
          </p>
          <p
            className="pl-6 text-[12px] text-[#333]"
            style={{ transition: "color 0.2s ease" }}
            onMouseEnter={(e) => (e.target.style.color = "#666")}
            onMouseLeave={(e) => (e.target.style.color = "#333")}
          >
            {/* stock image were used for this website. */}
          </p>
        </div>
      </footer>
    );
  }

  return (
    <footer
      style={{
        background: "#040404",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        padding: "80px 40px 40px",
      }}
    >
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "1fr 1fr 1fr",
          gap: "60px",
          marginBottom: "80px",
        }}
      >
        {/* Brand block */}
        <div>
          <div style={{ marginBottom: "20px" }}>
            <p
              style={{
                fontFamily: "'Bebas Neue', sans-serif",
                fontSize: "24px",
                letterSpacing: "0.12em",
                color: "#f0f0f0",
                lineHeight: 1,
              }}
            >
              <Image src={"/logo.webp"} height={100} width={100} alt="Logo" />
            </p>
          </div>
          <p
            style={{
              color: "#444",
              fontSize: "13px",
              lineHeight: 1.7,
              maxWidth: "260px",
            }}
          >
           Premium creative and digital solutions for brands, businesses, 
           and creators who demand excellence from their online presence and content.
          </p>
        </div>

        {/* Company links */}
        <div>
          <p
            style={{
              color: "#333",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              marginBottom: "20px",
            }}
          >
            Company
          </p>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            {links.company.map((l) => (
              <a
                key={l.label}
                href={l.href}
                style={{
                  color: "#555",
                  textDecoration: "none",
                  fontSize: "14px",
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) => (e.target.style.color = "#f0f0f0")}
                onMouseLeave={(e) => (e.target.style.color = "#555")}
              >
                {l.label}
              </a>
            ))}
          </div>
        </div>

        {/* Social links */}
        <div>
          <p
            style={{
              color: "#333",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              marginBottom: "20px",
            }}
          >
            Follow
          </p>
          <div
            style={{ display: "flex", flexDirection: "column", gap: "12px" }}
          >
            {links.social.map((l) => (
              <a
                key={l.label}
                href={l.href}
                style={{
                  color: "#555",
                  textDecoration: "none",
                  fontSize: "14px",
                  transition: "color 0.2s ease",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#f0f0f0")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#555")}
              >
                {l.label}
                <span style={{ fontSize: "10px", opacity: 0.4 }}>↗</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        style={{
          maxWidth: "1400px",
          margin: "0 auto",
          borderTop: "1px solid rgba(255,255,255,0.04)",
          paddingTop: "32px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: "16px",
        }}
      >
        <p style={{ color: "#333", fontSize: "12px" }}>
          © {new Date().getFullYear()} RelixCore Studio. All rights reserved.
        </p>
        <div style={{ display: "flex", gap: "24px" }}>
          <a
            href="#"
            style={{
              color: "#333",
              fontSize: "12px",
              textDecoration: "none",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) => (e.target.style.color = "#666")}
            onMouseLeave={(e) => (e.target.style.color = "#333")}
          >
            Privacy Policy
          </a>
          <a
            href="#"
            style={{
              color: "#333",
              fontSize: "12px",
              textDecoration: "none",
              transition: "color 0.2s ease",
            }}
            onMouseEnter={(e) => (e.target.style.color = "#666")}
            onMouseLeave={(e) => (e.target.style.color = "#333")}
          >
            Terms of Service
          </a>

          <p className="pl-6 text-[12px] text-[#333]" style={{
            transition: "color 0.2s ease",
          }}
          onMouseEnter={(e) => (e.target.style.color = "#666")}
          onMouseLeave={(e) => (e.target.style.color = "#333")}
          >
            stock image were used for this website.
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          footer > div:first-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </footer>
  );
}
