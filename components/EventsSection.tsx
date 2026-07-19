'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import { weddingData } from '@/data/weddingData'
import { MapPin, Calendar, Clock } from 'lucide-react'
import Link from 'next/link'

gsap.registerPlugin(ScrollTrigger)

export function EventsSection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)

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

    const cards = containerRef.current?.querySelectorAll('.event-card')
    if (!cards) return

    cards.forEach((card, index) => {
      gsap.fromTo(
        card,
        { y: 50, opacity: 0, scale: 0.97 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.85,
          delay: index * 0.12,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: card,
            start: 'top 86%',
            toggleActions: 'play none none none',
          },
        }
      )
    })

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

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
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.06) 0%, transparent 70%)' }} />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.05) 0%, transparent 70%)' }} />

      <div className="max-w-6xl mx-auto relative">

        {/* Title */}
        <div ref={titleRef} className="text-center mb-14 md:mb-16">
          <p className="text-xs tracking-[0.4em] uppercase mb-5 font-light" style={{ color: '#c9a84c' }}>
            Wedding Functions
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6" style={{ color: '#f5e9c8', textShadow: '0 2px 24px rgba(212,175,55,0.15)' }}>
            Celebrate With Us
          </h2>
          <div className="mx-auto" style={{ width: '80px', height: '1px', background: 'linear-gradient(to right, transparent, #d4af37, transparent)' }} />
        </div>

        {/* Events grid */}
        <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {weddingData.events.map((event) => (
            <div
              key={event.id}
              className="event-card group relative rounded-2xl overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, rgba(44,30,10,0.95) 0%, rgba(26,18,9,0.98) 100%)',
                border: '1px solid rgba(212,175,55,0.18)',
                boxShadow: '0 4px 24px rgba(0,0,0,0.4), 0 0 0 1px rgba(212,175,55,0.06)',
                transition: 'border-color 0.4s ease, box-shadow 0.4s ease, transform 0.4s ease',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget
                el.style.borderColor = 'rgba(212,175,55,0.38)'
                el.style.boxShadow = '0 8px 40px rgba(0,0,0,0.5), 0 0 24px rgba(212,175,55,0.12)'
                el.style.transform = 'translateY(-4px)'
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget
                el.style.borderColor = 'rgba(212,175,55,0.18)'
                el.style.boxShadow = '0 4px 24px rgba(0,0,0,0.4), 0 0 0 1px rgba(212,175,55,0.06)'
                el.style.transform = 'translateY(0)'
              }}
            >
              {/* Top-left corner accent */}
              <div style={{ position: 'absolute', top: 0, left: 0, width: '50px', height: '50px', background: 'linear-gradient(135deg, rgba(212,175,55,0.1), transparent)', borderRadius: '16px 0 0 0', pointerEvents: 'none' }} />

              {/* Event header */}
              <div
                className="px-6 pt-6 pb-5"
                style={{ borderBottom: '1px solid rgba(212,175,55,0.12)' }}
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="text-xl md:text-2xl font-serif font-bold mb-1" style={{ color: '#f0dfa0' }}>
                      {event.name}
                    </h3>
                    <p className="text-sm font-light" style={{ color: 'rgba(245,233,200,0.5)' }}>
                      {event.description}
                    </p>
                  </div>
                  {/* Gold diamond accent */}
                  <div className="flex-shrink-0 mt-1 text-lg" style={{ color: '#d4af37', opacity: 0.6 }}>✦</div>
                </div>
              </div>

              {/* Event details */}
              <div className="px-6 py-5 space-y-4">
                <DetailRow icon={<Calendar className="w-4 h-4" />} label="Date">
                  {new Date(event.date).toLocaleDateString('en-US', {
                    weekday: 'long',
                    month: 'long',
                    day: 'numeric',
                  })}
                </DetailRow>

                <DetailRow icon={<Clock className="w-4 h-4" />} label="Time">
                  {event.time}
                </DetailRow>

                <DetailRow icon={<MapPin className="w-4 h-4" />} label="Venue">
                  <span style={{ color: '#f0dfa0' }}>{event.venue}</span>
                  {event.address && (
                    <span className="block text-sm mt-0.5" style={{ color: 'rgba(245,233,200,0.45)' }}>
                      {event.address}
                    </span>
                  )}
                </DetailRow>
              </div>

              {/* Divider */}
              <div className="mx-6" style={{ height: '1px', background: 'linear-gradient(to right, transparent, rgba(212,175,55,0.2), transparent)' }} />

              {/* CTA */}
              <div className="px-6 py-5">
                <Link
                  href={`${event.location}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="maps-btn block w-full text-center py-3 rounded-xl text-sm font-semibold tracking-widest uppercase"
                  style={{
                    background: 'linear-gradient(135deg, rgba(212,175,55,0.12), rgba(212,175,55,0.06))',
                    border: '1px solid rgba(212,175,55,0.3)',
                    color: '#d4af37',
                    transition: 'background 0.3s ease, border-color 0.3s ease, box-shadow 0.3s ease',
                  }}
                  onMouseEnter={(e) => {
                    const el = e.currentTarget
                    el.style.background = 'linear-gradient(135deg, rgba(212,175,55,0.22), rgba(212,175,55,0.1))'
                    el.style.borderColor = 'rgba(212,175,55,0.55)'
                    el.style.boxShadow = '0 0 20px rgba(212,175,55,0.15)'
                  }}
                  onMouseLeave={(e) => {
                    const el = e.currentTarget
                    el.style.background = 'linear-gradient(135deg, rgba(212,175,55,0.12), rgba(212,175,55,0.06))'
                    el.style.borderColor = 'rgba(212,175,55,0.3)'
                    el.style.boxShadow = 'none'
                  }}
                >
                  View on Maps
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function DetailRow({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode
  label: string
  children: React.ReactNode
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="flex-shrink-0 mt-0.5" style={{ color: '#c9a84c' }}>
        {icon}
      </div>
      <div className="min-w-0">
        <p className="text-xs uppercase tracking-widest mb-1 font-light" style={{ color: '#c9a84c', letterSpacing: '0.12em' }}>
          {label}
        </p>
        <div className="text-sm md:text-base font-light" style={{ color: 'rgba(245,233,200,0.75)' }}>
          {children}
        </div>
      </div>
    </div>
  )
}