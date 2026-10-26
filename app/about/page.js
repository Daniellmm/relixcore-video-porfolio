'use client'

import React, { useEffect, useRef } from 'react'
import DiagonalMarquee from '../components/MaqueenAuto'
import HorizontalGallery from '../components/HorizontalGallery';
import { BRANDLOGOS } from '../projects';
import './about.css';
import CTA from '../components/CTA';
import { isFiverrSafeMode } from '../lib/siteMode';

const AboutPage = () => {
  const blurTextRef = useRef(null)

  useEffect(() => {
    let lastBlur = null
    const handleScroll = () => {
      if (!blurTextRef.current) return
      const scrollY = window.scrollY
      // Round so the (expensive) filter repaint only happens when the value visibly changes
      const blurAmount = Math.round(Math.max(8, 20 - scrollY * 0.05))
      if (blurAmount === lastBlur) return
      lastBlur = blurAmount
      blurTextRef.current.style.filter = `blur(${blurAmount}px)`
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <main className="about-page">
        
        <section className="about-top">
          <div className="wordmark">RELIXCORE</div>
          <div className="about-content">
            <h1 className="about-headline">
              We are a creative design agency focused on brand. We offer professional design
              services to deliver value for clients.
            </h1>
            <p className="about-body">
              Our business includes design services across brand, logo, packaging, publication,
              digital, motion, presentation, and more. We blend art, business, culture, and technology
              to empower brands to transform. We believe true creativity begins by questioning the
              boundary. Beyond boundaries is our philosophy in action. Breaking the boundaries of art,
              business, culture and technology, and redefining the possibilities of design where
              rational logic meets intuitive empathy.
            </p>
            {isFiverrSafeMode ? (
              <p className="about-email">Available for new projects on Fiverr.</p>
            ) : (
              <a href="mailto:relixcore@gmail.com" className="about-email">
                relixcore@gmail.com
              </a>
            )}
          </div>
        </section>

        <section className="blur-section">
          <div className="blur-text" ref={blurTextRef}>
            RELIXCORE
          </div>
        </section>

        <section className="overflow-hidden">
          <DiagonalMarquee />
        </section>

        <div className="gallery-label">
          <span>Meet the Team</span>
          <div className="gallery-label-line" />
        </div>
        <section>
          <HorizontalGallery />
        </section>

        <section className="brand-logo">
          <div className="brand-logo-layout">
            <div className="brand-copy">
              <h1 className="brand-copy-title">
                Trusted by brands that demand excellence
              </h1>
              <p className="brand-copy-text">
                From emerging creators to established agencies, partners rely on us for
                consistent quality, clear communication, and deliverables that elevate
                their vision on every project.
              </p>
            </div>
            <div className="brand-grid">
              {BRANDLOGOS.map((logo) => (
                <div key={logo.id} className="brand-item">
                  <img
                    src={logo.src}
                    alt={`Brand logo ${logo.id}`}
                    className="brand-logo-img"
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="why-choose">
          <div className="why-choose-layout">
            <div className="why-choose-media">
              <img
                src="https://res.cloudinary.com/dm1gws7xk/image/upload/v1779341499/test_shscel.jpg"
                alt="Relixcore team at work"
                className="why-choose-img"
              />
              <div className="why-choose-overlay" aria-hidden="true" />
            </div>
            <div className="why-choose-copy">
              <h1 className="why-choose-title">Why clients choose us</h1>
              <p className="why-choose-text">
                We combine cinematic craft with reliable delivery — tight timelines, clear
                feedback loops, and post-production that makes your footage look intentional,
                not just edited. Partners stay with us because the process is as polished
                as the final cut.
              </p>
            </div>
          </div>
        </section>

        <section>
          <CTA />
        </section>

      </main>
    </>
  )
}

export default AboutPage