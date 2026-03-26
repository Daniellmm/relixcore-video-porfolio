"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import SmoothScrollProvider from "../components/SmoothScrollProvider";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { projects } from "../../lib/data";

const previewImages = {
  1: "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=900&q=80",
  2: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=900&q=80",
  3: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=900&q=80",
  4: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=900&q=80",
  5: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80",
  6: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=900&q=80",
};

const ITEMS_PER_PAGE = 6;

export default function PortfolioPage() {
  const [activeCategory, setActiveCategory] = useState("All Categories");
  const [page, setPage] = useState(1);
  const [hoveredCard, setHoveredCard] = useState(null);

  const categories = useMemo(
    () => ["All Categories", ...new Set(projects.map((p) => p.category))],
    []
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === "All Categories") return projects;
    return projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / ITEMS_PER_PAGE));

  const paginatedProjects = useMemo(() => {
    const start = (page - 1) * ITEMS_PER_PAGE;
    return filteredProjects.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProjects, page]);

  useEffect(() => {
    setPage(1);
  }, [activeCategory]);

  return (
    <SmoothScrollProvider>
      <Navbar />

      <main style={{ minHeight: "100vh", background: "#000", paddingTop: "160px", paddingBottom: "96px" }}>

        {/* ── Category Filter Bar ── */}
        <div style={{ display: "flex", justifyContent: "center", padding: "0 20px", marginBottom: "48px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", justifyContent: "center" }}>
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  style={{
                    padding: "9px 20px",
                    borderRadius: "100px",
                    fontSize: "11px",
                    fontWeight: 600,
                    letterSpacing: "0.13em",
                    textTransform: "uppercase",
                    cursor: "pointer",
                    transition: "background 0.2s ease, color 0.2s ease, border-color 0.2s ease",
                    background: isActive ? "#ff0000" : "#ffffff",
                    color: isActive ? "#ffffff" : "#555555",
                    border: isActive ? "1px solid #ff0000" : "1px solid rgba(0,0,0,0.12)",
                    boxShadow: isActive ? "0 2px 12px rgba(91,76,255,0.3)" : "none",
                    outline: "none",
                  }}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Grid ── */}
        <div style={{ maxWidth: "1220px", margin: "0 auto", padding: "0 20px" }}>
          {paginatedProjects.length > 0 ? (
            <div className="portfolio-grid" style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "20px",
            }}>
              {paginatedProjects.map((project) => {
                const img =
                  project.previewImage ||
                  previewImages[project.id] ||
                  "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=900&q=80";

                const isHovered = hoveredCard === project.id;

                return (
                  <Link
                    key={project.id}
                    href={`/portfolio/${project.id}`}
                    onMouseEnter={() => setHoveredCard(project.id)}
                    onMouseLeave={() => setHoveredCard(null)}
                    style={{
                      display: "block",
                      position: "relative",
                      borderRadius: "16px",
                      overflow: "hidden",
                      textDecoration: "none",
                      aspectRatio: "4 / 3",
                      background: "#1a1a1a",
                    }}
                  >
                    {/* Photo */}
                    <img
                      src={img}
                      alt={project.title}
                      loading="lazy"
                      decoding="async"
                      style={{
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        transition: "transform 0.5s ease",
                        transform: isHovered ? "scale(1.05)" : "scale(1)",
                      }}
                    />

                    {/* Dark gradient at bottom */}
                    <div style={{
                      position: "absolute",
                      inset: 0,
                      background: "linear-gradient(to top, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.1) 45%, transparent 100%)",
                    }} />

                    {/* Category badge */}
                    <span style={{
                      position: "absolute",
                      top: "16px",
                      left: "16px",
                      padding: "5px 12px",
                      borderRadius: "6px",
                      fontSize: "10px",
                      fontWeight: 700,
                      letterSpacing: "0.13em",
                      textTransform: "uppercase",
                      color: "rgba(255,255,255,0.92)",
                      background: "rgba(0,0,0,0.38)",
                      backdropFilter: "blur(6px)",
                      border: "1px solid rgba(255,255,255,0.12)",
                    }}>
                      {project.category}
                    </span>

                    {/* Title overlay – slides up on hover */}
                    <div style={{
                      position: "absolute",
                      bottom: 0,
                      left: 0,
                      right: 0,
                      padding: "20px",
                      transform: isHovered ? "translateY(0)" : "translateY(8px)",
                      opacity: isHovered ? 1 : 0,
                      transition: "transform 0.3s ease, opacity 0.3s ease",
                    }}>
                      <p style={{
                        color: "#ffffff",
                        fontSize: "14px",
                        fontWeight: 600,
                        letterSpacing: "0.04em",
                        margin: 0,
                        lineHeight: 1.3,
                      }}>
                        {project.title}
                        <span style={{ color: "rgba(255,255,255,0.5)", fontWeight: 400, marginLeft: "8px" }}>
                          [{project.client}]
                        </span>
                      </p>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : (
            <div style={{ textAlign: "center", padding: "96px 0" }}>
              <p style={{ color: "#666", fontSize: "16px" }}>No projects in this category.</p>
            </div>
          )}

          {/* ── Pagination ── */}
          {totalPages > 1 && (
            <div style={{ marginTop: "48px", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px" }}>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setPage(n)}
                  style={{
                    width: "40px",
                    height: "40px",
                    borderRadius: "50%",
                    fontSize: "13px",
                    fontWeight: 500,
                    cursor: "pointer",
                    transition: "background 0.2s ease, color 0.2s ease",
                    background: n === page ? "#111111" : "#ffffff",
                    color: n === page ? "#ffffff" : "#555555",
                    border: n === page ? "1px solid #111111" : "1px solid rgba(0,0,0,0.12)",
                    outline: "none",
                  }}
                >
                  {n}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
                disabled={page === totalPages}
                style={{
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  fontSize: "14px",
                  cursor: page === totalPages ? "not-allowed" : "pointer",
                  transition: "background 0.2s ease",
                  background: "#ffffff",
                  color: "#555555",
                  border: "1px solid rgba(0,0,0,0.12)",
                  opacity: page === totalPages ? 0.35 : 1,
                  outline: "none",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                →
              </button>
            </div>
          )}
        </div>
      </main>

      {/* Responsive grid: 2-col on tablet, 1-col on mobile */}
      <style>{`
        @media (max-width: 900px) {
          .portfolio-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
        @media (max-width: 560px) {
          .portfolio-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>

      <Footer />
    </SmoothScrollProvider>
  );
}
