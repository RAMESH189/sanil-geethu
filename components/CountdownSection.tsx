'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger'
import { weddingData } from '@/data/weddingData'

gsap.registerPlugin(ScrollTrigger)

const { color } = weddingData

interface CountdownTime {
  days: number
  hours: number
  minutes: number
  seconds: number
}

export function CountdownSection() {
  const titleRef = useRef<HTMLDivElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const closingRef = useRef<HTMLDivElement>(null)
  const [countdown, setCountdown] = useState<CountdownTime>({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)

    const updateCountdown = () => {
      const weddingDate = new Date(weddingData.weddingDate).getTime()
      const now = new Date().getTime()
      const diff = weddingDate - now
      if (diff > 0) {
        setCountdown({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diff / 1000 / 60) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        })
      } else {
        setCountdown({ days: 0, hours: 0, minutes: 0, seconds: 0 })
      }
    }

    updateCountdown()
    const interval = setInterval(updateCountdown, 1000)

    // Title entrance
    gsap.fromTo(
      titleRef.current,
      { y: 40, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: titleRef.current, start: 'top 88%', toggleActions: 'play none none none' },
      }
    )

    // Cards stagger in
    const cards = containerRef.current?.querySelectorAll('.countdown-card')
    if (cards) {
      gsap.fromTo(
        cards,
        { y: 40, opacity: 0, scale: 0.95 },
        {
          y: 0, opacity: 1, scale: 1, duration: 0.7, stagger: 0.1, ease: 'power3.out',
          scrollTrigger: { trigger: containerRef.current, start: 'top 84%', toggleActions: 'play none none none' },
        }
      )
    }

    // Closing message
    gsap.fromTo(
      closingRef.current,
      { y: 30, opacity: 0 },
      {
        y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: closingRef.current, start: 'top 90%', toggleActions: 'play none none none' },
      }
    )

    return () => {
      clearInterval(interval)
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  const units = [
    { label: 'Days', value: countdown.days },
    { label: 'Hours', value: countdown.hours },
    { label: 'Minutes', value: countdown.minutes },
    { label: 'Seconds', value: countdown.seconds },
  ]

  return (
    <section
      className="py-15 mx:py-28 px-4 relative overflow-hidden"
      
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
      <div className="absolute top-1/4 left-1/3 w-96 h-96 rounded-full pointer-events-none" style={{ background: `radial-gradient(circle, rgba(${color.glowRgb},0.07) 0%, transparent 70%)` }} />
      <div className="absolute bottom-1/4 right-1/3 w-96 h-96 rounded-full pointer-events-none" style={{ background: `radial-gradient(circle, rgba(${color.glowRgb},0.05) 0%, transparent 70%)` }} />

      <div className="max-w-4xl mx-auto relative">

        {/* Title */}
        <div ref={titleRef} className="text-center mb-14 md:mb-16">
          <p className="text-xs tracking-[0.4em] uppercase mb-5 font-light" style={{ color: color.primary }}>
            The Wait is Almost Over
          </p>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6"
            style={{ color: color.heading, textShadow: `0 2px 24px rgba(${color.glowRgb},0.15)` }}
          >
            Countdown to Forever
          </h2>
          <div className="mx-auto" style={{ width: '80px', height: '1px', background: `linear-gradient(to right, transparent, ${color.glow}, transparent)` }} />
        </div>

        {/* Countdown grid */}
        <div ref={containerRef} className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
          {units.map((item, index) => (
            <div
              key={index}
              className="countdown-card relative rounded-2xl text-center overflow-hidden"
              style={{
                background: `linear-gradient(135deg, rgba(${color.overlayRgb},0.95) 0%, rgba(${color.secondaryRgb},0.98) 100%)`,
                border: `1px solid rgba(${color.glowRgb},0.18)`,
                boxShadow: `0 4px 24px rgba(0,0,0,0.4), 0 0 0 1px rgba(${color.glowRgb},0.06)`,
                padding: 'clamp(1.25rem, 4vw, 2rem) clamp(0.75rem, 3vw, 1.5rem)',
              }}
            >
              {/* Inner glow */}
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ background: `radial-gradient(ellipse at top, rgba(${color.glowRgb},0.05) 0%, transparent 65%)` }}
              />
              {/* Top border accent */}
              <div
                className="absolute top-0 left-0 right-0"
                style={{ height: '2px', background: `linear-gradient(to right, transparent, rgba(${color.glowRgb},0.5), transparent)` }}
              />

              {/* Number */}
              <div
                className="font-serif font-bold relative"
                style={{
                  fontSize: 'clamp(2.5rem, 8vw, 4rem)',
                  lineHeight: 1,
                  color: color.glow,
                  textShadow: `0 0 24px rgba(${color.glowRgb},0.25)`,
                  marginBottom: '0.5rem',
                  fontVariantNumeric: 'tabular-nums',
                  minHeight: '1em',
                }}
              >
                {mounted ? String(item.value).padStart(2, '0') : '00'}
              </div>

              {/* Label */}
              <p
                className="text-xs tracking-[0.2em] uppercase font-light relative"
                style={{ color: color.primary, letterSpacing: '0.2em' }}
              >
                {item.label}
              </p>

              {/* Bottom accent */}
              <div
                className="mx-auto mt-4 relative"
                style={{ width: '24px', height: '1px', background: `linear-gradient(to right, transparent, rgba(${color.glowRgb},0.4), transparent)` }}
              />
            </div>
          ))}
        </div>

        {/* Separator between cards and closing */}
        <div className="flex items-center gap-4 mt-14 md:mt-16 mb-10">
          <div className="flex-1" style={{ height: '1px', background: `linear-gradient(to right, transparent, rgba(${color.glowRgb},0.2))` }} />
          <div className="text-lg" style={{ color: color.glow, opacity: 0.5 }}>✦</div>
          <div className="flex-1" style={{ height: '1px', background: `linear-gradient(to left, transparent, rgba(${color.glowRgb},0.2))` }} />
        </div>

        {/* Closing message */}
        <div ref={closingRef} className="text-center">
          <p
            className="text-lg md:text-xl lg:text-2xl font-light italic font-serif mb-4 leading-relaxed"
            style={{ color: `rgba(${color.headingRgb},0.75)` }}
          >
            We can't wait to celebrate this beautiful moment with all of you.
          </p>
          <p
            className="text-xs tracking-[0.3em] uppercase font-light"
            style={{ color: color.whiteBackGround }}
          >
            On {weddingData?.weddingDateInWords}
          </p>
        </div>
      </div>
    </section>
  )
}