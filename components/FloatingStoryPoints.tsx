'use client'

import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { weddingData } from '@/data/weddingData'

const { color } = weddingData

type StoryPoint = (typeof weddingData.couple_story)[number]

export function FloatingStoryPoints() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const storyPoints = weddingData.couple_story

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveIndex(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const activeStory: StoryPoint | null = activeIndex !== null ? storyPoints[activeIndex] : null

  return (
    <>
      <div className="fixed right-4 top-1/2 -translate-y-1/2 z-30 hidden md:flex flex-col items-center gap-3">
        <p className="text-[10px] tracking-[0.25em] uppercase [writing-mode:vertical-rl] rotate-180 font-light" style={{ color: `rgba(${color.primaryRgb},0.85)` }}>
          Love Story
        </p>
        {storyPoints.map((point, index) => (
          <button
            key={`${point.title}-${index}`}
            onClick={() => setActiveIndex(index)}
            className="group w-9 h-9 rounded-full flex items-center justify-center"
            style={{
              background: `linear-gradient(135deg, rgba(${color.overlayRgb},0.95), rgba(${color.secondaryRgb},0.98))`,
              border: `1px solid rgba(${color.glowRgb},0.3)`,
              boxShadow: '0 6px 24px rgba(0,0,0,0.45)',
            }}
            aria-label={`Open story point ${index + 1}: ${point.title}`}
          >
            <span className="text-xs font-serif font-semibold" style={{ color: color.heading }}>
              {index + 1}
            </span>
          </button>
        ))}
      </div>

      {activeStory && (
        <div
          className="fixed inset-0 z-40 flex items-center justify-center p-4"
          style={{ background: `rgba(${color.overlayRgb},0.88)`, backdropFilter: 'blur(12px)' }}
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="w-full max-w-2xl rounded-3xl p-6 sm:p-8 md:p-10 relative"
            style={{
              background: `linear-gradient(135deg, rgba(${color.overlayRgb},0.97), rgba(${color.secondaryRgb},0.99))`,
              border: `1px solid rgba(${color.glowRgb},0.28)`,
              boxShadow: `0 22px 80px rgba(0,0,0,0.75), 0 0 40px rgba(${color.glowRgb},0.1)`,
            }}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              onClick={() => setActiveIndex(null)}
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full flex items-center justify-center"
              style={{
                background: `rgba(${color.glowRgb},0.12)`,
                border: `1px solid rgba(${color.glowRgb},0.3)`,
                color: color.glow,
              }}
              aria-label="Close story modal"
            >
              <X className="w-4 h-4" />
            </button>


            <h3 className="text-2xl sm:text-3xl font-serif font-bold mb-4 pr-10" style={{ color: color.heading }}>
              {activeStory.title}
            </h3>
            <p className="text-sm sm:text-base md:text-lg leading-relaxed font-light" style={{ color: `rgba(${color.headingRgb},0.75)` }}>
              {activeStory.description}
            </p>
          </div>
        </div>
      )}
    </>
  )
}