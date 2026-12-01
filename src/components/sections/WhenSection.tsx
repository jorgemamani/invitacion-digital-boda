import { motion } from 'framer-motion'
import { CalendarDays } from 'lucide-react'
import { wedding } from '../../config/wedding'

export function WhenSection() {
  return (
    <section className="bg-white px-6 py-16 text-center">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.6 }}
      >
        <CalendarDays className="mx-auto mb-4 text-accent" size={36} strokeWidth={1.25} />
        <h2 className="font-sans text-lg tracking-[0.28em] text-muted uppercase">
          ¿CUÁNDO?
        </h2>
        <p className="mt-3 font-sans text-base tracking-[0.12em] text-muted">
          {wedding.dateLabel}
        </p>
      </motion.div>
    </section>
  )
}
