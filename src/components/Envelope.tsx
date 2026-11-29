import { motion } from 'framer-motion'
import { wedding } from '../config/wedding'

type EnvelopeProps = {
  title: string
  personas: number
  hasGuest: boolean
  onEnter: () => void
}

export function Envelope({ title, personas, hasGuest, onEnter }: EnvelopeProps) {
  const personasLabel =
    personas === 1 ? '1 persona' : `${personas} personas`

  return (
    <div className="absolute inset-0 z-[60] flex flex-col items-center justify-center overflow-y-auto bg-[#efe8ed] px-5 py-8">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-16 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-accent/30 blur-3xl" />
        <div className="absolute right-0 bottom-0 h-48 w-48 rounded-full bg-accent-soft/50 blur-3xl" />
      </div>

      <motion.div
        className="relative w-full max-w-[320px]"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        <div className="relative mx-auto h-[250px] w-full">
          {/* Tarjeta asomando: el texto vive SOLO en la zona superior visible */}
          <motion.div
            className="absolute top-0 right-[12%] left-[12%] z-10 flex flex-col overflow-hidden rounded-sm bg-white shadow-[0_8px_24px_rgba(90,60,80,0.18)]"
            style={{ height: '62%' }}
            initial={{ y: 16, opacity: 0 }}
            animate={{ y: [-2, -8, -2], opacity: 1 }}
            transition={{
              y: { duration: 3.4, repeat: Infinity, ease: 'easeInOut' },
              opacity: { duration: 0.7 },
            }}
          >
            {/* Zona legible: queda por encima del borde del sobre */}
            <div className="flex h-[105px] shrink-0 flex-col items-center justify-center px-3 text-center">
              <p className="font-script text-[1.45rem] leading-none text-accent">
                {wedding.couple.displayName}
              </p>
              <p className="mt-2.5 font-sans text-[9px] tracking-[0.22em] text-muted uppercase">
                Invitación de boda
              </p>
            </div>
            {/* Relleno blanco que se mete dentro del sobre (sin texto) */}
            <div className="min-h-0 flex-1 bg-white" />
          </motion.div>

          {/* Cuerpo del sobre (más bajo para no tapar el texto) */}
          <div className="absolute inset-x-0 bottom-0 z-20 h-[42%] overflow-hidden rounded-md shadow-[0_18px_40px_rgba(165,141,160,0.35)]">
            <div className="absolute inset-0 bg-gradient-to-b from-[#f6f0f4] via-[#ebe1e8] to-[#dccfd9]" />

            <div
              className="absolute inset-x-0 top-0 z-30 h-[80%]"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                background:
                  'linear-gradient(180deg, #c9b0c4 0%, #b89ab3 55%, #a58da0 100%)',
              }}
            />

            <motion.div
              className="absolute top-[64%] left-1/2 z-40 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-accent text-sm text-white shadow-md"
              animate={{ scale: [1, 1.07, 1] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            >
              ♥
            </motion.div>
          </div>
        </div>

        <motion.div
          className={`text-center ${hasGuest ? 'mt-7' : 'mt-12'}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.35, duration: 0.6 }}
        >
          {hasGuest && (
            <>
              <p className="font-sans text-[11px] tracking-[0.28em] text-accent uppercase">
                Invitación para
              </p>
              <h1 className="mt-2 font-serif text-[1.75rem] leading-tight text-accent sm:text-3xl">
                {title}
              </h1>
              <p className="mt-2 font-sans text-sm text-muted">
                Cupo: {personasLabel}
              </p>
            </>
          )}

          <p
            className={`mx-auto max-w-[260px] font-sans text-[13px] leading-relaxed text-accent/90 ${
              hasGuest ? 'mt-4' : 'mt-0'
            }`}
          >
            {wedding.welcome.headline} {wedding.welcome.subtitle}
          </p>

          <motion.button
            type="button"
            onClick={onEnter}
            className="mt-6 inline-flex min-h-12 min-w-[180px] items-center justify-center rounded-sm bg-accent px-8 py-3.5 font-sans text-sm tracking-[0.22em] text-white uppercase shadow-lg shadow-accent/25"
            whileTap={{ scale: 0.97 }}
          >
            Ingresar
          </motion.button>
        </motion.div>
      </motion.div>
    </div>
  )
}
