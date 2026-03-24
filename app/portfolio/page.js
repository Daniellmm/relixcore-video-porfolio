"use client";

import { useMemo, useState } from "react";
import SmoothScrollProvider from "../components/SmoothScrollProvider";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PortfolioCard from "../components/PortfolioCard";
import { projects } from "../../lib/data";

export default function PortfolioPage() {
  const [query, setQuery] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const featured = projects[0];

  const categories = useMemo(
    () => ["All", ...new Set(projects.map((p) => p.category))],
    []
  );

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

  return (
    <SmoothScrollProvider>
      <Navbar />

      <main className="min-h-screen bg-[#060606] pb-24">
        <section className="relative w-full h-[56vh] md:h-[64vh] flex items-end pb-16 px-6 md:px-12 lg:px-24">
          <div className="absolute inset-0 w-full h-full">
            <video
              src={featured.previewVideo}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover opacity-60"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#060606] via-[#060606]/40 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-[#060606] to-transparent opacity-80" />
          </div>

          <div className="relative z-10 max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="text-red-500 font-bold tracking-[0.2em] text-xs uppercase font-sans border border-red-500/30 px-2 py-1 bg-red-500/10 rounded">
                Portfolio
              </span>
            </div>
            <h1 className="font-bebas text-6xl md:text-8xl lg:text-9xl text-white leading-none tracking-wide mb-3">
              Explore Work
            </h1>
            <p className="text-neutral-300 text-sm md:text-base leading-relaxed max-w-xl">
              Browse cinematic edits by category, search by project or client, and discover the stories behind each frame.
            </p>
          </div>
        </section>

        <section className="relative z-20 -mt-10 px-6 md:px-12 lg:px-24">
          <div className="max-w-[1320px] mx-auto">
            <div className="rounded-2xl border border-white/10 bg-[#0b0b0b]/80 backdrop-blur-xl p-4 md:p-5 mb-8">
              <div className="flex flex-col gap-4 md:gap-5">
                <div className="relative">
                  <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search by title, client, or category..."
                    className="w-full bg-[#121212] border border-white/10 rounded-xl h-12 pl-12 pr-4 text-sm text-white placeholder:text-neutral-500 outline-none focus:border-red-500/40 focus:ring-2 focus:ring-red-500/10 transition"
                  />
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-500 text-sm">
                    🔎
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {categories.map((category) => {
                    const isActive = activeCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setActiveCategory(category)}
                        className={`px-4 h-10 rounded-full text-xs font-semibold tracking-wider uppercase transition ${
                          isActive
                            ? "bg-red-600 text-white border border-red-500"
                            : "bg-[#121212] text-neutral-300 border border-white/10 hover:border-white/20 hover:text-white"
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 mb-5">
              <h2 className="font-bebas text-4xl md:text-5xl text-white tracking-wide">
                Selected Projects
              </h2>
              <p className="text-xs md:text-sm uppercase tracking-[0.14em] text-neutral-400">
                {filteredProjects.length} results
              </p>
            </div>

            {filteredProjects.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
                {filteredProjects.map((project) => (
                  <div key={project.id} className="h-[420px]">
                    <PortfolioCard project={project} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-white/10 bg-[#0b0b0b] py-16 text-center">
                <p className="text-neutral-300 text-lg">No projects found.</p>
                <p className="text-neutral-500 text-sm mt-2">
                  Try another search or choose a different filter.
                </p>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </SmoothScrollProvider>
  );
}
