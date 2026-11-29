import { motion } from 'framer-motion'
import { Gem } from 'lucide-react'
import { wedding } from '../../config/wedding'
import { Carousel } from '../Carousel'

export function DressCode() {
  return (
    <section className="bg-white">
      <Carousel
        images={wedding.images.gallery.slice(0, 3)}
        className="h-[42vh] min-h-[260px] w-full"
      />
      <motion.div
        className="px-6 py-14 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
      >
        <Gem className="mx-auto mb-4 text-accent" size={34} strokeWidth={1.2} />
        <p className="font-sans text-xs tracking-[0.3em] text-muted uppercase">
          Dress code
        </p>
        <h2 className="mt-2 font-sans text-base tracking-[0.2em] text-muted uppercase">
          {wedding.dressCode.title}
        </h2>
        <p className="mt-4 font-sans text-xs tracking-[0.16em] text-muted uppercase">
          {wedding.dressCode.note}
        </p>
        <p className="mt-1 font-sans text-xs tracking-[0.12em] text-muted/80 uppercase">
          {wedding.dressCode.hint}
        </p>
      </motion.div>
    </section>
  )
}
