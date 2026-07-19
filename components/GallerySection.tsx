'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, useCallback } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import { weddingData } from '@/data/weddingData'
import { X, ChevronLeft, ChevronRight } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const { color } = weddingData

const PHOTOS = weddingData.gallery
const AUTOPLAY_MS = 3000

type GalleryItem = (typeof PHOTOS)[number]
const isVideoItem = (item: GalleryItem) => item.type === 'video'

// Split once at module level — stable references
const MOBILE_VIDEOS = PHOTOS.filter(isVideoItem)
const MOBILE_PHOTOS = PHOTOS.filter((item) => !isVideoItem(item))

export function GallerySection() {
  const titleRef     = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  // Lightbox (uses original PHOTOS index)
  const [selectedImage, setSelectedImage] = useState<number | null>(null)

  // Mobile carousel — photo-only, so index maps into MOBILE_PHOTOS
  const [activeIndex, setActiveIndex]     = useState(0)
  const [isDragging, setIsDragging]       = useState(false)
  const dragStartX  = useRef(0)
  const dragDeltaX  = useRef(0)
  const autoplayRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const trackRef    = useRef<HTMLDivElement>(null)

  // ── Desktop scroll animations ─────────────────────────────────────────
  useEffect(() => {
    gsap.fromTo(
      titleRef.current,
      { y: 40, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: titleRef.current, start: 'top 88%', toggleActions: 'play none none none' },
      }
    )
    const items = containerRef.current?.querySelectorAll('.gallery-item')
    if (!items) return
    items.forEach((item, index) => {
      gsap.fromTo(
        item,
        { y: 50, opacity: 0, scale: 0.96 },
        {
          y: 0, opacity: 1, scale: 1, duration: 0.8,
          delay: (index % 3) * 0.1,
          ease: 'power3.out',
          scrollTrigger: { trigger: item, start: 'top 86%', toggleActions: 'play none none none' },
        }
      )
    })
    return () => { ScrollTrigger.getAll().forEach((t) => t.kill()) }
  }, [])

  // ── Lightbox keyboard nav ─────────────────────────────────────────────
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (selectedImage === null) return
      if (e.key === 'Escape')      setSelectedImage(null)
      if (e.key === 'ArrowLeft')   setSelectedImage(selectedImage === 0 ? PHOTOS.length - 1 : selectedImage - 1)
      if (e.key === 'ArrowRight')  setSelectedImage(selectedImage === PHOTOS.length - 1 ? 0 : selectedImage + 1)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [selectedImage])

  const goPrev = () => setSelectedImage((p) => p === null ? 0 : p === 0 ? PHOTOS.length - 1 : p - 1)
  const goNext = () => setSelectedImage((p) => p === null ? 0 : p === PHOTOS.length - 1 ? 0 : p + 1)

  // ── Mobile carousel helpers (photos only) ────────────────────────────
  const goTo = useCallback((idx: number) => {
    setActiveIndex((idx + MOBILE_PHOTOS.length) % MOBILE_PHOTOS.length)
  }, [])

  const resetAutoplay = useCallback(() => {
    if (autoplayRef.current) clearInterval(autoplayRef.current)
    autoplayRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % MOBILE_PHOTOS.length)
    }, AUTOPLAY_MS)
  }, [])

  useEffect(() => {
    resetAutoplay()
    return () => { if (autoplayRef.current) clearInterval(autoplayRef.current) }
  }, [resetAutoplay])

  const onDragStart = (clientX: number) => {
    setIsDragging(true)
    dragStartX.current = clientX
    dragDeltaX.current = 0
    if (autoplayRef.current) clearInterval(autoplayRef.current)
  }
  const onDragMove = (clientX: number) => {
    if (!isDragging) return
    dragDeltaX.current = clientX - dragStartX.current
  }
  const onDragEnd = () => {
    if (!isDragging) return
    setIsDragging(false)
    const threshold = 50
    if (dragDeltaX.current < -threshold)      goTo(activeIndex + 1)
    else if (dragDeltaX.current > threshold)  goTo(activeIndex - 1)
    resetAutoplay()
  }

  return (
    <section className="py-20 md:py-28 px-4 relative overflow-hidden">
      {/* Grain */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px',
          opacity: 0.4,
        }}
      />
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full pointer-events-none" style={{ background: `radial-gradient(circle, rgba(${color.glowRgb},0.06) 0%, transparent 70%)` }} />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full pointer-events-none" style={{ background: `radial-gradient(circle, rgba(${color.glowRgb},0.05) 0%, transparent 70%)` }} />

      <div className="max-w-6xl mx-auto relative">

        {/* Title */}
        <div ref={titleRef} className="text-center mb-14 md:mb-16">
          <p className="text-xs tracking-[0.4em] uppercase mb-5 font-light" style={{ color: color.primary }}>
            Photo Gallery
          </p>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6"
            style={{ color: color.heading, textShadow: `0 2px 24px rgba(${color.glowRgb},0.15)` }}
          >
            Our Pre-Wedding Shoot
          </h2>
          <div className="mx-auto" style={{ width: '80px', height: '1px', background: `linear-gradient(to right, transparent, ${color.glow}, transparent)` }} />
        </div>

        {/* ── DESKTOP: masonry-style grid (unchanged) ── */}
        <div ref={containerRef} className="hidden sm:grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
          {PHOTOS.map((image, index) => (
            <div
              key={image.id}
              className="gallery-item group cursor-pointer relative overflow-hidden rounded-2xl"
              style={{
                border: `1px solid rgba(${color.glowRgb},0.15)`,
                boxShadow: '0 4px 24px rgba(0,0,0,0.4)',
                transition: 'border-color 0.4s ease, box-shadow 0.4s ease, transform 0.4s ease',
              }}
              onClick={() => setSelectedImage(index)}
              onMouseEnter={(e) => {
                const el = e.currentTarget
                el.style.borderColor = `rgba(${color.glowRgb},0.38)`
                el.style.boxShadow = `0 8px 40px rgba(0,0,0,0.5), 0 0 20px rgba(${color.glowRgb},0.1)`
                el.style.transform = 'translateY(-4px)'
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget
                el.style.borderColor = `rgba(${color.glowRgb},0.15)`
                el.style.boxShadow = '0 4px 24px rgba(0,0,0,0.4)'
                el.style.transform = 'translateY(0)'
              }}
            >
              <div className="relative w-full h-64 overflow-hidden" style={{ background: `linear-gradient(135deg, rgba(${color.overlayRgb},0.95), rgba(${color.secondaryRgb},0.98))` }}>
                {isVideoItem(image) ? (
                  <video
                    src={image.src}
                    poster={image.poster}
                    className="w-full h-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                    preload="metadata"
                  />
                ) : (
                  <Image
                    src={image.src}
                    alt={image.alt}
                    fill
                    className="object-cover"
                    sizes="(min-width: 768px) 33vw, 50vw"
                    style={{ transition: 'transform 0.6s ease' }}
                  />
                )}
                <div className="absolute inset-0" style={{ background: `linear-gradient(to top, rgba(${color.overlayRgb},0.7) 0%, rgba(0,0,0,0.1) 60%, transparent 100%)` }} />
                <div className="absolute bottom-0 left-0 right-0 px-4 pb-4">
                  <p className="text-xs tracking-[0.25em] uppercase font-light mb-0.5" style={{ color: color.primary }}>
                    {String(index + 1).padStart(2, '0')}
                  </p>
                  <p className="text-sm font-serif font-medium" style={{ color: color.heading }}>{image.alt}</p>
                </div>
                <div
                  className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100"
                  style={{ background: `rgba(${color.overlayRgb},0.45)`, transition: 'opacity 0.3s ease' }}
                >
                  <span
                    className="px-5 py-2.5 rounded-xl text-xs tracking-widest uppercase font-semibold"
                    style={{
                      background: `linear-gradient(135deg, rgba(${color.glowRgb},0.18), rgba(${color.glowRgb},0.08))`,
                      border: `1px solid rgba(${color.glowRgb},0.4)`,
                      color: color.glow,
                    }}
                  >
                    {isVideoItem(image) ? 'Play' : 'View'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* ── MOBILE ONLY ── */}
        <div className="sm:hidden space-y-8">

          {/* 1. Video box(es) — rendered first, one per video item */}
          {MOBILE_VIDEOS.map((video) => {
            const originalIndex = PHOTOS.findIndex((p) => p.id === video.id)
            return (
              <div key={video.id}>
                <p className="text-xs tracking-[0.3em] uppercase font-light mb-3 px-1" style={{ color: color.primary }}>
                  Video
                </p>
                <div
                  className="relative w-full overflow-hidden rounded-2xl"
                  style={{
                    border: `1px solid rgba(${color.glowRgb},0.25)`,
                    boxShadow: `0 8px 40px rgba(0,0,0,0.55), 0 0 20px rgba(${color.glowRgb},0.06)`,
                  }}
                >
                  {/* Top shimmer */}
                  <div
                    className="absolute top-0 left-0 right-0 z-10 pointer-events-none"
                    style={{ height: '2px', background: `linear-gradient(to right, transparent, rgba(${color.glowRgb},0.7), transparent)` }}
                  />
                  <video
                    src={video.src}
                    poster={video.poster}
                    className="w-full block"
                    style={{ maxHeight: '75vw', objectFit: 'cover' }}
                    // controls
                    playsInline
                    preload="metadata"
                  />
                  {/* Caption + expand button */}
                  <div
                    className="flex items-center justify-between px-4 py-3"
                    style={{
                      background: `linear-gradient(135deg, rgba(${color.overlayRgb},0.97), rgba(${color.secondaryRgb},0.98))`,
                      borderTop: `1px solid rgba(${color.glowRgb},0.12)`,
                    }}
                  >
                    <div>
                      <p className="text-xs tracking-[0.2em] uppercase font-light mb-0.5" style={{ color: color.primary }}>
                        {String(originalIndex + 1).padStart(2, '0')}
                      </p>
                      <p className="text-sm font-serif font-medium" style={{ color: color.heading }}>{video.alt}</p>
                    </div>
                    <button
                      onClick={() => setSelectedImage(originalIndex)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs tracking-widest uppercase font-semibold"
                      style={{
                        background: `rgba(${color.glowRgb},0.1)`,
                        border: `1px solid rgba(${color.glowRgb},0.3)`,
                        color: color.glow,
                      }}
                    >
                      <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M1 1h4M1 1v4M11 1H7M11 1v4M1 11h4M1 11V7M11 11H7M11 11V7" stroke={color.glow} strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                      Expand
                    </button>
                  </div>
                </div>
              </div>
            )
          })}

          {/* 2. Photo-only carousel */}
          {MOBILE_PHOTOS.length > 0 && (
            <div>
              <p className="text-xs tracking-[0.3em] uppercase font-light mb-3 px-1" style={{ color: color.primary }}>
                Photos
              </p>

              {/* Track */}
              <div
                className="relative overflow-hidden rounded-2xl"
                style={{
                  border: `1px solid rgba(${color.glowRgb},0.2)`,
                  boxShadow: '0 8px 40px rgba(0,0,0,0.5)',
                  touchAction: 'pan-y',
                }}
                ref={trackRef}
                onMouseDown={(e) => onDragStart(e.clientX)}
                onMouseMove={(e) => onDragMove(e.clientX)}
                onMouseUp={onDragEnd}
                onMouseLeave={onDragEnd}
                onTouchStart={(e) => onDragStart(e.touches[0].clientX)}
                onTouchMove={(e) => onDragMove(e.touches[0].clientX)}
                onTouchEnd={onDragEnd}
              >
                <div
                  style={{
                    display: 'flex',
                    transition: isDragging ? 'none' : 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                    transform: `translateX(-${activeIndex * 100}%)`,
                    willChange: 'transform',
                  }}
                >
                  {MOBILE_PHOTOS.map((image, index) => {
                    const originalIndex = PHOTOS.findIndex((p) => p.id === image.id)
                    return (
                      <div
                        key={image.id}
                        style={{ flex: '0 0 100%', position: 'relative', height: '72vw', maxHeight: '380px' }}
                        onClick={() => { if (Math.abs(dragDeltaX.current) < 5) setSelectedImage(originalIndex) }}
                      >
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          className="object-cover select-none"
                          sizes="100vw"
                          draggable={false}
                        />
                        <div className="absolute inset-0" style={{ background: `linear-gradient(to top, rgba(${color.overlayRgb},0.85) 0%, rgba(0,0,0,0.08) 55%, transparent 100%)` }} />
                        <div className="absolute bottom-0 left-0 right-0 px-5 pb-5">
                          <p className="text-xs tracking-[0.25em] uppercase font-light mb-1" style={{ color: color.primary }}>
                            {String(index + 1).padStart(2, '0')} / {String(MOBILE_PHOTOS.length).padStart(2, '0')}
                          </p>
                          <p className="text-base font-serif font-medium" style={{ color: color.heading }}>{image.alt}</p>
                        </div>
                        {/* Shimmer on active */}
                        <div
                          className="absolute top-0 left-0 right-0"
                          style={{
                            height: '2px',
                            background: `linear-gradient(to right, transparent, rgba(${color.glowRgb},0.7), transparent)`,
                            opacity: index === activeIndex ? 1 : 0,
                            transition: 'opacity 0.4s ease',
                          }}
                        />
                      </div>
                    )
                  })}
                </div>

                {/* Arrows */}
                <button
                  className="absolute left-3 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-9 h-9 rounded-full"
                  style={{ background: `rgba(${color.overlayRgb},0.6)`, border: `1px solid rgba(${color.glowRgb},0.3)`, color: color.glow, backdropFilter: 'blur(6px)' }}
                  onClick={(e) => { e.stopPropagation(); goTo(activeIndex - 1); resetAutoplay() }}
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-10 flex items-center justify-center w-9 h-9 rounded-full"
                  style={{ background: `rgba(${color.overlayRgb},0.6)`, border: `1px solid rgba(${color.glowRgb},0.3)`, color: color.glow, backdropFilter: 'blur(6px)' }}
                  onClick={(e) => { e.stopPropagation(); goTo(activeIndex + 1); resetAutoplay() }}
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {/* Dots */}
              <div className="flex items-center justify-center gap-1.5 mt-5 flex-wrap px-4">
                {MOBILE_PHOTOS.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => { goTo(i); resetAutoplay() }}
                    style={{
                      width: i === activeIndex ? '20px' : '6px',
                      height: '6px',
                      borderRadius: '3px',
                      background: i === activeIndex ? color.glow : `rgba(${color.glowRgb},0.28)`,
                      border: 'none',
                      padding: 0,
                      cursor: 'pointer',
                      transition: 'width 0.3s ease, background 0.3s ease',
                    }}
                  />
                ))}
              </div>

              {/* Progress bar */}
              <div className="mt-3 mx-auto" style={{ width: '120px', height: '1px', background: `rgba(${color.glowRgb},0.15)`, borderRadius: '1px', overflow: 'hidden' }}>
                <div
                  style={{
                    height: '100%',
                    background: `linear-gradient(to right, ${color.primary}, ${color.glow})`,
                    width: `${((activeIndex + 1) / MOBILE_PHOTOS.length) * 100}%`,
                    transition: 'width 0.4s ease',
                  }}
                />
              </div>
            </div>
          )}

        </div>
        {/* ── END MOBILE ── */}

      </div>

      {/* ── Lightbox (shared desktop + mobile) ── */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ background: `rgba(${color.overlayRgb},0.92)`, backdropFilter: 'blur(12px)' }}
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl"
            style={{
              background: `linear-gradient(135deg, rgba(${color.overlayRgb},0.98), rgba(${color.secondaryRgb},0.99))`,
              border: `1px solid rgba(${color.glowRgb},0.22)`,
              boxShadow: `0 24px 80px rgba(0,0,0,0.8), 0 0 40px rgba(${color.glowRgb},0.08)`,
              maxHeight: '90vh',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 z-20 flex items-center justify-center w-9 h-9 rounded-full"
              style={{ background: `rgba(${color.glowRgb},0.12)`, border: `1px solid rgba(${color.glowRgb},0.3)`, color: color.glow }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = `rgba(${color.glowRgb},0.22)` }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = `rgba(${color.glowRgb},0.12)` }}
            >
              <X className="w-4 h-4" />
            </button>

            <div className="relative w-full" style={{ height: 'clamp(260px, 60vh, 560px)', background: color.overlay }}>
              {isVideoItem(PHOTOS[selectedImage]) ? (
                <video
                  src={PHOTOS[selectedImage].src}
                  poster={PHOTOS[selectedImage].poster}
                  className="w-full h-full object-contain"
                  controls
                  autoPlay
                  muted
                  loop
                  playsInline
                  preload="metadata"
                />
              ) : (
                <Image
                  src={PHOTOS[selectedImage].src}
                  alt={PHOTOS[selectedImage].alt}
                  fill
                  className="object-contain"
                  sizes="(min-width: 1024px) 60vw, 95vw"
                  priority
                />
              )}
            </div>

            <div
              className="flex items-center justify-between px-5 py-4"
              style={{ borderTop: `1px solid rgba(${color.glowRgb},0.12)` }}
            >
              <div>
                <p className="text-xs tracking-[0.2em] uppercase font-light mb-1" style={{ color: color.primary }}>
                  {String(selectedImage + 1).padStart(2, '0')} / {String(PHOTOS.length).padStart(2, '0')}
                </p>
                <p className="text-base md:text-lg font-serif" style={{ color: color.heading }}>
                  {PHOTOS[selectedImage].alt}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {[{ fn: goPrev, Icon: ChevronLeft }, { fn: goNext, Icon: ChevronRight }].map(({ fn, Icon }, i) => (
                  <button
                    key={i}
                    onClick={fn}
                    className="flex items-center justify-center w-9 h-9 rounded-xl"
                    style={{ background: `rgba(${color.glowRgb},0.1)`, border: `1px solid rgba(${color.glowRgb},0.25)`, color: color.glow, transition: 'background 0.2s ease, border-color 0.2s ease' }}
                    onMouseEnter={(e) => { const el = e.currentTarget; el.style.background = `rgba(${color.glowRgb},0.2)`; el.style.borderColor = `rgba(${color.glowRgb},0.5)` }}
                    onMouseLeave={(e) => { const el = e.currentTarget; el.style.background = `rgba(${color.glowRgb},0.1)`; el.style.borderColor = `rgba(${color.glowRgb},0.25)` }}
                  >
                    <Icon className="w-4 h-4" />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}