import { motion } from 'framer-motion'
import { Gift, Copy, Check } from 'lucide-react'
import { useState } from 'react'
import { wedding } from '../../config/wedding'
import { Modal } from '../Modal'

export function Gifts() {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState<'alias' | 'cbu' | null>(null)

  const copy = async (value: string, key: 'alias' | 'cbu') => {
    try {
      await navigator.clipboard.writeText(value)
      setCopied(key)
      window.setTimeout(() => setCopied(null), 1800)
    } catch {
      /* ignore */
    }
  }

  return (
    <section className="bg-accent px-6 py-16 text-center text-white">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
      >
        <Gift className="mx-auto mb-4" size={36} strokeWidth={1.3} />
        <h2 className="font-sans text-sm tracking-[0.28em] uppercase">Regalos</h2>
        <p className="mx-auto mt-5 max-w-sm font-sans text-sm leading-relaxed text-white/95">
          {wedding.gifts.message}
        </p>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="mt-7 inline-flex border border-white/80 px-7 py-2.5 font-sans text-[11px] tracking-[0.22em] uppercase transition hover:bg-white hover:text-accent"
        >
          Contribuir
        </button>
      </motion.div>

      <Modal open={open} onClose={() => setOpen(false)} title="Datos bancarios">
        <div className="space-y-4 text-left">
          <p className="font-sans text-xs tracking-[0.16em] text-muted uppercase">
            {wedding.gifts.bank}
          </p>

          {wedding.gifts.holder && (
            <div className="rounded-xl bg-[#f7f4f6] p-4">
              <p className="font-sans text-[10px] tracking-[0.2em] text-muted uppercase">
                Titular
              </p>
              <p className="mt-1 font-sans text-sm font-medium text-accent">
                {wedding.gifts.holder}
              </p>
            </div>
          )}

          <div className="rounded-xl bg-[#f7f4f6] p-4">
            <p className="font-sans text-[10px] tracking-[0.2em] text-muted uppercase">
              Alias
            </p>
            <div className="mt-1 flex items-center justify-between gap-3">
              <p className="font-sans text-sm font-medium break-all text-accent">
                {wedding.gifts.alias}
              </p>
              <button
                type="button"
                onClick={() => copy(wedding.gifts.alias, 'alias')}
                className="rounded-full bg-white p-2 text-accent shadow-sm"
                aria-label="Copiar alias"
              >
                {copied === 'alias' ? <Check size={16} /> : <Copy size={16} />}
              </button>
            </div>
          </div>

          {wedding.gifts.cbu && (
            <div className="rounded-xl bg-[#f7f4f6] p-4">
              <p className="font-sans text-[10px] tracking-[0.2em] text-muted uppercase">
                CBU
              </p>
              <div className="mt-1 flex items-center justify-between gap-3">
                <p className="font-sans text-sm font-medium break-all text-accent">
                  {wedding.gifts.cbu}
                </p>
                <button
                  type="button"
                  onClick={() => copy(wedding.gifts.cbu, 'cbu')}
                  className="rounded-full bg-white p-2 text-accent shadow-sm"
                  aria-label="Copiar CBU"
                >
                  {copied === 'cbu' ? <Check size={16} /> : <Copy size={16} />}
                </button>
              </div>
            </div>
          )}
        </div>
      </Modal>
    </section>
  )
}
