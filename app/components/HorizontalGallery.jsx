'use client'

import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { teamMembers } from '../projects';

gsap.registerPlugin(ScrollTrigger)

const HorizontalGallery = () => {
  const wrapperRef = useRef(null)
  const stripRef = useRef(null)

  useEffect(() => {
    const wrapper = wrapperRef.current
    const strip = stripRef.current
    if (!wrapper || !strip) return

    let pinWrapWidth = strip.scrollWidth
    let horizontalScrollLength = pinWrapWidth - window.innerWidth

    const refresh = () => {
      pinWrapWidth = strip.scrollWidth
      horizontalScrollLength = pinWrapWidth - window.innerWidth
    }

    refresh()

    const tween = gsap.to(strip, {
      scrollTrigger: {
        scrub: true,
        trigger: wrapper,
        pin: wrapper,
        start: 'center center',
        end: () => `+=${pinWrapWidth}`,
        invalidateOnRefresh: true,
      },
      x: () => -horizontalScrollLength,
      ease: 'none',
    })

    ScrollTrigger.addEventListener('refreshInit', refresh)

    return () => {
      tween.scrollTrigger?.kill()
      ScrollTrigger.removeEventListener('refreshInit', refresh)
    }
  }, [])

  return (
    <>
      <style>{`
        .horiz-gallery-wrapper {
          display: flex;
          flex-wrap: nowrap;
          will-change: transform;
          position: relative;
          overflow: hidden;
          width: 100%;
        }

        .horiz-gallery-strip {
          display: flex;
          flex-wrap: nowrap;
          will-change: transform;
          position: relative;
          align-items: center;
        }

        .card-wrap {
          width: 33vw;
          padding: 1rem;
          box-sizing: content-box;
          flex-shrink: 0;
        }

        .card {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(8px);
          border-radius: 12px;
          overflow: hidden;
          transition: transform 0.3s, box-shadow 0.3s;
        }

        .card:hover {
          transform: scale(1.04);
          box-shadow: 0 8px 24px rgba(255,255,255,0.2);
        }

        .card img {
          width: 100%;
          aspect-ratio: 1 / 1;
          object-fit: cover;
          display: block;
        }

        .card-info {
          padding: 1rem;
         
        }

        .card-info h3 {
          margin: 0;
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(24px,4vw,36px);
          color: #fff;
        }

        .card-info .role {
          font-size: 14px;
          opacity: 0.8;
        }

        .card-info .desc {
          font-size: 13px;
          margin-top: 0.5rem;
          opacity: 0.7;
        }

        @media (max-width: 768px) {
          .card-wrap {
            width: 95vw;
            // padding: 1rem;
          }
        }
      `}</style>

      <div className="horiz-gallery-wrapper" ref={wrapperRef}>
        <div className="horiz-gallery-strip" ref={stripRef}>
          {teamMembers.map((teamMember, i) => (
            <div className="card-wrap" key={i}>
              <div className="card">
                <img src={teamMember.src} alt={teamMember.name} />
                <div className="card-info">
                  <h3>{teamMember.name}</h3>
                  <p className="role text-[#999]">{teamMember.role}</p>
                  {/* <p className="desc text-[#777]">{teamMember.desc}</p> */}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default HorizontalGallery