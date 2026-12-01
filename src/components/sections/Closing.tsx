import { motion } from 'framer-motion'
import { Instagram } from 'lucide-react'
import { wedding } from '../../config/wedding'

export function Closing() {
  return (
    <>
      <section className="relative min-h-[70vh]">
        <img
          src={wedding.images.closing}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />

        <div className="relative z-10 flex min-h-[70vh] flex-col items-center justify-end px-6 pb-16 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-4xl">{wedding.couple.displayName}</h2>
            <p className="mx-auto mt-4 max-w-xs font-sans text-xs leading-relaxed tracking-[0.08em] uppercase">
              {wedding.quote}
            </p>
            <div className="mt-8 flex items-center justify-center gap-4">
              <a
                href={wedding.social.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 transition hover:bg-white hover:text-accent"
                aria-label="Instagram"
              >
                <Instagram size={18} />
              </a>
              <a
                href={wedding.social.whatsapp}
                target="_blank"
                rel="noreferrer"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-white/50 font-sans text-xs font-semibold transition hover:bg-white hover:text-accent"
                aria-label="WhatsApp"
              >
                WA
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {wedding.credit.enabled && (
        <footer className="bg-[#2f2a2e] px-5 py-6 text-center">
          <p className="font-sans text-[10px] tracking-[0.18em] text-white/45 uppercase">
            {wedding.credit.label}
          </p>
          <p className="mt-1.5 font-sans text-[11px] text-white/70">
            {wedding.credit.company}
          </p>
          <div className="mt-3 flex items-center justify-center gap-4">
            <a
              href={wedding.credit.whatsapp}
              target="_blank"
              rel="noreferrer"
              className="font-sans text-[10px] tracking-[0.12em] text-white/50 uppercase transition hover:text-white/80"
            >
              WhatsApp
            </a>
            <span className="text-white/25">·</span>
            <a
              href={wedding.credit.linkedin}
              target="_blank"
              rel="noreferrer"
              className="font-sans text-[10px] tracking-[0.12em] text-white/50 uppercase transition hover:text-white/80"
            >
              LinkedIn
            </a>
          </div>
        </footer>
      )}
    </>
  )
}
