'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import { weddingData } from '@/data/weddingData'
import { MapPin } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

gsap.registerPlugin(ScrollTrigger)

const { color } = weddingData

export function VenueSection() {
  const titleRef = useRef<HTMLDivElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    gsap.fromTo(
      titleRef.current,
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: titleRef.current,
          start: 'top 88%',
          toggleActions: 'play none none none',
        },
      }
    )

    const imageEls = document.querySelectorAll<HTMLElement>('.venue-image')
    imageEls.forEach((el) => {
      gsap.fromTo(
        el,
        { clipPath: 'polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)', opacity: 0 },
        {
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
          opacity: 1,
          duration: 1.3,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 78%',
            toggleActions: 'play none none none',
          },
        }
      )
    })

    gsap.fromTo(
      contentRef.current?.querySelectorAll('.content-item') || [],
      { y: 40, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: contentRef.current,
          start: 'top 78%',
          toggleActions: 'play none none none',
        },
      }
    )

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return (
    <section
      className="py-20 md:py-28 px-4 relative overflow-hidden"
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
      <div className="absolute top-0 left-1/3 w-96 h-96 rounded-full pointer-events-none" style={{ background: `radial-gradient(circle, rgba(${color.glowRgb},0.06) 0%, transparent 70%)` }} />
      <div className="absolute bottom-0 right-1/3 w-96 h-96 rounded-full pointer-events-none" style={{ background: `radial-gradient(circle, rgba(${color.glowRgb},0.05) 0%, transparent 70%)` }} />

      <div className="max-w-6xl mx-auto relative">

        {/* Title */}
        <div ref={titleRef} className="text-center mb-14 md:mb-16">
          <p className="text-xs tracking-[0.4em] uppercase mb-5 font-light" style={{ color: color.primary }}>
            The Venue
          </p>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6"
            style={{ color: color.heading, textShadow: `0 2px 24px rgba(${color.glowRgb},0.15)` }}
          >
            Where Magic Happens
          </h2>
          <div className="mx-auto" style={{ width: '80px', height: '1px', background: `linear-gradient(to right, transparent, ${color.glow}, transparent)` }} />
        </div>

        {/* Venue cards — stacked on mobile, side-by-side on md+ */}
        <div className="space-y-10 md:space-y-14">
          {weddingData.venues.map((venue, index) => {
            const isReversed = index % 2 !== 0

            return (
              <div
                key={venue.id}
                className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 items-center ${isReversed ? 'md:[direction:rtl]' : ''}`}
              >
                {/* Image placeholder */}
                <div
                  className="venue-image relative rounded-2xl overflow-hidden"
                  style={{
                    height: '280px',
                    border: `1px solid rgba(${color.glowRgb},0.18)`,
                    background: `linear-gradient(135deg, rgba(${color.overlayRgb},0.95), rgba(${color.secondaryRgb},0.98))`,
                    direction: 'ltr',
                  }}
                >
                  {/* Venue image */}
                  {!!venue.image && (
                    <Image
                      src={venue.image}
                      alt={venue.name}
                      fill
                      quality={35}
                      placeholder="blur"
                      blurDataURL="data:image/webp;base64,UklGRlQAAABXRUJQVlA4IEgAAADQAQCdASoIAAUAAUAmJZACdAEO/gHOAAD++SP/5LD/yVj/xWf/tTgAAAA="
                      className="object-cover opacity-80"
                      priority={index === 0}
                    />
                  )}

                  {/* Inner glow overlay */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{ background: `radial-gradient(ellipse at center, rgba(${color.glowRgb},0.06) 0%, transparent 70%)` }}
                  />
                  {/* Corner accents */}
                  <div style={{ position: 'absolute', top: 0, left: 0, width: '48px', height: '48px', background: `linear-gradient(135deg, rgba(${color.glowRgb},0.14), transparent)`, borderRadius: '16px 0 0 0' }} />
                  <div style={{ position: 'absolute', bottom: 0, right: 0, width: '48px', height: '48px', background: `linear-gradient(315deg, rgba(${color.glowRgb},0.1), transparent)`, borderRadius: '0 0 16px 0' }} />

                  {/* Venue label centered */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                    <div className="text-2xl" style={{ color: color.glow, opacity: 0.4 }}>✦</div>
                    <p className="text-xs tracking-[0.3em] uppercase font-light" style={{ color: `rgba(${color.glowRgb},0.35)` }}>
                      {venue.venueType}
                    </p>
                  </div>
                </div>

                {/* Content */}
                <div ref={index === 0 ? contentRef : undefined} className="space-y-6" style={{ direction: 'ltr' }}>
                  {/* Badge */}
                  <div className="content-item inline-flex items-center gap-2 px-3 py-1.5 rounded-full" style={{ background: `${color.whiteBackGround}`, border: `1px solid rgba(${color.glowRgb},0.2)` }}>
                    <span className="text-xs tracking-widest uppercase font-light" style={{ color: color.primary, fontWeight: 600 }}>
                      {venue.venueType}
                    </span>
                  </div>

                  {/* Name */}
                  <div className="content-item">
                    <h3 className="text-2xl md:text-3xl font-serif font-bold mb-3" style={{ color: color.heading }}>
                      {venue.name}
                    </h3>
                    <p className="text-sm md:text-base font-light leading-relaxed" style={{ color: `rgba(${color.headingRgb},0.6)`, lineHeight: 1.75 }}>
                      {venue.description}
                    </p>
                    <div className="content-item inline-flex items-center gap-2 px-3 py-1.5 mt-2 rounded-full" style={{ background: `rgba(${color.glowRgb},0.08)`, border: `1px solid ${color.whiteBackGround}` }}>
                      <span className="text-xs tracking-widest uppercase font-light" style={{ color: color.whiteBackGround }}>
                        {venue.date} - {venue.time}
                      </span>
                    </div>
                  </div>

                  {/* Address row */}
                  {venue.address && (
                    <div className="content-item flex items-start gap-3">
                      <MapPin className="w-4 h-4 mt-0.5 shrink-0" style={{ color: color.primary }} />
                      <p className="text-sm font-light" style={{ color: `rgba(${color.headingRgb},0.5)` }}>
                        {venue.address}
                      </p>
                    </div>
                  )}

                  {/* Divider */}
                  <div className="content-item" style={{ height: '1px', background: `linear-gradient(to right, rgba(${color.glowRgb},0.2), transparent)` }} />

                  {/* CTA */}
                  <div className="content-item">
                    <Link
                      href={venue.location}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="venue-btn group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-xl text-sm font-semibold tracking-widest uppercase cursor-pointer"
                      style={{
                        background: color.primary,
                        border: `1px solid ${color.primary}`,
                        color: color.whiteBackGround,
                        boxShadow: `0 4px 16px rgba(${color.glowRgb},0.35)`,
                        transition: 'background-color 0.35s ease, border-color 0.35s ease, color 0.35s ease, box-shadow 0.35s ease, transform 0.35s ease',
                      }}
                      onMouseEnter={(e) => {
                        const el = e.currentTarget
                        el.style.background = color.whiteBackGround
                        el.style.borderColor = color.primary
                        el.style.color = color.primary
                        el.style.boxShadow = `0 8px 24px rgba(${color.glowRgb},0.3)`
                        el.style.transform = 'translateY(-2px)'
                      }}
                      onMouseLeave={(e) => {
                        const el = e.currentTarget
                        el.style.background = color.primary
                        el.style.borderColor = color.primary
                        el.style.color = color.whiteBackGround
                        el.style.boxShadow = `0 4px 16px rgba(${color.glowRgb},0.35)`
                        el.style.transform = 'translateY(0)'
                      }}
                    >
                      <MapPin className="w-4 h-4" />
                      {`${venue.venueType} Location`}
                      <span
                        className="transition-transform duration-300 group-hover:translate-x-1"
                        style={{ marginLeft: '2px' }}
                      >
                        →
                      </span>
                    </Link>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}