'use client'

import React, { useEffect, useRef } from 'react'
import DiagonalMarquee from '../components/MaqueenAuto'
import SmoothScrollProvider from '../components/SmoothScrollProvider'
import HorizontalGallery from '../components/HorizontalGallery';
import { BRANDLOGOS } from '../projects';
import './about.css';

const AboutPage = () => {
  const blurTextRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      if (!blurTextRef.current) return
      const scrollY = window.scrollY
      const blurAmount = Math.max(8, 20 - scrollY * 0.05)
      blurTextRef.current.style.filter = `blur(${blurAmount}px)`
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <SmoothScrollProvider>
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
            <a href="mailto:relixcore@gmail.com" className="about-email">
              relixcore@gmail.com
            </a>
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

        <section className='brand-logo'>
          <div className="brand-grid">
            {BRANDLOGOS.map(logo => (
              <div key={logo.id} className="brand-item">
                <img src={logo.src} alt={`Brand logo ${logo.id}`} className="brand-logo-img" />
              </div>
            ))}
          </div>
        </section>

      </main>
    </SmoothScrollProvider>
  )
}

export default AboutPage