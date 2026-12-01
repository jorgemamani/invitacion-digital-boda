import { motion } from 'framer-motion'
import { Disc3 } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { wedding } from '../../config/wedding'

export function Playlist() {
  const [song, setSong] = useState('')
  const [sent, setSent] = useState(false)

  if (!wedding.playlist.enabled) return null

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!song.trim()) return
    const url = `${wedding.playlist.formUrl}${wedding.playlist.formUrl.includes('?') ? '&' : '?'}song=${encodeURIComponent(song.trim())}`
    window.open(url, '_blank', 'noopener,noreferrer')
    setSent(true)
    setSong('')
  }

  return (
    <section className="bg-accent px-6 py-16 text-center text-white">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
      >
        <Disc3 className="mx-auto mb-4" size={40} strokeWidth={1.2} />
        <h2 className="font-sans text-sm tracking-[0.28em] uppercase">
          Playlist de la fiesta
        </h2>
        <p className="mx-auto mt-4 max-w-xs font-sans text-sm leading-relaxed text-white/95">
          Tu canción ¡no puede faltar! Agregá tu sugerencia a la playlist
        </p>

        <form
          onSubmit={submit}
          className="mx-auto mt-7 max-w-sm rounded-xl bg-white p-5 text-accent shadow-lg"
        >
          <p className="font-sans text-[11px] tracking-[0.2em] uppercase">
            Sugerí tu canción
          </p>
          <input
            value={song}
            onChange={(e) => {
              setSong(e.target.value)
              setSent(false)
            }}
            placeholder="Canción y artista"
            className="mt-4 w-full rounded-md border border-black/10 px-3 py-3 font-sans text-sm text-muted outline-none placeholder:text-muted/50 focus:border-accent"
          />
          <button
            type="submit"
            className="mt-3 w-full rounded-md bg-accent px-4 py-3 font-sans text-xs tracking-[0.18em] text-white uppercase"
          >
            Agregar a la playlist
          </button>
          {sent && (
            <p className="mt-3 font-sans text-xs text-accent/80">
              ¡Gracias por tu sugerencia!
            </p>
          )}
        </form>
      </motion.div>
    </section>
  )
}
