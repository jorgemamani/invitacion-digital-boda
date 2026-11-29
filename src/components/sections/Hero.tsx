import { motion } from 'framer-motion'
import { wedding } from '../../config/wedding'
import { useCountdown } from '../../hooks/useCountdown'
import { Carousel } from '../Carousel'

type HeroProps = {
  guestTitle?: string
}

export function Hero({ guestTitle }: HeroProps) {
  const countdown = useCountdown(wedding.date)
  const units = [
    { label: 'DÍAS', value: countdown.days },
    { label: 'HORAS', value: countdown.hours },
    { label: 'MINUTOS', value: countdown.minutes },
    { label: 'SEGUNDOS', value: countdown.seconds },
  ]

  return (
    <section className="hero-screen relative">
      <div className="absolute inset-0">
        <Carousel
          images={[wedding.images.hero, ...wedding.images.gallery.slice(0, 2)]}
          className="h-full w-full"
          overlay
        />
      </div>

      <div className="relative z-10 flex h-full min-h-[inherit] flex-col items-center justify-between px-5 pt-14 pb-8 text-center text-white">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          {guestTitle && (
            <p className="mb-3 font-sans text-[10px] tracking-[0.28em] text-white/80 uppercase">
              {guestTitle}
            </p>
          )}
          <h1 className="font-serif text-[2.5rem] leading-tight drop-shadow-sm">
            {wedding.couple.displayName}
          </h1>
          <p className="mt-3 font-sans text-xs tracking-[0.3em] uppercase">
            {wedding.hero.tagline}
          </p>
        </motion.div>

        <motion.div
          className="w-full"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35, duration: 0.7 }}
        >
          <div className="mb-4 grid grid-cols-4 gap-1.5">
            {units.map((u) => (
              <div
                key={u.label}
                className="rounded-md bg-accent/90 px-1 py-2.5 shadow-lg backdrop-blur-sm"
              >
                <div className="font-sans text-xl font-medium tabular-nums">
                  {String(u.value).padStart(2, '0')}
                </div>
                <div className="mt-1 text-[8px] tracking-[0.12em] text-white/90">
                  {u.label}
                </div>
              </div>
            ))}
          </div>
          <p className="font-sans text-[11px] tracking-[0.18em] text-white/90 uppercase">
            {wedding.hero.approaching}
          </p>
        </motion.div>
      </div>
    </section>
  )
}
