'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { weddingData } from '@/data/weddingData'

const { color } = weddingData

export function HeroSection() {
  const titleRef = useRef<HTMLDivElement>(null)
  const taglineRef = useRef<HTMLDivElement>(null)
  const dateRef = useRef<HTMLDivElement>(null)
  const decorRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const names = titleRef.current?.querySelectorAll('.name')
    if (names) {
      names.forEach((el) => {
        ;(el as HTMLElement).style.opacity = '1'
        ;(el as HTMLElement).style.transform = 'translateY(0)'
      })
    }

    const timeline = gsap.timeline({ delay: 0 })

    timeline.fromTo(
      titleRef.current?.querySelectorAll('.name') || [],
      { y: 30, opacity: 1 },
      { y: 0, opacity: 1, duration: 0.6, stagger: 0.05, ease: 'power3.out' },
      0
    )

    timeline.fromTo(
      taglineRef.current,
      { y: 20, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
      0.3
    )

    timeline.fromTo(
      dateRef.current,
      { scale: 0.9, opacity: 0 },
      { scale: 1, opacity: 1, duration: 0.8, ease: 'back.out' },
      0.5
    )

    timeline.fromTo(
      decorRef.current?.querySelectorAll('.decor-line') || [],
      { scaleX: 0, opacity: 0 },
      { scaleX: 1, opacity: 0.5, duration: 0.8, stagger: 0.1, ease: 'power3.out' },
      0.3
    )

    gsap.to(titleRef.current, {
      textShadow: `0 0 30px rgba(${color.glowRgb},0.4)`,
      duration: 2,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    })
  }, [])

  const weddingDateObj = new Date(weddingData.weddingDate)
  const formattedDate = weddingDateObj.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })

  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 relative overflow-hidden">
      {/* Pre-wedding video background */}
      <video
        className="hero-video-bg absolute inset-0 w-full h-full object-cover pointer-events-none"
        autoPlay
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
      >
        <source src="/wedding-video.mp4" type="video/mp4" />
      </video>

      {/* Dark tint for readability */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `linear-gradient(180deg, rgba(${color.overlayRgb},0.72) 0%, rgba(${color.overlayRgb},0.78) 50%, rgba(${color.overlayRgb},0.84) 100%)`,
        }}
      />

      <style>{`
        @keyframes heroVideoDrift {
          0% {
            transform: scale(1.04) translate3d(0%, 0%, 0);
          }
          50% {
            transform: scale(1.08) translate3d(-1.2%, -0.8%, 0);
          }
          100% {
            transform: scale(1.04) translate3d(0%, 0%, 0);
          }
        }
        .hero-video-bg {
          animation: heroVideoDrift 24s ease-in-out infinite;
          transform-origin: center center;
        }
      `}</style>

      {/* Grain texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px',
          opacity: 0.4,
        }}
      />

      {/* Ambient glows */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none" style={{ background: `radial-gradient(circle, rgba(${color.glowRgb},0.07) 0%, transparent 70%)` }} />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full pointer-events-none" style={{ background: `radial-gradient(circle, rgba(${color.glowRgb},0.05) 0%, transparent 70%)` }} />

      {/* Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(3)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 rounded-full"
            style={{
              backgroundColor: color.glow,
              opacity: 0.15,
              left: `${[20, 60, 80][i]}%`,
              top: `${[30, 65, 20][i]}%`,
              animation: `float ${3 + i}s ease-in-out infinite`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 text-center max-w-3xl">
        {/* Decorative top */}
        <div ref={decorRef} className="mb-8 flex items-center justify-center gap-4">
          <div className="decor-line w-12 h-px" style={{ background: `linear-gradient(to right, transparent, ${color.glow})` }} />
          <div className="text-2xl font-serif" style={{ color: color.glow }}>✦</div>
          <div className="decor-line w-12 h-px" style={{ background: `linear-gradient(to left, transparent, ${color.glow})` }} />
        </div>

        {/* Names */}
        <div ref={titleRef} className="mb-6">
          <h1 className="text-6xl md:text-7xl font-serif font-bold leading-tight" style={{ color: color.heading }}>
            <span className="name block">{weddingData.couple.groom}</span>
            <span className="name text-5xl md:text-6xl" style={{ color: color.glow }}>&</span>
            <span className="name block">{weddingData.couple.bride}</span>
          </h1>
        </div>

        {/* Tagline */}
        <div ref={taglineRef} className="mb-12 px-4">
          <p className="text-xl md:text-2xl font-light italic font-sans" style={{ color: `rgba(${color.headingRgb},0.55)` }}>
            {weddingData.couple.tagline}
          </p>
        </div>

        {/* Date badge */}
        <style>{`
          @keyframes gradientShift {
            0%   { background-position: 0% 50%; }
            50%  { background-position: 100% 50%; }
            100% { background-position: 0% 50%; }
          }
          .wedding-badge .badge-shimmer {
            transform: translateX(-100%);
            transition: transform 0.65s ease;
          }
          .wedding-badge:hover .badge-shimmer {
            transform: translateX(100%);
          }
          .wedding-badge .badge-glow-ring {
            opacity: 0;
            transition: opacity 0.4s ease;
          }
          .wedding-badge:hover .badge-glow-ring {
            opacity: 1;
          }
          .wedding-badge {
            transition: box-shadow 0.4s ease, border-color 0.4s ease;
          }
          .wedding-badge:hover {
            box-shadow: 0 0 40px rgba(${color.glowRgb},0.3), 0 0 16px rgba(${color.glowRgb},0.15);
            border-color: transparent !important;
          }
        `}</style>

        <div
          ref={dateRef}
          className="wedding-badge inline-block px-8 py-4 rounded-full"
          style={{
            border: `1px solid rgba(${color.glowRgb},0.35)`,
            background: `linear-gradient(135deg, rgba(${color.overlayRgb},0.95) 0%, rgba(${color.secondaryRgb},0.9) 100%)`,
            position: 'relative',
            overflow: 'hidden',
            cursor: 'default',
          }}
        >
          {/* Animated gradient border ring */}
          <span
            className="badge-glow-ring"
            style={{
              position: 'absolute',
              inset: '-1px',
              borderRadius: 'inherit',
              background: `linear-gradient(135deg, ${color.primary}, ${color.tertiary}, ${color.glow}, ${color.primary})`,
              backgroundSize: '300% 300%',
              animation: 'gradientShift 3s ease infinite',
              zIndex: 0,
            }}
          />

          {/* Dark fill mask */}
          <span
            style={{
              position: 'absolute',
              inset: '1px',
              borderRadius: 'inherit',
              background: `linear-gradient(135deg, rgba(${color.overlayRgb},0.97), rgba(${color.secondaryRgb},0.94))`,
              zIndex: 1,
            }}
          />

          {/* Shimmer sweep */}
          <span
            className="badge-shimmer"
            style={{
              position: 'absolute',
              inset: 0,
              background: `linear-gradient(105deg, transparent 30%, rgba(${color.glowRgb},0.1) 50%, transparent 70%)`,
              pointerEvents: 'none',
              borderRadius: 'inherit',
              zIndex: 2,
            }}
          />

          <p className="text-xs tracking-[0.3em] uppercase mb-2 relative font-light" style={{ color: color.primary, zIndex: 3 }}>
            Wedding Day
          </p>
          <p className="text-2xl font-serif relative" style={{ color: color.heading, zIndex: 3 }}>
            {formattedDate}
          </p>
        </div>

        {/* Decorative bottom */}
        <div className="mt-12 flex items-center justify-center gap-4">
          <div className="w-12 h-px" style={{ background: `linear-gradient(to right, transparent, ${color.glow})`, opacity: 0.5 }} />
          <div className="text-2xl font-serif" style={{ color: color.glow }}>✦</div>
          <div className="w-12 h-px" style={{ background: `linear-gradient(to left, transparent, ${color.glow})`, opacity: 0.5 }} />
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: color.glow, opacity: 0.6 }}>
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </div>
    </section>
  )
}