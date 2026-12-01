import { motion } from 'framer-motion'
import { Camera } from 'lucide-react'
import { wedding } from '../../config/wedding'

export function Album() {
  if (!wedding.album.enabled) return null

  return (
    <section className="bg-white px-6 py-16 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
      >
        <Camera className="mx-auto mb-4 text-accent" size={36} strokeWidth={1.25} />
        <h2 className="font-sans text-sm tracking-[0.25em] text-muted uppercase">
          Queremos ver tus fotos
        </h2>
        <p className="mx-auto mt-4 max-w-sm font-sans text-sm leading-relaxed text-muted">
          Pueden subir todas las fotos del gran día a nuestro álbum compartido
        </p>
        <a
          href={wedding.album.url}
          target="_blank"
          rel="noreferrer"
          className="mt-7 inline-flex bg-muted px-7 py-3 font-sans text-[11px] tracking-[0.2em] text-white uppercase transition hover:bg-accent"
        >
          Ir al álbum
        </a>
      </motion.div>
    </section>
  )
}
