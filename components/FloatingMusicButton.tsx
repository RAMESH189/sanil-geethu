"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { Pause, Play } from "lucide-react"
import { weddingData } from "@/data/weddingData"

const { color } = weddingData

type FloatingMusicButtonProps = {
  src: string
  volume?: number
}

export function FloatingMusicButton({ src, volume = 0.6 }: FloatingMusicButtonProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [isPlaying, setIsPlaying] = useState(false)

  const storageKey = useMemo(() => `music:isPlaying:${src}`, [src])

  useEffect(() => {
    const el = audioRef.current
    if (!el) return

    el.volume = Math.min(1, Math.max(0, volume))

    const handlePlay = () => setIsPlaying(true)
    const handlePause = () => setIsPlaying(false)
    const handleEnded = () => setIsPlaying(false)

    el.addEventListener("play", handlePlay)
    el.addEventListener("pause", handlePause)
    el.addEventListener("ended", handleEnded)

    return () => {
      el.removeEventListener("play", handlePlay)
      el.removeEventListener("pause", handlePause)
      el.removeEventListener("ended", handleEnded)
      el.pause()
    }
  }, [volume])

  useEffect(() => {
    // Autoplay by default; if user explicitly paused before, stay paused.
    if (typeof window === "undefined") return
    const stored = window.localStorage.getItem(storageKey)
    const wantsPlaying = stored !== "0"
    if (!wantsPlaying) return

    const el = audioRef.current
    if (!el) return

    el.play().catch(() => {
      // Autoplay blocked until user interacts; ignore.
      setIsPlaying(false)
    })
  }, [storageKey])

  const toggle = async () => {
    const el = audioRef.current
    if (!el) return

    if (el.paused) {
      try {
        await el.play()
        window.localStorage.setItem(storageKey, "1")
      } catch {
        setIsPlaying(false)
        window.localStorage.setItem(storageKey, "0")
      }
    } else {
      el.pause()
      window.localStorage.setItem(storageKey, "0")
    }
  }

  return (
    <>
      <audio ref={audioRef} src={src} preload="none" />

      <button
        type="button"
        onClick={toggle}
        aria-label={isPlaying ? "Pause music" : "Play music"}
        className="fixed z-60 bottom-6 right-6 flex items-center justify-center w-14 h-14 rounded-full select-none"
        style={{
          background: `linear-gradient(135deg, rgba(${color.glowRgb},0.22), rgba(${color.glowRgb},0.10))`,
          border: `1px solid rgba(${color.glowRgb},0.40)`,
          boxShadow: `0 14px 50px rgba(0,0,0,0.55), 0 0 22px rgba(${color.glowRgb},0.12)`,
          backdropFilter: "blur(10px)",
          WebkitBackdropFilter: "blur(10px)",
          color: color.heading,
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.borderColor = `rgba(${color.glowRgb},0.65)`
          e.currentTarget.style.transform = "translateY(-2px)"
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.borderColor = `rgba(${color.glowRgb},0.40)`
          e.currentTarget.style.transform = "translateY(0)"
        }}
      >
        {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 ml-0.5" />}
      </button>
    </>
  )
}