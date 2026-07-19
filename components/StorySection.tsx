'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import { weddingData } from '@/data/weddingData'

gsap.registerPlugin(ScrollTrigger)

export function StorySection() {
  const containerRef = useRef<HTMLDivElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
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

    gsap.fromTo(
      lineRef.current,
      { scaleY: 0, transformOrigin: 'top center' },
      {
        scaleY: 1,
        duration: 2.5,
        ease: 'power2.inOut',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top 80%',
          end: 'bottom 20%',
          scrub: 1,
        },
      }
    )

    const items = containerRef.current?.querySelectorAll('.story-item')
    if (!items) return

    const isMobile = window.innerWidth < 768

    items.forEach((item, index) => {
      const isEven = index % 2 === 0
      const card = item.querySelector('.story-card')
      const dot = item.querySelector('.story-dot')
      const year = item.querySelector('.story-year')

      gsap.fromTo(
        card,
        {
          x: isMobile ? 0 : isEven ? -60 : 60,
          y: isMobile ? 20 : 0,
          opacity: 0,
          scale: 0.96,
        },
        {
          x: 0,
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 86%',
            toggleActions: 'play none none none',
          },
        }
      )

      gsap.fromTo(
        dot,
        { scale: 0, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 0.5,
          ease: 'back.out(2)',
          delay: 0.2,
          scrollTrigger: {
            trigger: item,
            start: 'top 86%',
            toggleActions: 'play none none none',
          },
        }
      )

      gsap.fromTo(
        year,
        { y: 10, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          delay: 0.35,
          scrollTrigger: {
            trigger: item,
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
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.06) 0%, transparent 70%)' }} />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 rounded-full pointer-events-none" style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.05) 0%, transparent 70%)' }} />

      <div className="max-w-5xl mx-auto relative">

        {/* Title */}
        <div ref={titleRef} className="text-center mb-14 md:mb-20">
          <p className="text-xs tracking-[0.4em] uppercase mb-5 font-light" style={{ color: '#c9a84c' }}>
            Our Story
          </p>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6" style={{ color: '#f5e9c8', textShadow: '0 2px 24px rgba(212,175,55,0.15)' }}>
            Our Love Story
          </h2>
          <div className="mx-auto" style={{ width: '80px', height: '1px', background: 'linear-gradient(to right, transparent, #d4af37, transparent)' }} />
        </div>

        {/* Timeline */}
        <div className="relative">

          {/* Vertical line: left edge on mobile, centered on desktop */}
          <div
            className="absolute top-0 bottom-0 w-px"
            style={{
              left: '15px',
              background: 'linear-gradient(to bottom, transparent, rgba(212,175,55,0.15), transparent)',
            }}
          >
            <div ref={lineRef} className="w-full h-full" style={{ background: 'linear-gradient(to bottom, #d4af37, rgba(212,175,55,0.3))' }} />
          </div>

          {/* Desktop override via a pseudo-wrapper */}
          <div
            className="hidden md:block absolute top-0 bottom-0 w-px"
            style={{
              left: '50%',
              transform: 'translateX(-50%)',
              background: 'linear-gradient(to bottom, transparent, rgba(212,175,55,0.15), transparent)',
              pointerEvents: 'none',
            }}
          />

          <div ref={containerRef} className="space-y-8 md:space-y-16">
            {weddingData.couple_story.map((item, index) => {
              const isEven = index % 2 === 0
              return (
                <div key={index} className="story-item relative">

                  {/* ── MOBILE: left rail timeline ── */}
                  <div className="flex items-start md:hidden" style={{ paddingLeft: '0' }}>
                    {/* Dot pinned to rail */}
                    <div className="flex-shrink-0" style={{ width: '32px', position: 'relative' }}>
                      <div
                        className="story-dot"
                        style={{
                          position: 'absolute',
                          top: '8px',
                          left: '9px',
                          width: '12px',
                          height: '12px',
                          borderRadius: '50%',
                          background: 'radial-gradient(circle, #fff5b0, #d4af37)',
                          boxShadow: '0 0 0 3px rgba(212,175,55,0.15), 0 0 12px rgba(212,175,55,0.4)',
                          zIndex: 2,
                        }}
                      />
                    </div>

                    {/* Card */}
                    <div className="flex-1 pl-3 min-w-0">
                      <div
                        className="story-year mb-2"
                        style={{ color: '#c9a84c', fontSize: '10px', letterSpacing: '0.15em', textTransform: 'uppercase' }}
                      >
                        {item.type ?? `0${index + 1}`}
                      </div>
                      <div className="story-card group">
                        <StoryCard item={item} align="left" />
                      </div>
                    </div>
                  </div>

                  {/* ── DESKTOP: alternating layout ── */}
                  <div className="hidden md:flex items-center">
                    {/* Left */}
                    <div className={`flex-1 ${isEven ? 'pr-12 text-right' : 'pr-12 invisible pointer-events-none'}`}>
                      {isEven && (
                        <div className="story-card group inline-block w-full">
                          <StoryCard item={item} align="right" />
                        </div>
                      )}
                    </div>

                    {/* Center dot */}
                    <div className="flex-shrink-0 relative" style={{ width: '2px' }}>
                      <div
                        className="story-dot absolute"
                        style={{
                          width: '14px',
                          height: '14px',
                          borderRadius: '50%',
                          background: 'radial-gradient(circle, #fff5b0, #d4af37)',
                          boxShadow: '0 0 0 4px rgba(212,175,55,0.15), 0 0 16px rgba(212,175,55,0.4)',
                          left: '50%',
                          top: '50%',
                          transform: 'translate(-50%, -50%)',
                        }}
                      />
                      <div
                        className="story-year absolute"
                        style={{
                          color: '#c9a84c',
                          top: 'calc(50% + 16px)',
                          left: '50%',
                          transform: 'translateX(-50%)',
                          whiteSpace: 'nowrap',
                          fontSize: '10px',
                          letterSpacing: '0.15em',
                        }}
                      >
                        {item.type ?? `0${index + 1}`}
                      </div>
                    </div>

                    {/* Right */}
                    <div className={`flex-1 ${!isEven ? 'pl-12 text-left' : 'pl-12 invisible pointer-events-none'}`}>
                      {!isEven && (
                        <div className="story-card group inline-block w-full">
                          <StoryCard item={item} align="left" />
                        </div>
                      )}
                    </div>
                  </div>

                </div>
              )
            })}
          </div>
        </div>
      </div>

      <style>{`
        .story-card-inner {
          background: linear-gradient(135deg, rgba(44,30,10,0.95) 0%, rgba(26,18,9,0.98) 100%);
          border: 1px solid rgba(212,175,55,0.18);
          box-shadow: 0 4px 24px rgba(0,0,0,0.4), 0 0 0 1px rgba(212,175,55,0.06);
          transition: border-color 0.4s ease, box-shadow 0.4s ease, transform 0.4s ease;
        }
        .group:hover .story-card-inner {
          border-color: rgba(212,175,55,0.38);
          box-shadow: 0 8px 40px rgba(0,0,0,0.5), 0 0 24px rgba(212,175,55,0.12);
          transform: translateY(-3px);
        }
        .story-card-inner::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: inherit;
          background: linear-gradient(135deg, rgba(212,175,55,0.04) 0%, transparent 60%);
          pointer-events: none;
        }
      `}</style>
    </section>
  )
}

function StoryCard({ item, align }: { item: { title: string; description: string; type?: string }; align: 'left' | 'right' }) {
  return (
    <div className="story-card-inner relative rounded-2xl p-5 md:p-7" style={{ overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          top: 0,
          [align === 'right' ? 'right' : 'left']: 0,
          width: '40px',
          height: '40px',
          background: `linear-gradient(${align === 'right' ? '225deg' : '135deg'}, rgba(212,175,55,0.12), transparent)`,
          borderRadius: align === 'right' ? '0 16px 0 0' : '16px 0 0 0',
        }}
      />
      <h3 className="text-lg md:text-xl font-serif font-bold mb-2 md:mb-3" style={{ color: '#f0dfa0', lineHeight: 1.3 }}>
        {item.title}
      </h3>
      <p className="text-sm md:text-base font-light leading-relaxed" style={{ color: 'rgba(245,233,200,0.65)', lineHeight: 1.75 }}>
        {item.description}
      </p>
      <div
        className="mt-4 md:mt-5"
        style={{
          height: '1px',
          background: `linear-gradient(to ${align === 'right' ? 'left' : 'right'}, transparent, rgba(212,175,55,0.25))`,
        }}
      />
    </div>
  )
}