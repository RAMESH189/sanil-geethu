'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import { weddingData } from '@/data/weddingData'
import { Clock } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

const { color } = weddingData

export function TimelineSection() {
  const titleRef = useRef<HTMLDivElement>(null)
  const timelineRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)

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

    if (lineRef.current) {
      gsap.fromTo(
        lineRef.current,
        { scaleY: 0, transformOrigin: 'top center' },
        {
          scaleY: 1,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: timelineRef.current,
            start: 'top 60%',
            end: 'bottom 20%',
            scrub: 1,
          },
        }
      )
    }

    const items = timelineRef.current?.querySelectorAll('.timeline-item')
    if (!items) return

    const isMobile = window.innerWidth < 768

    items.forEach((item, index) => {
      gsap.fromTo(
        item,
        {
          x: isMobile ? 0 : index % 2 === 0 ? -50 : 50,
          y: isMobile ? 20 : 0,
          opacity: 0,
        },
        {
          x: 0,
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 82%',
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
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full pointer-events-none" style={{ background: `radial-gradient(circle, rgba(${color.glowRgb},0.06) 0%, transparent 70%)` }} />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full pointer-events-none" style={{ background: `radial-gradient(circle, rgba(${color.glowRgb},0.05) 0%, transparent 70%)` }} />

      <div className="max-w-4xl mx-auto relative">

        {/* Title */}
        <div ref={titleRef} className="text-center mb-14 md:mb-16">
          <p className="text-xs tracking-[0.4em] uppercase mb-5 font-light" style={{ color: color.primary }}>
            The Schedule
          </p>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6"
            style={{ color: color.heading, textShadow: `0 2px 24px rgba(${color.glowRgb},0.15)` }}
          >
            Our Perfect Day
          </h2>
          <div className="mx-auto" style={{ width: '80px', height: '1px', background: `linear-gradient(to right, transparent, ${color.glow}, transparent)` }} />
        </div>

        {/* Timeline */}
        <div ref={timelineRef} className="relative">

          {/* Desktop center line */}
          <div
            className="hidden md:block absolute top-0 bottom-0 w-px"
            style={{
              left: '50%',
              transform: 'translateX(-50%)',
              background: `linear-gradient(to bottom, transparent, rgba(${color.glowRgb},0.12), transparent)`,
            }}
          >
            <div
              ref={lineRef}
              className="w-full h-full"
              style={{ background: `linear-gradient(to bottom, ${color.glow}, rgba(${color.glowRgb},0.25))` }}
            />
          </div>

          {/* Mobile left rail line */}
          <div
            className="md:hidden absolute top-0 bottom-0 w-px"
            style={{
              left: '15px',
              background: `linear-gradient(to bottom, transparent, rgba(${color.glowRgb},0.12), transparent)`,
            }}
          >
            <div className="w-full h-full" style={{ background: `linear-gradient(to bottom, ${color.glow}, rgba(${color.glowRgb},0.25))` }} />
          </div>

          <div className="space-y-6 md:space-y-10 relative">
            {weddingData.schedule.map((item, index) => {
              const isEven = index % 2 === 0
              return (
                <div key={index} className="timeline-item relative">

                  {/* ── MOBILE layout ── */}
                  <div className="flex items-start md:hidden">
                    {/* Dot on left rail */}
                    <div className="flex-shrink-0" style={{ width: '32px' }}>
                      <div
                        style={{
                          position: 'absolute',
                          top: '14px',
                          left: '9px',
                          width: '12px',
                          height: '12px',
                          borderRadius: '50%',
                          background: `radial-gradient(circle, ${color.tertiary}, ${color.glow})`,
                          boxShadow: `0 0 0 3px rgba(${color.glowRgb},0.15), 0 0 12px rgba(${color.glowRgb},0.4)`,
                          zIndex: 2,
                        }}
                      />
                    </div>

                    {/* Card */}
                    <div className="flex-1 pl-3 min-w-0">
                      <TimelineCard item={item} />
                    </div>
                  </div>

                  {/* ── DESKTOP alternating layout ── */}
                  <div className="hidden md:flex items-center gap-0">
                    {/* Left slot */}
                    <div className={`flex-1 ${isEven ? 'pr-10' : 'pr-10 invisible pointer-events-none'}`}>
                      {isEven && <TimelineCard item={item} align="right" />}
                    </div>

                    {/* Center dot */}
                    <div className="flex-shrink-0 relative" style={{ width: '2px', zIndex: 2 }}>
                      <div
                        style={{
                          position: 'absolute',
                          width: '14px',
                          height: '14px',
                          borderRadius: '50%',
                          background: `radial-gradient(circle, ${color.tertiary}, ${color.glow})`,
                          boxShadow: `0 0 0 4px rgba(${color.glowRgb},0.15), 0 0 16px rgba(${color.glowRgb},0.4)`,
                          left: '50%',
                          top: '50%',
                          transform: 'translate(-50%, -50%)',
                        }}
                      />
                    </div>

                    {/* Right slot */}
                    <div className={`flex-1 ${!isEven ? 'pl-10' : 'pl-10 invisible pointer-events-none'}`}>
                      {!isEven && <TimelineCard item={item} align="left" />}
                    </div>
                  </div>

                </div>
              )
            })}
          </div>
        </div>
      </div>

      <style>{`
        .timeline-card-inner {
          background: linear-gradient(135deg, rgba(${color.overlayRgb},0.95) 0%, rgba(${color.secondaryRgb},0.98) 100%);
          border: 1px solid rgba(${color.glowRgb},0.18);
          box-shadow: 0 4px 24px rgba(0,0,0,0.4), 0 0 0 1px rgba(${color.glowRgb},0.06);
          transition: border-color 0.4s ease, box-shadow 0.4s ease, transform 0.4s ease;
        }
        .timeline-card-inner:hover {
          border-color: rgba(${color.glowRgb},0.38);
          box-shadow: 0 8px 40px rgba(0,0,0,0.5), 0 0 24px rgba(${color.glowRgb},0.12);
          transform: translateY(-3px);
        }
        .timeline-card-inner::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: inherit;
          background: linear-gradient(135deg, rgba(${color.glowRgb},0.04) 0%, transparent 60%);
          pointer-events: none;
        }
      `}</style>
    </section>
  )
}

function TimelineCard({
  item,
  align,
}: {
  item: { time: string; event: string }
  align?: 'left' | 'right'
}) {
  return (
    <div className="timeline-card-inner relative rounded-2xl px-5 py-4 md:px-6 md:py-5" style={{ overflow: 'hidden' }}>
      {/* Corner accent */}
      {align && (
        <div
          style={{
            position: 'absolute',
            top: 0,
            [align === 'right' ? 'right' : 'left']: 0,
            width: '36px',
            height: '36px',
            background: `linear-gradient(${align === 'right' ? '225deg' : '135deg'}, rgba(${color.glowRgb},0.12), transparent)`,
            borderRadius: align === 'right' ? '0 14px 0 0' : '14px 0 0 0',
          }}
        />
      )}

      {/* Time row */}
      <div className="flex items-center gap-2 mb-2">
        <Clock className="w-3.5 h-3.5 flex-shrink-0" style={{ color: color.primary }} />
        <p className="text-xs tracking-widest uppercase font-light" style={{ color: color.primary, letterSpacing: '0.12em' }}>
          {item.time}
        </p>
      </div>

      {/* Event name */}
      <p className="text-base md:text-lg font-serif font-semibold" style={{ color: color.heading, lineHeight: 1.4 }}>
        {item.event}
      </p>

      {/* Bottom accent */}
      <div
        className="mt-3"
        style={{
          height: '1px',
          background: `linear-gradient(to ${align === 'right' ? 'left' : 'right'}, transparent, rgba(${color.glowRgb},0.2))`,
        }}
      />
    </div>
  )
}