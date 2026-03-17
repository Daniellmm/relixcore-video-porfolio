"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function ProjectDetailContent({ project }) {
  const containerRef = useRef(null);
  const sectionsRef = useRef([]);
  const [sliderPos, setSliderPos] = useState(50);
  const sliderRef = useRef(null);
  const isDragging = useRef(false);

  useEffect(() => {
    let ctx = gsap.context(() => {
      sectionsRef.current.forEach((section) => {
        if (!section) return;
        gsap.fromTo(
          section,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
              trigger: section,
              start: "top 85%",
            },
          }
        );
      });
    }, containerRef);
    return () => ctx.revert();
  }, []);

  // Before/After Slider Handlers
  const handleMove = (e) => {
    if (!isDragging.current || !sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const percentage = (x / rect.width) * 100;
    setSliderPos(percentage);
  };
  
  const handleTouchMove = (e) => {
    if (!isDragging.current || !sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.touches[0].clientX - rect.left, rect.width));
    const percentage = (x / rect.width) * 100;
    setSliderPos(percentage);
  };

  return (
    <div ref={containerRef} className="bg-[#060606] min-h-screen text-neutral-100">
      
      {/* 1. Fullscreen Video Embed */}
      <section className="relative w-full h-screen bg-black flex items-center justify-center overflow-hidden">
        {/* We use an iframe for YouTube/Vimeo. If it's Youtube, append ?autoplay=1&mute=1&loop=1 potentially */}
        <iframe 
          className="absolute inset-0 w-full h-full object-cover pointer-events-auto"
          src={`${project.fullVideoUrl}?autoplay=1&mute=1&loop=1&controls=0&showinfo=0`}
          frameBorder="0"
          allow="autoplay; fullscreen; picture-in-picture"
          allowFullScreen
          style={{ minHeight: "100vh" }}
        ></iframe>
        
        {/* Gradient overlay for text readability if we wanted text over video, 
            but usually video embeds fill the screen. 
            We'll add a slight gradient at the bottom so it fades into the dark background below. */}
        <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-[#060606] to-transparent pointer-events-none"></div>
      </section>

      {/* 2. Project Title & Description */}
      <section 
        ref={(el) => (sectionsRef.current[0] = el)} 
        className="max-w-[1000px] mx-auto px-6 py-24 md:py-32"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-[1px]" style={{ background: project.accent }} />
          <span 
            style={{ color: project.accent }} 
            className="text-xs font-bold tracking-[0.2em] uppercase font-sans"
          >
            {project.category}
          </span>
        </div>
        
        <h1 className="font-bebas text-6xl md:text-8xl xl:text-9xl tracking-wide mb-8 leading-none">
          {project.title}
        </h1>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div className="md:col-span-2">
            <p className="text-neutral-400 text-lg md:text-xl leading-relaxed font-sans font-light">
              {project.description}
            </p>
          </div>
          <div className="md:col-span-1 space-y-6">
            <div>
              <p className="text-neutral-600 text-xs tracking-widest uppercase mb-1 font-bold">Client</p>
              <p className="text-xl font-medium">{project.client}</p>
            </div>
            {/* Add more metadata if needed (e.g., Year, Director) */}
          </div>
        </div>
      </section>

      {/* 3. Editing Breakdown */}
      <section 
        ref={(el) => (sectionsRef.current[1] = el)} 
        className="max-w-[1440px] mx-auto px-6 py-16"
      >
        <div className="bg-[#0a0a0a] border border-white/5 rounded-2xl p-8 md:p-16">
          <h2 className="font-bebas text-4xl md:text-5xl tracking-wide mb-12">
            THE <span className="text-neutral-500">APPROACH</span>
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
            {project.editingBreakdown.map((item, i) => (
              <div key={i} className="relative">
                <div className="text-5xl font-bebas text-white/5 absolute -top-4 -left-2 tracking-tighter select-none">
                  0{i + 1}
                </div>
                <h3 className="text-xl font-semibold mb-3 relative z-10" style={{ color: project.accent }}>
                  {item.step}
                </h3>
                <p className="text-neutral-400 text-sm leading-relaxed relative z-10">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Before vs After Comparison */}
      <section 
        ref={(el) => (sectionsRef.current[2] = el)} 
        className="max-w-[1000px] mx-auto px-6 py-24 md:py-32"
      >
         <h2 className="font-bebas text-4xl md:text-5xl tracking-wide mb-8 text-center">
            COLOR & <span className="text-neutral-500">COMPOSITING</span>
         </h2>
         <p className="text-center text-neutral-400 mb-12 max-w-2xl mx-auto">
            Slide to see the transformation from raw log footage to the final graded, stylized deliverable.
         </p>

         <div 
            ref={sliderRef}
            className="relative w-full aspect-video rounded-xl overflow-hidden touch-none select-none cursor-ew-resize bg-neutral-900 border border-white/5"
            onMouseMove={handleMove}
            onTouchMove={handleTouchMove}
            onMouseDown={() => { isDragging.current = true; }}
            onMouseUp={() => { isDragging.current = false; }}
            onMouseLeave={() => { isDragging.current = false; }}
            onTouchStart={() => { isDragging.current = true; }}
            onTouchEnd={() => { isDragging.current = false; }}
         >
           {/* 'After' Image (Base) */}
           <div className="absolute inset-0 w-full h-full text-center flex items-center justify-center text-neutral-600 text-xl font-bebas">
             {/* Fallback text if image fails to load */}
             FINAL RENDER (Placeholder)
           </div>
           <div className="absolute inset-0 w-full h-full bg-cover bg-center" style={{ backgroundImage: `url(${project.beforeVsAfter.after})` }} />

           {/* 'Before' Image (Clipped) */}
           <div 
             className="absolute inset-0 h-full bg-cover bg-center" 
             style={{ 
               width: `${sliderPos}%`,
               backgroundImage: `url(${project.beforeVsAfter.before})`,
               borderRight: `2px solid ${project.accent}`,
               boxShadow: `2px 0 15px rgba(0,0,0,0.5)`
             }}
           >
             <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded text-xs font-bold tracking-widest uppercase">
               RAW / LOG
             </div>
           </div>
           
           <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md px-3 py-1 rounded text-xs font-bold tracking-widest uppercase text-white pointer-events-none">
             FINAL
           </div>

           {/* Drag Handle */}
           <div 
             className="absolute top-0 bottom-0 flex items-center justify-center pointer-events-none drop-shadow-2xl"
             style={{ left: `calc(${sliderPos}% - 14px)` }}
           >
             <div className="w-7 h-14 bg-white/90 rounded-full flex items-center justify-center gap-1 backdrop-blur-sm border border-black/10">
               <div className="w-0.5 h-6 bg-black rounded-full" />
               <div className="w-0.5 h-6 bg-black rounded-full" />
             </div>
           </div>
         </div>
      </section>

      {/* 5. Next Project (Optional Footer Teaser) */}
      <section className="bg-black py-24 text-center">
         <p className="text-neutral-500 font-bold tracking-[0.2em] text-xs mb-4 uppercase">Continue Exploring</p>
         <h2 className="font-bebas text-5xl md:text-7xl text-white hover:text-[#ff0000] cursor-pointer transition-colors duration-300">
             <a href="/portfolio">BACK TO PORTFOLIO</a>
         </h2>
      </section>

    </div>
  );
}
