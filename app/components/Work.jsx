// "use client";

// import { useEffect, useRef } from "react";
// import { gsap } from "gsap";
// import { ScrollTrigger } from "gsap/ScrollTrigger";

// if (typeof window !== "undefined") {
//   gsap.registerPlugin(ScrollTrigger);
// }

// import { projects } from "../../lib/data";

// const onlinePreviewImages = {
//   1: "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1600&q=80",
//   2: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?auto=format&fit=crop&w=1600&q=80",
//   3: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1600&q=80",
//   4: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1600&q=80",
//   5: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80",
//   6: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1600&q=80",
// };

// function WorkCard({ project, refCallback }) {
//   const isTall = project.span === "tall";
//   const isWide = project.span === "wide";
//   const previewImage =
//     project.previewImage || onlinePreviewImages[project.id] || "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1600&q=80";

//   return (
//     <div
//       ref={refCallback}
//       className="work-card"
//       style={{
//         gridColumn: isWide ? "span 2" : "span 1",
//         gridRow: isTall ? "span 2" : "span 1",
//         background: project.color,
//         borderRadius: "16px",
//         overflow: "hidden",
//         position: "relative",
//         minHeight: isTall ? "480px" : "220px",
//         border: "1px solid rgba(255,255,255,0.06)",
//         cursor: "pointer",
//         transition: "transform 0.35s ease, border-color 0.35s ease",
//       }}
//       onMouseEnter={(e) => {
//         e.currentTarget.style.transform = "translateY(-4px)";
//         e.currentTarget.style.borderColor = `${project.accent}66`;
//         e.currentTarget.querySelector(".overlay").style.opacity = "1";
//         const image = e.currentTarget.querySelector(".work-preview-image");
//         if (image) {
//           image.style.transform = "scale(1.07)";
//           image.style.opacity = "0.7";
//         }
//       }}
//       onMouseLeave={(e) => {
//         e.currentTarget.style.transform = "translateY(0)";
//         e.currentTarget.style.borderColor = "rgba(255,255,255,0.06)";
//         e.currentTarget.querySelector(".overlay").style.opacity = "0";
//         const image = e.currentTarget.querySelector(".work-preview-image");
//         if (image) {
//           image.style.transform = "scale(1.02)";
//           image.style.opacity = "0.55";
//         }
//       }}
//     >
//       {/* Preview image */}
//       <img
//         src={previewImage}
//         alt={`${project.title} preview`}
//         loading="lazy"
//         className="work-preview-image"
//         onError={(e) => {
//           e.currentTarget.style.opacity = "0";
//         }}
//         style={{
//           position: "absolute",
//           inset: 0,
//           width: "100%",
//           height: "100%",
//           objectFit: "cover",
//           opacity: 0.55,
//           transform: "scale(1.02)",
//           transition: "transform 0.45s ease, opacity 0.45s ease",
//         }}
//       />

//       {/* Gradient visual */}
//       <div
//         style={{
//           position: "absolute",
//           inset: 0,
//           background: `radial-gradient(ellipse at 30% 60%, ${project.accent}22 0%, transparent 65%)`,
//         }}
//       />
//       {/* Film-grain texture */}
//       <div
//         style={{
//           position: "absolute",
//           inset: 0,
//           backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='0.06'/%3E%3C/svg%3E")`,
//           opacity: 0.5,
//         }}
//       />
//       {/* Category tag */}
//       <div
//         style={{
//           position: "absolute",
//           top: "20px",
//           left: "20px",
//           background: "rgba(0,0,0,0.6)",
//           backdropFilter: "blur(8px)",
//           border: `1px solid ${project.accent}44`,
//           color: project.accent,
//           fontSize: "10px",
//           fontWeight: 700,
//           letterSpacing: "0.15em",
//           padding: "5px 12px",
//           borderRadius: "100px",
//           textTransform: "uppercase",
//         }}
//       >
//         {project.category}
//       </div>

//       {/* Bottom info */}
//       <div
//         style={{
//           position: "absolute",
//           bottom: 0,
//           left: 0,
//           right: 0,
//           padding: "20px 24px",
//           background:
//             "linear-gradient(to top, rgba(0,0,0,0.92) 5%, rgba(0,0,0,0.55) 45%, transparent 100%)",
//         }}
//       >
//         <h3
//           style={{
//             fontFamily: "'Bebas Neue', sans-serif",
//             fontSize: "30px",
//             color: "#f0f0f0",
//             letterSpacing: "0.03em",
//             lineHeight: 0.95,
//             marginBottom: "4px",
//           }}
//         >
//           {project.title}
//         </h3>
//         <p style={{ color: "#8a8a8a", fontSize: "12px", letterSpacing: "0.08em", textTransform: "uppercase" }}>
//           {project.client}
//         </p>
//       </div>

//       {/* Hover overlay */}
//       <div
//         className="overlay"
//         style={{
//           position: "absolute",
//           inset: 0,
//           background: `linear-gradient(180deg, transparent 10%, ${project.accent}20 100%)`,
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "center",
//           opacity: 0,
//           transition: "opacity 0.35s ease",
//         }}
//       >
//         <div
//           style={{
//             background: "#f0f0f0",
//             color: "#080808",
//             padding: "10px 22px",
//             borderRadius: "100px",
//             fontSize: "12px",
//             fontWeight: 700,
//             letterSpacing: "0.08em",
//           }}
//         >
//           VIEW PROJECT →
//         </div>
//       </div>
//     </div>
//   );
// }

// export default function Work() {
//   const sectionRef = useRef(null);
//   const cardsRef = useRef([]);

//   useEffect(() => {
//     const ctx = gsap.context(() => {
//       cardsRef.current.forEach((card, i) => {
//         gsap.fromTo(
//           card,
//           { opacity: 0, y: 40 },
//           {
//             opacity: 1,
//             y: 0,
//             duration: 0.9,
//             ease: "power3.out",
//             scrollTrigger: { trigger: card, start: "top 90%" },
//             delay: (i % 3) * 0.12,
//           }
//         );
//       });
//     }, sectionRef);
//     return () => ctx.revert();
//   }, []);

//   return (
//     <section
//       ref={sectionRef}
//       id="work"
//       style={{ background: "#060606", padding: "120px 24px" }}
//     >
//       <div
//         style={{
//           maxWidth: "1240px",
//           margin: "0 auto",
//         }}
//       >
//         <div className="work-header">
//           <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "16px" }}>
//             <div style={{ width: "40px", height: "1px", background: "#ff0000" }} />
//             <span
//               style={{
//                 color: "#ff0000",
//                 fontSize: "11px",
//                 fontWeight: 700,
//                 letterSpacing: "0.2em",
//                 textTransform: "uppercase",
//               }}
//             >
//               Selected Work
//             </span>
//           </div>

//           <div className="work-header-row">
//             <h2
//               style={{
//                 fontFamily: "'Bebas Neue', sans-serif",
//                 fontSize: "clamp(56px, 8vw, 112px)",
//                 color: "#f0f0f0",
//                 lineHeight: 0.92,
//               }}
//             >
//               FEATURED
//               <br />
//               <span style={{ color: "#1f1f1f" }}>PROJECTS</span>
//             </h2>

//             <div className="work-side-copy">
//               <p
//                 style={{
//                   maxWidth: "340px",
//                   color: "#8d8d8d",
//                   fontSize: "14px",
//                   lineHeight: 1.6,
//                   marginBottom: "16px",
//                 }}
//               >
//                 A curated selection of cinematic stories, crafted to feel bold, tactile, and built for brand impact.
//               </p>
//               <a
//                 href="/portfolio"
//                 style={{
//                   color: "#b4b4b4",
//                   fontSize: "13px",
//                   fontWeight: 600,
//                   letterSpacing: "0.08em",
//                   textTransform: "uppercase",
//                   textDecoration: "none",
//                   display: "inline-flex",
//                   alignItems: "center",
//                   gap: "8px",
//                   transition: "color 0.2s ease, transform 0.2s ease",
//                 }}
//                 onMouseEnter={(e) => {
//                   e.currentTarget.style.color = "#f0f0f0";
//                   e.currentTarget.style.transform = "translateX(3px)";
//                 }}
//                 onMouseLeave={(e) => {
//                   e.currentTarget.style.color = "#b4b4b4";
//                   e.currentTarget.style.transform = "translateX(0)";
//                 }}
//               >
//                 View All Work <span>→</span>
//               </a>
//             </div>
//           </div>
//         </div>

//         <div
//           className="grid-container"
//           style={{
//             display: "grid",
//             gridTemplateColumns: "repeat(3, minmax(0, 1fr))",
//             gap: "14px",
//             gridAutoRows: "220px",
//           }}
//         >
//           {projects.map((p, i) => (
//             <WorkCard
//               key={p.id}
//               project={p}
//               refCallback={(el) => (cardsRef.current[i] = el)}
//             />
//           ))}
//         </div>
//       </div>

//       <style>{`
//         #work .work-header {
//           margin-bottom: 60px;
//         }
//         #work .work-header-row {
//           display: flex;
//           justify-content: space-between;
//           align-items: flex-end;
//           gap: 36px;
//         }
//         #work .work-side-copy {
//           display: flex;
//           flex-direction: column;
//           align-items: flex-start;
//         }
//         @media (max-width: 900px) {
//           #work {
//             padding: 100px 20px !important;
//           }
//           #work .work-header-row {
//             flex-direction: column;
//             align-items: flex-start;
//             gap: 16px;
//           }
//           #work .work-header {
//             margin-bottom: 44px;
//           }
//           #work .grid-container {
//             grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
//           }
//         }
//         @media (max-width: 600px) {
//           #work .grid-container {
//             grid-template-columns: 1fr !important;
//             grid-auto-rows: 240px !important;
//           }
//           #work .work-card {
//             grid-column: span 1 !important;
//             grid-row: span 1 !important;
//             min-height: 240px !important;
//           }
//         }
//       `}</style>
//     </section>
//   );
// }

import React from 'react'

const Work = () => {
  return (
    <div>Work</div>
  )
}

export default Work