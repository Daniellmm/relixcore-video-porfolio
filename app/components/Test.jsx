"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import SmoothScrollProvider from "../components/SmoothScrollProvider";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { projects } from "../../lib/data";

const onlinePreviewImages = {
  1: "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1600&q=80",
  2: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1600&q=80",
  3: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1600&q=80",
  4: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1600&q=80",
  5: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80",
  6: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1600&q=80",
};

const ITEMS_PER_PAGE = 6;

export default function PortfolioPage() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const [page, setPage] = useState(1);
  const categories = useMemo(() => ["All", ...new Set(projects.map((p) => p.category))], []);

  const filteredProjects = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return projects.filter((project) => {
      const matchesCategory =
        activeCategory === "All" || project.category === activeCategory;

      const matchesQuery =
        normalizedQuery.length === 0 ||
        project.title.toLowerCase().includes(normalizedQuery) ||
        project.client.toLowerCase().includes(normalizedQuery) ||
        project.category.toLowerCase().includes(normalizedQuery);

      return matchesCategory && matchesQuery;
    });
  }, [activeCategory, query]);

  const totalPages = Math.max(1, Math.ceil(filteredProjects.length / ITEMS_PER_PAGE));

  const paginatedProjects = useMemo(() => {
    const start = (page - 1) * ITEMS_PER_PAGE;
    return filteredProjects.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredProjects, page]);

  useEffect(() => {
    setPage(1);
  }, [query, activeCategory]);

  useEffect(() => {
    if (page > totalPages) {
      setPage(totalPages);
    }
  }, [page, totalPages]);

  return (
    <SmoothScrollProvider>
      <Navbar />

      <main className="min-h-screen bg-[#ececec] pt-32 pb-24">
        <section className="px-5 md:px-10 lg:px-16">
          <div className="max-w-[1220px] mx-auto">
            <div className="mb-8">
              <p className="text-[#6d48ff] font-bold tracking-[0.18em] text-[11px] uppercase mb-2">
                Portfolio
              </p>
              <h1 className="font-bebas text-5xl md:text-7xl text-[#101010] leading-[0.9] tracking-wide mb-2">
                Selected Projects
              </h1>
              <p className="text-neutral-600 text-sm md:text-base max-w-2xl">
                Browse the work with instant search, category filters, and a clean gallery layout.
              </p>
            </div>

            <div className="rounded-2xl border border-black/10 bg-white p-4 md:p-5 mb-8 shadow-[0_10px_30px_rgba(0,0,0,0.04)]">
              <div className="flex flex-col lg:flex-row gap-3">
                <div className="relative flex-1">
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search project, client, or category..."
                    className="w-full h-12 rounded-xl bg-[#f7f7f7] border border-black/10 pl-12 pr-4 text-sm text-[#0f0f0f] placeholder:text-neutral-500 outline-none transition focus:border-[#6d48ff]/50"
                  />
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 text-sm">
                    🔎
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setActiveCategory("All");
                  }}
                  className="h-12 px-5 rounded-xl border border-black/10 bg-white text-xs font-semibold tracking-[0.12em] uppercase text-neutral-700 hover:text-[#111] hover:border-black/25 transition"
                >
                  Clear
                </button>
              </div>

              <div className="mt-3 flex items-center justify-between gap-4">
                <div className="flex-1 overflow-x-auto no-scrollbar">
                  <div className="flex items-center gap-2 min-w-max pr-2">
                    {categories.map((category) => {
                      const isActive = activeCategory === category;
                      return (
                        <button
                          key={category}
                          type="button"
                          onClick={() => setActiveCategory(category)}
                          className={`h-9 px-4 rounded-full text-[11px] font-semibold tracking-[0.12em] uppercase border whitespace-nowrap transition-all ${
                            isActive
                              ? "bg-[#5b4cff] border-[#5b4cff] text-white"
                              : "bg-[#f4f4f4] border-black/10 text-neutral-700 hover:border-black/25 hover:bg-[#ebebeb]"
                          }`}
                        >
                          {category}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <p className="text-[11px] md:text-xs uppercase tracking-[0.14em] text-neutral-500 whitespace-nowrap">
                  {filteredProjects.length} results
                </p>
              </div>
            </div>

            {paginatedProjects.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                {paginatedProjects.map((project) => {
                  const previewImage =
                    project.previewImage ||
                    onlinePreviewImages[project.id] ||
                    "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1600&q=80";

                  return (
                    <Link
                      key={project.id}
                      href={`/portfolio/${project.id}`}
                      className="group relative overflow-hidden rounded-2xl border border-black/10 bg-white shadow-[0_8px_24px_rgba(0,0,0,0.06)]"
                      style={{ contentVisibility: "auto" }}
                    >
                      <div className="relative h-[220px] md:h-[230px]">
                        <img
                          src={previewImage}
                          alt={`${project.title} preview`}
                          loading="lazy"
                          decoding="async"
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                          onError={(e) => {
                            e.currentTarget.style.opacity = "0";
                          }}
                        />
                        <div className="absolute inset-0 bg-linear-to-t from-black/45 via-black/10 to-transparent" />

                        <span
                          className="absolute top-4 left-4 inline-flex h-7 items-center rounded-full px-3 text-[10px] font-bold uppercase tracking-[0.12em]"
                          style={{
                            color: "#f6f6f6",
                            border: "1px solid rgba(255,255,255,0.24)",
                            background: "rgba(0,0,0,0.32)",
                          }}
                        >
                          {project.category}
                        </span>
                      </div>
                      <div className="px-4 pt-3 pb-4">
                        <h3 className="font-bebas text-4xl text-[#111] leading-[0.88] tracking-wide mb-1">
                          {project.title}
                        </h3>
                        <div className="flex items-center justify-between">
                          <p className="text-neutral-500 text-xs uppercase tracking-[0.12em]">
                            {project.client}
                          </p>
                          <span className="text-[#111] text-[11px] uppercase tracking-[0.12em] opacity-70 group-hover:opacity-100 transition">
                            View
                          </span>
                        </div>
                      </div>
                    </Link>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-2xl border border-black/10 bg-white py-16 text-center">
                <p className="text-neutral-700 text-lg">No projects found.</p>
                <p className="text-neutral-500 text-sm mt-2">
                  Try a different keyword or choose another filter.
                </p>
              </div>
            )}

            {filteredProjects.length > 0 && (
              <div className="mt-8 flex items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => setPage((prev) => Math.max(1, prev - 1))}
                  disabled={page === 1}
                  className="h-10 min-w-10 px-3 rounded-xl border border-black/15 bg-white text-sm text-neutral-700 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {"<"}
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNumber) => (
                  <button
                    key={pageNumber}
                    type="button"
                    onClick={() => setPage(pageNumber)}
                    className={`h-10 min-w-10 px-3 rounded-xl border text-sm transition ${
                      pageNumber === page
                        ? "bg-[#111] border-[#111] text-white"
                        : "bg-white border-black/15 text-neutral-700 hover:border-black/30"
                    }`}
                  >
                    {pageNumber}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => setPage((prev) => Math.min(totalPages, prev + 1))}
                  disabled={page === totalPages}
                  className="h-10 min-w-10 px-3 rounded-xl border border-black/15 bg-white text-sm text-neutral-700 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {">"}
                </button>
              </div>
            )}
          </div>
        </section>
      </main>

      <style>{`
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        @media (prefers-reduced-motion: reduce) {
          .group:hover img {
            transform: none !important;
          }
        }
      `}</style>

      <Footer />
    </SmoothScrollProvider>
  );
}
