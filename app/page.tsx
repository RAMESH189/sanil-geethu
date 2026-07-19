'use client'

import { useState } from 'react'
import { OpeningEnvelope } from '@/components/OpeningEnvelope'
import { HeroSection } from '@/components/HeroSection'
import { InvitationMessageSection } from '@/components/InvitationMessageSection'
import { FloatingStoryPoints } from '@/components/FloatingStoryPoints'
import { VenueSection } from '@/components/VenueSection'
import { GallerySection } from '@/components/GallerySection'
import { CountdownSection } from '@/components/CountdownSection'
import { Footer } from '@/components/Footer'
import { FloatingMusicButton } from '@/components/FloatingMusicButton'
import { weddingData } from '@/data/weddingData'

export default function Home() {
  const [envelopeOpened, setEnvelopeOpened] = useState(false)

  if (!envelopeOpened) {
    return <OpeningEnvelope onComplete={() => setEnvelopeOpened(true)} />
  }

  return (
    <main className="overflow-x-hidden" style={{ background: `linear-gradient(160deg, ${weddingData.color.primary} 0%, ${weddingData.color.secondary} 40%, ${weddingData.color.primary} 100%)` }}>
      <HeroSection />
      <InvitationMessageSection />
      <VenueSection />
      <GallerySection />
      <CountdownSection />
      <Footer />
      <FloatingStoryPoints />
      <FloatingMusicButton src={weddingData.music.src} volume={weddingData.music.volume} />
    </main>
  )
}
