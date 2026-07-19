'use client'

import { Mail, Phone, MapPin } from 'lucide-react'
import { weddingData } from '@/data/weddingData'

const { color } = weddingData

export function Footer() {
  return (
    <footer
      className="px-4 pb-25 relative overflow-hidden"
      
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
      {/* Ambient glows */}
      <div className="absolute bottom-0 left-1/4 w-80 h-80 rounded-full pointer-events-none" style={{ background: `radial-gradient(circle, rgba(${color.glowRgb},0.05) 0%, transparent 70%)` }} />
      <div className="absolute top-0 right-1/4 w-80 h-80 rounded-full pointer-events-none" style={{ background: `radial-gradient(circle, rgba(${color.glowRgb},0.04) 0%, transparent 70%)` }} />

      <div className="max-w-6xl mx-auto relative">

        {/* Top divider */}
        <div className="flex items-center justify-center gap-4 mb-12">
          <div className="flex-1 h-px" style={{ background: `linear-gradient(to right, transparent, rgba(${color.glowRgb},0.35))` }} />
          <span className="font-serif text-2xl" style={{ color: color.glow, opacity: 0.7 }}>✦</span>
          <div className="flex-1 h-px" style={{ background: `linear-gradient(to left, transparent, rgba(${color.glowRgb},0.35))` }} />
        </div>

        {/* Main grid */}
        <div className="flex justify-center gap-10 md:gap-12">

          {/* Couple names */}
          <div className="text-center sm:text-left col-span-1 sm:col-span-2 md:col-span-1">
            <h3 className="text-2xl md:text-3xl font-serif font-bold mb-2 leading-snug" style={{ color: color.heading }}>
              {weddingData.couple.bride} &amp; {weddingData.couple.groom}
            </h3>
            <p className="text-xs tracking-[0.3em] uppercase font-light" style={{ color: color.whiteBackGround }}>
              Forever Starts Here
            </p>
          </div>
        </div>
        {/* Bottom divider */}
        <div className="flex items-center justify-center gap-4 mb-8">
          <div className="flex-1 h-px" style={{ background: `linear-gradient(to right, transparent, rgba(${color.glowRgb},0.25))` }} />
          <span className="font-serif text-lg" style={{ color: color.glow, opacity: 0.5 }}>✦</span>
          <div className="flex-1 h-px" style={{ background: `linear-gradient(to left, transparent, rgba(${color.glowRgb},0.25))` }} />
        </div>

        {/* Bottom text */}
        <div className="text-center space-y-1.5">
          <p className="text-sm font-light" style={{ color: `rgba(${color.headingRgb})` }}>
            Made with <span style={{ color: color.whiteBackGround }}>♡</span> for a special day
          </p>
          <p className="text-xs font-light" style={{ color: `rgba(${color.headingRgb})` }}>
            © {new Date().getFullYear()} {weddingData.couple.bride} &amp; {weddingData.couple.groom}. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  )
}

function ContactLink({
  href,
  icon,
  children,
  external,
}: {
  href: string
  icon: React.ReactNode
  children: React.ReactNode
  external?: boolean
}) {
  return (
    <a
      href={href}
      target={external ? '_blank' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
      className="flex items-start gap-3 text-sm font-light"
      style={{ color: `rgba(${color.headingRgb},0.55)`, transition: 'color 0.2s ease' }}
      onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = color.glow }}
      onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = `rgba(${color.headingRgb},0.55)` }}
    >
      <span style={{ color: color.primary, flexShrink: 0, marginTop: '1px' }}>{icon}</span>
      <span>{children}</span>
    </a>
  )
}