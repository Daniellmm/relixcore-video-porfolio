"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { gsap } from "gsap";

export default function PortfolioCard({ project }) {
  const cardRef = useRef(null);
  const videoRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
    if (videoRef.current) {
      videoRef.current.play().catch(e => console.log("Video autoplay blocked", e));
    }
    gsap.to(cardRef.current, {
      scale: 1.02,
      duration: 0.4,
      ease: "power3.out",
    });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    if (videoRef.current) {
      videoRef.current.pause();
      // Optional: reset video to start
      // videoRef.current.currentTime = 0; 
    }
    gsap.to(cardRef.current, {
      scale: 1,
      duration: 0.4,
      ease: "power3.out",
    });
  };

  return (
    <Link href={`/portfolio/${project.id}`} passHref className="w-full h-full block">
      <div
        ref={cardRef}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          background: project.color,
          borderColor: "rgba(255,255,255,0.06)",
        }}
        className="group relative w-full h-full rounded-xl overflow-hidden border cursor-pointer block"
      >
        {/* Placeholder thumbnail gradient or image */}
        <div
          className="absolute inset-0 transition-opacity duration-500 ease-in-out"
          style={{
            background: `radial-gradient(circle at center, ${project.accent}33 0%, transparent 70%)`,
            opacity: isHovered ? 0 : 1,
          }}
        />

        {/* Video element - hidden/paused by default, fades in on hover */}
        <video
          ref={videoRef}
          src={project.previewVideo}
          autoPlay={false}
          loop
          muted
          playsInline
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-in-out ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Film grain texture overlay */}
        <div
          className="absolute inset-0 pointer-events-none mix-blend-overlay opacity-30"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E")`,
          }}
        />

        {/* Overlay gradient for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent pointer-events-none" />

        {/* Content */}
        <div className="absolute inset-0 p-6 flex flex-col justify-between pointer-events-none">
          {/* Top category tag */}
          <div className="self-end md:self-start">
            <span
              style={{
                background: "rgba(0,0,0,0.6)",
                backdropFilter: "blur(8px)",
                border: `1px solid ${project.accent}44`,
                color: project.accent,
              }}
              className="px-3 py-1.5 rounded-full text-[10px] font-bold tracking-widest uppercase inline-block font-sans"
            >
              {project.category}
            </span>
          </div>

          {/* Bottom Title and Client */}
          <div
            className={`transform transition-all duration-500 ease-out flex flex-col justify-end h-full ${
              isHovered ? "translate-y-0" : "translate-y-2"
            }`}
          >
            <div className="mt-auto">
              <h3 className="font-bebas text-3xl md:text-4xl text-white tracking-wide mb-1">
                {project.title}
              </h3>
              <p className="text-neutral-400 text-xs md:text-sm uppercase tracking-wider font-semibold">
                {project.client}
              </p>
            </div>
          </div>
        </div>

        {/* 'View Project' hover indicator */}
        <div
          className={`absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-sm transition-opacity duration-500 ease-out ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        >
          <div className="bg-white text-black px-6 py-3 rounded-full text-xs font-bold tracking-widest flex items-center gap-2 transform transition-transform duration-500 hover:scale-105">
            VIEW PROJECT <span className="text-lg leading-none">→</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
