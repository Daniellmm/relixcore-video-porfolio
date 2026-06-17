"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { isFiverrSafeMode } from "../lib/siteMode";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  // { label: "Process", href: "/#process" },
];

export default function Navbar() {
  const navRef = useRef(null);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      ref={navRef}
      style={{
        paddingTop: "10px",
        paddingBottom: "10px",
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        transition: "background 0.4s ease, backdrop-filter 0.4s ease, border-color 0.4s ease",
        background: scrolled ? "rgba(8,8,8,0.92)" : "transparent",
        backdropFilter: scrolled ? "blur(18px)" : "none",
        borderBottom: scrolled ? "1px solid rgba(255,255,255,0.06)" : "1px solid transparent",
      }}
    >
      <div style={{
        maxWidth: "1440px",
        margin: "0 auto",
        padding: "0 40px",
        height: "72px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
      }}>
        {/* Logo */}
        <Link href="/" style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: "22px",
          letterSpacing: "0.12em",
          color: "#f0f0f0",
          textDecoration: "none",
          display: "flex",
          flexDirection: "column",
          lineHeight: 1,
        }}>
         <Image src={"/logo.webp"} height={100} width={100} alt="Logo" />
        </Link>

        {/* Desktop Links */}
        <div style={{ display: "flex", alignItems: "center", gap: "40px" }} className="hidden-mobile">
          {!isFiverrSafeMode &&
            navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                style={{
                  color: "#888",
                  textDecoration: "none",
                  fontSize: "13px",
                  letterSpacing: "0.08em",
                  fontWeight: 500,
                  textTransform: "uppercase",
                  transition: "color 0.2s ease",
                }}
                onMouseEnter={(e) => (e.target.style.color = "#f0f0f0")}
                onMouseLeave={(e) => (e.target.style.color = "#888")}
              >
                {link.label}
              </Link>
            ))}
          {!isFiverrSafeMode && (
            <Link
              href="#contact"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "8px",
                background: "#f0f0f0",
                color: "#080808",
                padding: "10px 22px",
                borderRadius: "100px",
                fontSize: "13px",
                fontWeight: 600,
                letterSpacing: "0.05em",
                textDecoration: "none",
                transition: "background 0.2s ease, transform 0.2s ease",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "#ff0000"; e.currentTarget.style.color = "#fff"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "#f0f0f0"; e.currentTarget.style.color = "#080808"; }}
            >
              LET'S TALK
              <span style={{ fontSize: "16px" }}>→</span>
            </Link>
          )}
        </div>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="show-mobile"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: "8px",
            display: "none",
          }}
          aria-label="Toggle menu"
          hidden={isFiverrSafeMode}
        >
          <div style={{ width: "22px", height: "2px", background: "#f0f0f0", marginBottom: "5px", transition: "transform 0.3s", transform: menuOpen ? "rotate(45deg) translate(5px, 5px)" : "none" }} />
          <div style={{ width: "22px", height: "2px", background: "#f0f0f0", transition: "opacity 0.3s", opacity: menuOpen ? 0 : 1 }} />
          <div style={{ width: "22px", height: "2px", background: "#f0f0f0", marginTop: "5px", transition: "transform 0.3s", transform: menuOpen ? "rotate(-45deg) translate(5px, -5px)" : "none" }} />
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && !isFiverrSafeMode && (
        <div style={{
          background: "rgba(8,8,8,0.98)",
          borderTop: "1px solid rgba(255,255,255,0.06)",
          padding: "24px 40px 32px",
          display: "flex",
          flexDirection: "column",
          gap: "20px",
        }}>
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{ color: "#f0f0f0", textDecoration: "none", fontSize: "24px", fontFamily: "'Bebas Neue', sans-serif", letterSpacing: "0.08em" }}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="#contact"
            onClick={() => setMenuOpen(false)}
            style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "#ff0000", color: "#fff", padding: "12px 28px", borderRadius: "100px", fontSize: "14px", fontWeight: 600, textDecoration: "none", width: "fit-content", marginTop: "8px" }}
          >
            LET'S TALK →
          </Link>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
      `}</style>
    </nav>
  );
}
