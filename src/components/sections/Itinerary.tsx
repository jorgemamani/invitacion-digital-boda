import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'
import { useState } from 'react'
import { wedding } from '../../config/wedding'
import { Modal } from '../Modal'

function ChurchIcon() {
  return (
    <svg viewBox="0 0 64 64" className="mx-auto h-14 w-14 text-accent" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M32 6v10M28 10h8" />
      <path d="M18 28h28v28H18z" />
      <path d="M12 56h40" />
      <path d="M26 28V18l6-6 6 6v10" />
      <path d="M28 56v-12h8v12" />
    </svg>
  )
}

function CeremonyIcon() {
  return (
    <svg viewBox="0 0 64 64" className="mx-auto h-14 w-14 text-accent" fill="none" stroke="currentColor" strokeWidth="1.4">
      <circle cx="22" cy="18" r="6" />
      <circle cx="42" cy="18" r="6" />
      <path d="M12 48c2-10 8-16 10-16s8 6 10 16" />
      <path d="M32 48c2-10 8-16 10-16s8 6 10 16" />
      <path d="M28 24c2 4 6 4 8 0" />
    </svg>
  )
}

function PartyIcon() {
  return (
    <svg viewBox="0 0 64 64" className="mx-auto h-14 w-14 text-accent" fill="none" stroke="currentColor" strokeWidth="1.4">
      <circle cx="32" cy="28" r="12" />
      <path d="M32 8v6M20 14l4 4M44 14l-4 4" />
      <path d="M18 42h28M22 48h20M26 54h12" />
      <circle cx="26" cy="26" r="1.5" fill="currentColor" />
      <circle cx="36" cy="30" r="1.5" fill="currentColor" />
      <circle cx="30" cy="34" r="1.5" fill="currentColor" />
    </svg>
  )
}

function ItemIcon({ icon }: { icon: 'church' | 'rings' | 'party' }) {
  if (icon === 'church') return <ChurchIcon />
  if (icon === 'rings') return <CeremonyIcon />
  return <PartyIcon />
}

export function Itinerary() {
  const [mapsItem, setMapsItem] = useState<(typeof wedding.itinerary)[number] | null>(null)

  return (
    <section className="bg-white px-6 pb-16">
      <motion.div
        className="mx-auto max-w-md rounded-sm border border-black/10 px-5 py-10 text-center"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.65 }}
      >
        <h2 className="font-script text-5xl text-accent">Itinerario</h2>
        <div className="mx-auto mt-4 mb-8 h-px w-24 bg-black/15" />

        <div className="space-y-8">
          {wedding.itinerary.map((item, i) => (
            <div key={item.id}>
              {i > 0 && <div className="mb-8 h-px bg-black/10" />}
              <ItemIcon icon={item.icon} />
              <h3 className="mt-4 font-sans text-base tracking-[0.28em] text-muted uppercase">
                {item.title}
              </h3>
              <p className="mt-2 font-sans text-sm tracking-[0.12em] text-muted">
                {item.time}
              </p>
              <button
                type="button"
                onClick={() => setMapsItem(item)}
                className="mt-4 inline-flex items-center gap-2 border border-muted/40 px-5 py-2 font-sans text-[11px] tracking-[0.2em] text-muted uppercase transition hover:border-accent hover:text-accent"
              >
                <MapPin size={14} />
                Ver mapa
              </button>
            </div>
          ))}
        </div>
      </motion.div>

      <Modal
        open={!!mapsItem}
        onClose={() => setMapsItem(null)}
        title={mapsItem?.title ?? 'Ubicación'}
      >
        {mapsItem && (
          <div className="space-y-4 text-center">
            <p className="font-sans text-sm leading-relaxed text-muted">
              {mapsItem.address}
            </p>
            <p className="font-sans text-xs tracking-[0.15em] text-accent uppercase">
              {mapsItem.time}
            </p>
            <a
              href={mapsItem.mapsUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-full items-center justify-center rounded-sm bg-accent px-4 py-3 font-sans text-xs tracking-[0.2em] text-white uppercase"
            >
              Abrir en Google Maps
            </a>
          </div>
        )}
      </Modal>
    </section>
  )
}
