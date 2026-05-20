'use client'

import React, { useEffect, useRef } from 'react'
import DiagonalMarquee from '../components/MaqueenAuto'
import SmoothScrollProvider from '../components/SmoothScrollProvider'
import HorizontalGallery from '../components/HorizontalGallery'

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
        <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=DM+Sans:wght@300;400;500&display=swap');

        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          background: #000;
          color: #fff;
          font-family: 'DM Sans', sans-serif;
          overflow-x: hidden;
        }

        .about-page {
          min-height: 100vh;
          background: #000;
          color: #fff;
        }

        .about-top {
          display: grid;
          grid-template-columns: 1fr 1fr;
          padding: 106px 48px 80px;
          gap: 40px;
          align-items: start;
        }

        .wordmark {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(48px, 8vw, 88px);
          letter-spacing: -0.02em;
          line-height: 1;
          color: #fff;
          user-select: none;
        }

        .about-content {
          display: flex;
          flex-direction: column;
          gap: 28px;
          padding-top: 8px;
        }

        .about-headline {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(28px, 3.6vw, 46px);
          line-height: 1.08;
          letter-spacing: -0.01em;
          color: #fff;
          font-weight: 400;
        }

        .about-body {
          font-size: 15px;
          line-height: 1.7;
          color: #555;
          font-weight: 300;
          max-width: 580px;
        }

        .about-email {
          font-size: 16px;
          font-weight: 500;
          color: #555;
          text-decoration: none;
          letter-spacing: -0.01em;
          padding-top: 4px;
          display: inline-block;
          position: relative;
        }

        .about-email::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          width: 0;
          height: 1px;
          background: #fff;
          transition: width 0.3s ease;
        }

        .about-email:hover::after {
          width: 100%;
        }

        .blur-section {
          width: 100%;
          overflow: hidden;
          position: relative;
          height: 340px;
          display: flex;
          align-items: center;
        }

        .blur-text {
          font-family: 'Bebas Neue', sans-serif;
          font-size: clamp(160px, 25vw, 300px);
          line-height: 0.85;
          letter-spacing: -0.02em;
          color: #fff;
          white-space: nowrap;
          width: 100%;
          text-align: center;
          filter: blur(10px);
          user-select: none;
          will-change: filter;
          transition: filter 0.1s linear;
          padding: 0 32px;
        }

        .gallery-label {
          padding: 48px 48px 16px;
          display: flex;
          align-items: center;
          gap: 16px;
        }

        .gallery-label span {
          font-family: 'DM Sans', sans-serif;
          font-size: 11px;
          font-weight: 500;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          color: #444;
        }

        .gallery-label-line {
          flex: 1;
          height: 1px;
          background: #1a1a1a;
        }

        @media (max-width: 768px) {
          .about-top {
            grid-template-columns: 1fr;
            padding: 132px 24px 48px;
            gap: 32px;
          }

          .blur-section {
            height: 220px;
          }

          .blur-text {
            font-size: clamp(100px, 15vw, 160px);
            filter: blur(7px);
          }

          .gallery-label {
            padding: 32px 24px 12px;
          }
        }
      `}</style>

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

        {/* Horizontal scroll gallery */}
        <div className="gallery-label">
          <span>Meet the Team</span>
          <div className="gallery-label-line" />
        </div>
        <section>
          <HorizontalGallery />
        </section>

      </main>
    </SmoothScrollProvider>
  )
}

export default AboutPage