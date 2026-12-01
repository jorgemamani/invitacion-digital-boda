import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import { Envelope } from './components/Envelope'
import { MusicButton } from './components/MusicButton'
import { PhoneShell } from './components/PhoneShell'
import { Album } from './components/sections/Album'
import { Closing } from './components/sections/Closing'
import { DressCode } from './components/sections/DressCode'
import { Gifts } from './components/sections/Gifts'
import { Hero } from './components/sections/Hero'
import { Itinerary } from './components/sections/Itinerary'
import { Playlist } from './components/sections/Playlist'
import { Rsvp } from './components/sections/Rsvp'
import { WhenSection } from './components/sections/WhenSection'
import { wedding } from './config/wedding'
import { useAudio } from './hooks/useAudio'
import { useGuestParams } from './hooks/useGuestParams'

export default function App() {
  const { title, personas, hasGuest } = useGuestParams()
  const [entered, setEntered] = useState(false)
  const { playing, play, toggle } = useAudio(wedding.audio)

  const handleEnter = () => {
    setEntered(true)
    void play()
  }

  return (
    <PhoneShell>
      <AnimatePresence mode="wait">
        {!entered ? (
          <Envelope
            key="envelope"
            title={title}
            personas={personas}
            hasGuest={hasGuest}
            onEnter={handleEnter}
          />
        ) : (
          <motion.main
            key="invitation"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.55 }}
            className="invitation-scroll bg-white"
          >
            <Hero guestTitle={hasGuest ? title : undefined} />
            <WhenSection />
            <Itinerary />

            <section className="bg-accent px-5 py-10 text-center text-white">
              <p className="font-sans text-sm leading-relaxed tracking-[0.08em] uppercase">
                Nos emociona que nos acompañes a celebrar este hermoso amor!
              </p>
            </section>

            <DressCode />
            <Gifts />
            <Playlist />
            <Album />
            <Rsvp
              guestTitle={hasGuest ? title : 'Invitado'}
              maxPersonas={personas}
              hasGuest={hasGuest}
            />
            <Closing />
          </motion.main>
        )}
      </AnimatePresence>

      {entered && <MusicButton playing={playing} onToggle={toggle} />}
    </PhoneShell>
  )
}
