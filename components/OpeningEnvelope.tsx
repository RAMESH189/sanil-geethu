'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { weddingData } from '@/data/weddingData'

interface OpeningEnvelopeProps {
  onComplete: () => void
}

const { color } = weddingData

const PHOTOS = weddingData.gallery.filter((item) => item.type !== 'video')
const STRIP  = [...PHOTOS, ...PHOTOS, ...PHOTOS]

// ── Desktop carousel geometry ─────────────────────────────────────────────
const CARD_W  = 150
const CARD_H  = 104
const GUTTER  = 18
const count   = PHOTOS.length
const radius  = Math.ceil(((CARD_W + GUTTER) * count) / (2 * Math.PI))

// Mobile strip: translate exactly one page for seamless loop
const stripItemW  = CARD_W + 10
const stripPagePx = stripItemW * count

export function OpeningEnvelope({ onComplete }: OpeningEnvelopeProps) {
  const containerRef        = useRef<HTMLDivElement>(null)
  const envelopeRef         = useRef<HTMLDivElement>(null)
  const cardRef             = useRef<HTMLDivElement>(null)
  const flapsRef            = useRef<HTMLDivElement>(null)
  const carouselRef         = useRef<HTMLDivElement>(null)
  const mobileStripsRef     = useRef<HTMLDivElement>(null)
  const [isOpened, setIsOpened] = useState(false)

  useEffect(() => {
    const tl = gsap.timeline()
    tl.fromTo(
      envelopeRef.current,
      { y: 80, opacity: 0, scale: 0.92 },
      { y: 0, opacity: 1, scale: 1, duration: 1.6, ease: 'power3.out' }
    )
    tl.to(
      envelopeRef.current,
      { y: -14, duration: 2.2, ease: 'sine.inOut', repeat: -1, yoyo: true },
      1
    )
  }, [])

  const handleEnvelopeClick = () => {
    if (isOpened) return
    setIsOpened(true)

    const tl = gsap.timeline()
    gsap.killTweensOf(envelopeRef.current)

    tl.to(envelopeRef.current, { y: -10, duration: 0.2, ease: 'power1.out' })
    tl.to(
      flapsRef.current?.querySelector('.flap-top') || null,
      { rotationX: 180, transformOrigin: 'bottom center', duration: 0.85, ease: 'back.out(1.2)' },
      0.15
    )
    tl.to(
      flapsRef.current?.querySelector('.flap-bottom') || null,
      { rotationX: -180, transformOrigin: 'top center', duration: 0.85, ease: 'back.out(1.2)' },
      0.15
    )
    tl.fromTo(
      cardRef.current,
      { y: 0, opacity: 0, scale: 0.94 },
      { y: -150, opacity: 1, scale: 1, duration: 1.1, ease: 'power3.out' },
      0.5
    )
    tl.to(envelopeRef.current,    { opacity: 0, scale: 0.82, y: 40, duration: 0.6, ease: 'power2.in' }, 1.2)
    tl.to(carouselRef.current,    { opacity: 0, duration: 0.4, ease: 'power2.in' }, 1.35)
    tl.to(mobileStripsRef.current,{ opacity: 0, duration: 0.4, ease: 'power2.in' }, 1.35)
    tl.to(containerRef.current,   { opacity: 0, duration: 0.5, ease: 'power2.in', onComplete: () => onComplete() }, 1.65)
  }

  const Strip = ({ dir }: { dir: 'left' | 'right' }) => (
    <div
      style={{
        display: 'flex',
        gap: '10px',
        width: 'max-content',
        animation: `mobileStrip${dir === 'left' ? 'Left' : 'Right'} ${count * 1.6}s linear infinite`,
      }}
    >
      {STRIP.map((photo, i) => (
        <div
          key={`${dir}-${i}`}
          style={{
            flexShrink: 0,
            width: `${CARD_W}px`,
            height: `${CARD_H}px`,
            borderRadius: '10px',
            overflow: 'hidden',
            border: `1px solid rgba(${color.glowRgb},0.2)`,
            boxShadow: '0 4px 16px rgba(0,0,0,0.5)',
            opacity: 0.58,
            position: 'relative',
          }}
        >
          <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(135deg, rgba(${color.glowRgb},0.07) 0%, transparent 60%)`, zIndex: 1 }} />
          <Image src={photo.src} alt={photo.alt} fill className="object-cover" sizes={`${CARD_W}px`} />
        </div>
      ))}
    </div>
  )

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 flex flex-col items-center justify-center"
      style={{ background: `linear-gradient(160deg, ${color.overlay} 0%, ${color.secondary} 50%, ${color.overlay} 100%)`, zIndex: 100 }}
    >
      {/* Grain */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px',
          opacity: 0.4,
        }}
      />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full pointer-events-none"
           style={{ background: `radial-gradient(circle, rgba(${color.glowRgb},0.07) 0%, transparent 70%)` }} />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 rounded-full pointer-events-none"
           style={{ background: `radial-gradient(circle, rgba(${color.glowRgb},0.05) 0%, transparent 70%)` }} />

      {/* ── DESKTOP: 3D circular carousel ── */}
      <div
        ref={carouselRef}
        className="absolute inset-0 hidden md:flex items-center justify-center pointer-events-none"
        style={{ perspective: `${radius * 2.2}px`, perspectiveOrigin: '50% 50%' }}
      >
        <div
          style={{
            width: '1px',
            height: '1px',
            transformStyle: 'preserve-3d',
            animation: 'carouselSpin 40s linear infinite',
          }}
        >
          {PHOTOS.map((photo, i) => {
            const angle = (360 / count) * i
            return (
              <div
                key={photo.id}
                style={{
                  position: 'absolute',
                  width: `${CARD_W}px`,
                  height: `${CARD_H}px`,
                  top: `${-CARD_H / 2}px`,
                  left: `${-CARD_W / 2}px`,
                  transform: `rotateY(${angle}deg) translateZ(${radius}px)`,
                  borderRadius: '10px',
                  overflow: 'hidden',
                  border: `1px solid rgba(${color.glowRgb},0.22)`,
                  boxShadow: `0 8px 32px rgba(0,0,0,0.55), 0 0 12px rgba(${color.glowRgb},0.08)`,
                  opacity: 0.65,
                }}
              >
                <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(135deg, rgba(${color.glowRgb},0.06) 0%, transparent 60%)`, zIndex: 1, pointerEvents: 'none' }} />
                <Image src={photo.src} alt={photo.alt} fill className="object-cover" sizes={`${CARD_W}px`} />
              </div>
            )
          })}
        </div>
      </div>

      {/* Desktop radial vignette */}
      <div
        className="absolute inset-0 hidden md:block pointer-events-none"
        style={{ background: `radial-gradient(ellipse at center, transparent 28%, rgba(${color.overlayRgb},0.72) 60%, rgba(${color.overlayRgb},0.95) 100%)` }}
      />

      {/* ── MOBILE: two strips pinned top + bottom, no layout overflow ── */}
      <div
        ref={mobileStripsRef}
        className="md:hidden absolute inset-0 pointer-events-none"
      >
        {/* ── Top strip ── */}
        <div
          style={{
            position: 'absolute',
            top: '10%',
            left: 0,
            right: 0,
            height: `${CARD_H}px`,
            overflow: 'hidden',
          }}
        >
          {/* Edge fades */}
          <div style={{ position: 'absolute', inset: 0, zIndex: 2, background: `linear-gradient(to right, rgba(${color.overlayRgb},0.95) 0%, transparent 14%, transparent 86%, rgba(${color.overlayRgb},0.95) 100%)` }} />
          <Strip dir="left" />
        </div>

        {/* ── Bottom strip ── */}
        <div
          style={{
            position: 'absolute',
            bottom: '10%',
            left: 0,
            right: 0,
            height: `${CARD_H}px`,
            overflow: 'hidden',
          }}
        >
          <div style={{ position: 'absolute', inset: 0, zIndex: 2, background: `linear-gradient(to right, rgba(${color.overlayRgb},0.95) 0%, transparent 14%, transparent 86%, rgba(${color.overlayRgb},0.95) 100%)` }} />
          <Strip dir="right" />
        </div>
      </div>

      {/* Mobile: fade strips toward the centre so envelope stays legible */}
      <div
        className="md:hidden absolute inset-0 pointer-events-none"
        style={{
          background: `linear-gradient(to bottom, rgba(${color.overlayRgb},0.1) 0%, rgba(${color.overlayRgb},0.72) 22%, transparent 40%, transparent 60%, rgba(${color.overlayRgb},0.72) 78%, rgba(${color.overlayRgb},0.1) 100%)`,
        }}
      />

      {/* Top label */}
      <p className="relative z-10 text-xs tracking-[0.4em] uppercase font-light mb-10 md:mb-14" style={{ color: color.primary }}>
        You are invited
      </p>

      {/* Envelope */}
      <div className="relative z-10 cursor-pointer" style={{ overflow: 'visible' }} onClick={handleEnvelopeClick}>
        <div
          ref={envelopeRef}
          className="relative rounded-2xl"
          style={{
            width: 'clamp(280px, 80vw, 360px)',
            height: 'clamp(196px, 56vw, 252px)',
            perspective: '1200px',
            overflow: 'visible',
          }}
        >
          {/* Body */}
          <div
            className="absolute inset-0 rounded-2xl"
            style={{
              background: `linear-gradient(135deg, rgba(${color.overlayRgb},0.98) 0%, rgba(${color.secondaryRgb},1) 100%)`,
              border: `1px solid rgba(${color.glowRgb},0.25)`,
              boxShadow: `0 24px 64px rgba(0,0,0,0.6), 0 0 40px rgba(${color.glowRgb},0.08)`,
              overflow: 'hidden',
            }}
          >
            <div className="absolute inset-0 opacity-5">
              <svg className="w-full h-full" preserveAspectRatio="none">
                <defs>
                  <pattern id="diag" patternUnits="userSpaceOnUse" width="32" height="32">
                    <line x1="0" y1="0" x2="32" y2="32" stroke={color.glow} strokeWidth="0.8" />
                    <line x1="32" y1="0" x2="0" y2="32" stroke={color.glow} strokeWidth="0.8" />
                  </pattern>
                </defs>
                <rect width="100%" height="100%" fill="url(#diag)" />
              </svg>
            </div>
          </div>

          {/* Card */}
          <div
            ref={cardRef}
            className="absolute rounded-xl flex flex-col items-center justify-center"
            style={{
              top: '8px', left: '8px', right: '8px', bottom: '8px',
              zIndex: 10, opacity: 0, overflow: 'hidden',
              background: `linear-gradient(150deg, rgba(${color.secondaryRgb},1) 0%, rgba(${color.overlayRgb},1) 100%)`,
              border: `1px solid rgba(${color.glowRgb},0.4)`,
              boxShadow: `0 8px 40px rgba(0,0,0,0.7), inset 0 0 50px rgba(${color.glowRgb},0.07)`,
            }}
          >
            <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse at 50% 55%, rgba(${color.glowRgb},0.15) 0%, transparent 60%)` }} />
            <div className="absolute top-0 left-0 right-0" style={{ height: '2px', background: `linear-gradient(to right, transparent, rgba(${color.glowRgb},0.55), transparent)` }} />
            <div className="text-center px-6 relative z-10">
              <div className="flex items-center justify-center gap-3 mb-5">
                <div className="h-px w-10" style={{ background: `linear-gradient(to right, transparent, ${color.glow})` }} />
                <span className="font-serif" style={{ color: color.glow, fontSize: '1rem' }}>✦</span>
                <div className="h-px w-10" style={{ background: `linear-gradient(to left, transparent, ${color.glow})` }} />
              </div>
              <p className="text-xs tracking-[0.28em] uppercase font-light mb-4" style={{ color: color.primary, lineHeight: 1.9 }}>
                We request the honour<br />of your presence
              </p>
              <p className="text-xl md:text-2xl font-serif font-bold" style={{ color: color.heading, textShadow: `0 0 24px rgba(${color.glowRgb},0.45)` }}>
                Open your invitation
              </p>
            </div>
          </div>

          {/* Flaps */}
          <div ref={flapsRef} className="absolute inset-0" style={{ perspective: '1200px' }}>
            <div
              className="flap-top absolute top-0 left-0 w-full"
              style={{
                height: '50%', transformStyle: 'preserve-3d', transformOrigin: 'bottom center', zIndex: 4,
                background: `linear-gradient(180deg, rgba(${color.secondaryRgb},0.99) 0%, rgba(${color.overlayRgb},0.98) 100%)`,
                borderRadius: '16px 16px 0 0',
                border: `1px solid rgba(${color.glowRgb},0.25)`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}
            >
              <span className="font-serif text-3xl" style={{ color: `rgba(${color.glowRgb},0.5)` }}>✉</span>
            </div>
            <div
              className="flap-bottom absolute bottom-0 left-0 w-full"
              style={{
                height: '50%', transformStyle: 'preserve-3d', transformOrigin: 'top center', zIndex: 4,
                background: `linear-gradient(0deg, rgba(${color.secondaryRgb},0.99) 0%, rgba(${color.overlayRgb},0.98) 100%)`,
                borderRadius: '0 0 16px 16px',
                border: `1px solid rgba(${color.glowRgb},0.25)`,
              }}
            />
          </div>

          {/* Wax seal */}
          <div
            className="absolute -bottom-4 -right-4 w-11 h-11 rounded-full flex items-center justify-center text-base font-serif z-20"
            style={{
              background: `radial-gradient(circle, ${color.tertiary}, ${color.primary})`,
              border: `2px solid rgba(${color.glowRgb},0.4)`,
              boxShadow: `0 4px 16px rgba(0,0,0,0.5), 0 0 12px rgba(${color.glowRgb},0.3)`,
              color: color.overlay,
            }}
          >
            ✦
          </div>
        </div>
      </div>

      {/* Hint */}
      <p
        className="relative z-10 text-xs tracking-[0.25em] uppercase font-light mt-10 md:mt-14"
        style={{ color: `rgba(${color.headingRgb})`, animation: 'subtlePulse 2s ease-in-out infinite' }}
      >
        Tap to open
      </p>

      <style>{`
        @keyframes subtlePulse {
          0%, 100% { opacity: 0.4; }
          50%       { opacity: 0.75; }
        }
        @keyframes carouselSpin {
          from { transform: rotateY(0deg); }
          to   { transform: rotateY(360deg); }
        }
        @keyframes mobileStripLeft {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-${stripPagePx}px); }
        }
        @keyframes mobileStripRight {
          0%   { transform: translateX(-${stripPagePx}px); }
          100% { transform: translateX(0); }
        }
      `}</style>
    </div>
  )
}