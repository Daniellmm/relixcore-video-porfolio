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

        .project-wrap {
          width: 33vw;
          padding: 2rem;
          box-sizing: content-box;
          flex-shrink: 0;
        }

        .project-wrap img {
          width: 100%;
          aspect-ratio: 1 / 1;
          object-fit: cover;
          display: block;
          /* subtle border for dark theme */
          outline: 1px solid rgba(255,255,255,0.06);
        }

        @media (max-width: 768px) {
          .project-wrap {
            width: 100vw;
            padding: 1rem;
          }
        }
      `}</style>

      <div className="horiz-gallery-wrapper" ref={wrapperRef}>
        <div className="horiz-gallery-strip" ref={stripRef}>
          {teamMembers.map((teamMember, i) => (
            <div className="project-wrap" key={i}>
              <img src={teamMember.src} alt={`Project ${i + 1}`} />
            </div>
          ))}
        </div>
      </div>
    </>
  )
}

export default HorizontalGallery