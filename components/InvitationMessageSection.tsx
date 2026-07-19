'use client'

import { weddingData } from '@/data/weddingData'

const { color } = weddingData

export function InvitationMessageSection() {
  const words = weddingData.invitationMessage.description.split(' ')


  return (
    <section className="px-4 py-16 md:py-24 relative overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.04'/%3E%3C/svg%3E")`,
          backgroundSize: '200px 200px',
          opacity: 0.4,
        }}
      />
      <div className="absolute top-1/3 left-1/4 w-72 h-72 rounded-full pointer-events-none" style={{ background: `radial-gradient(circle, rgba(${color.glowRgb},0.07) 0%, transparent 70%)` }} />
      <div className="absolute bottom-1/3 right-1/4 w-72 h-72 rounded-full pointer-events-none" style={{ background: `radial-gradient(circle, rgba(${color.glowRgb},0.05) 0%, transparent 70%)` }} />

      <div className="max-w-4xl mx-auto relative">
        <div
          className="rounded-3xl p-6 sm:p-8 md:p-12"
          style={{
            border: `1px solid rgba(${color.glowRgb},0.22)`,
            background: `linear-gradient(135deg, rgba(${color.overlayRgb},0.92) 0%, rgba(${color.secondaryRgb},0.98) 100%)`,
            boxShadow: `0 10px 45px rgba(0,0,0,0.35), 0 0 25px rgba(${color.glowRgb},0.08)`,
          }}
        >
          <div className="mb-6 md:mb-8 text-center">
            <p className="text-xs tracking-[0.35em] uppercase mb-4 font-light" style={{ color: color.primary }}>
              Invitation
            </p>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-serif font-bold" style={{ color: color.heading }}>
              {weddingData.invitationMessage.title}
            </h2>
            <div className="mx-auto mt-5 h-px w-24" style={{ background: `linear-gradient(to right, transparent, ${color.glow}, transparent)` }} />
          </div>

          <p
            className="font-light leading-relaxed text-base sm:text-lg md:text-xl text-center"
            style={{ color: `rgba(${color.headingRgb},0.75)` }}
          >
            {words.map((word, wordIndex) => (
              <span key={wordIndex} className="inline-block mr-1">
                {word.split('').map((char, charIndex) => (
                  <span
                    key={`${wordIndex}-${charIndex}`}
                    className="running-letter"
                    style={{
                      animationDelay: `${(wordIndex * 0.2) + (charIndex * 0.03)}s`
                    }}
                  >
                    {char}
                  </span>
                ))}
              </span>
            ))}
          </p>
        </div>
      </div>

      <style>{`
        @keyframes runningLetter {
          0%, 85%, 100% {
            opacity: 0.65;
            transform: translateY(0);
            text-shadow: 0 0 0 rgba(${color.glowRgb}, 0);
          }
          92% {
            opacity: 1;
            transform: translateY(-1.5px);
            text-shadow: 0 0 10px rgba(${color.glowRgb}, 0.35);
          }
        }
        .running-letter {
          display: inline-block;
          animation: runningLetter 4.8s linear infinite;
          will-change: transform, opacity, text-shadow;
        }
      `}</style>
    </section>
  )
}