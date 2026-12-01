import { motion } from 'framer-motion'
import { useMemo, useState, type FormEvent } from 'react'
import { wedding } from '../../config/wedding'

type RsvpProps = {
  guestTitle: string
  maxPersonas: number
  /** Si viene de la URL, el selector arranca en maxPersonas */
  hasGuest?: boolean
}

type GuestForm = {
  nombre: string
  apellido: string
  asiste: 'si' | 'no' | ''
  dieta: string
  trago: string
  cancion: string
  wpp: string
  mensaje: string
}

const emptyGuest = (): GuestForm => ({
  nombre: '',
  apellido: '',
  asiste: '',
  dieta: wedding.rsvp.dietaryOptions[0],
  trago: '',
  cancion: '',
  wpp: '',
  mensaje: '',
})

export function Rsvp({ guestTitle, maxPersonas, hasGuest = false }: RsvpProps) {
  const options = useMemo(
    () => Array.from({ length: maxPersonas }, (_, i) => i + 1),
    [maxPersonas],
  )

  // Invitación personalizada: preselecciona el cupo de la URL (ej. 20).
  // Sin personalizar: arranca en 1 (el máx. del selector puede ser 10 o el de la URL).
  const initialCount = hasGuest ? maxPersonas : 1

  const [count, setCount] = useState(initialCount)
  const [guests, setGuests] = useState<GuestForm[]>(() =>
    Array.from({ length: initialCount }, () => emptyGuest()),
  )
  const [sent, setSent] = useState(false)
  const [hasConfirmados, setHasConfirmados] = useState(false)
  const [sending, setSending] = useState(false)
  const [error, setError] = useState('')

  const updateCount = (n: number) => {
    setCount(n)
    setGuests((prev) => {
      const next = [...prev]
      while (next.length < n) next.push(emptyGuest())
      return next.slice(0, n)
    })
  }

  const updateGuest = (index: number, patch: Partial<GuestForm>) => {
    setGuests((prev) =>
      prev.map((g, i) => (i === index ? { ...g, ...patch } : g)),
    )
  }

  /** Al enviar: si no asiste, no mandamos los opcionales. */
  const guestsForSubmit = () =>
    guests.map((g) =>
      g.asiste === 'si'
        ? g
        : {
            ...g,
            dieta: '',
            trago: '',
            cancion: '',
            wpp: '',
            mensaje: '',
          },
    )

  const openWhatsApp = (list: GuestForm[]) => {
    const lines = [
      `Confirmación de asistencia`,
      `Invitación: ${guestTitle}`,
      `Personas: ${count} / cupo ${maxPersonas}`,
      '',
      ...list.map((g, i) => {
        return [
          `Invitado ${i + 1}: ${g.nombre} ${g.apellido}`,
          `Asiste: ${g.asiste === 'si' ? 'Sí' : g.asiste === 'no' ? 'No' : '-'}`,
          g.asiste === 'si' && g.dieta ? `Dieta: ${g.dieta}` : null,
          g.trago ? `Trago preferido: ${g.trago}` : null,
          g.cancion ? `Canción que no puede faltar: ${g.cancion}` : null,
          g.wpp ? `WhatsApp: ${g.wpp}` : null,
          g.mensaje ? `Mensaje: ${g.mensaje}` : null,
        ]
          .filter(Boolean)
          .join('\n')
      }),
    ]

    const text = encodeURIComponent(lines.join('\n'))
    window.open(
      `https://wa.me/${wedding.rsvp.whatsapp}?text=${text}`,
      '_blank',
      'noopener,noreferrer',
    )
  }

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')

    if (guests.some((g) => !g.asiste)) {
      setError('Indicá si cada invitado confirma o no puede asistir.')
      return
    }

    const cleaned = guestsForSubmit()
    const payload = {
      invitation: guestTitle,
      maxPersonas,
      count,
      guests: cleaned,
    }

    const sheetsUrl = wedding.rsvp.sheetsUrl.trim()

    const alguienConfirma = cleaned.some((g) => g.asiste === 'si')

    if (!sheetsUrl) {
      openWhatsApp(cleaned)
      setHasConfirmados(alguienConfirma)
      setSent(true)
      return
    }

    setSending(true)
    try {
      // Apps Script a veces no responde CORS en POST “normal”;
      // text/plain evita preflight y el script igual parsea el JSON.
      await fetch(sheetsUrl, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload),
      })

      if (wedding.rsvp.alsoWhatsApp) openWhatsApp(cleaned)
      setHasConfirmados(alguienConfirma)
      setSent(true)
    } catch {
      setError('No se pudo guardar. Intentá de nuevo en unos segundos.')
    } finally {
      setSending(false)
    }
  }

  return (
    <section className="bg-accent px-5 py-16 text-white">
      <motion.div
        className="mx-auto max-w-md"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 'some', margin: '0px 0px -40px 0px' }}
      >
        {sent ? (
          <div className="rounded-2xl border border-white/25 bg-white/15 px-6 py-10 text-center">
            <p className="font-sans text-sm tracking-[0.2em] uppercase">
              ¡Confirmación enviada!
            </p>
            <p className="mx-auto mt-4 max-w-xs font-sans text-sm leading-relaxed text-white/90">
              Recibimos tus datos correctamente. Gracias por responder.
            </p>
            {hasConfirmados ? (
              <p className="mx-auto mt-5 max-w-xs font-serif text-xl leading-snug text-white">
                ¡Te esperamos en este día tan especial!
              </p>
            ) : (
              <p className="mx-auto mt-5 max-w-xs font-sans text-sm leading-relaxed text-white/85">
                Lamentamos que no puedan acompañarnos. Igual están en
                nuestros corazones.
              </p>
            )}
            <p className="mx-auto mt-5 max-w-xs font-sans text-xs leading-relaxed text-white/70">
              Si querés agregar o modificar a alguien, volvé a abrir el link de
              la invitación.
            </p>
          </div>
        ) : (
          <>
            <h2 className="text-center font-sans text-sm tracking-[0.28em] uppercase">
              Confirmá tu asistencia
            </h2>
            <p className="mt-3 text-center font-sans text-sm text-white/90">
              Antes del {wedding.rsvpDeadline}
            </p>
            <p className="mt-2 text-center font-sans text-xs tracking-[0.12em] text-white/75 uppercase">
              {guestTitle} · máximo {maxPersonas}{' '}
              {maxPersonas === 1 ? 'persona' : 'personas'}
            </p>

            <form
              onSubmit={submit}
              className="mt-8 rounded-2xl border border-white/25 bg-white/15 p-5"
            >
              <label className="block font-sans text-[11px] tracking-[0.18em] uppercase">
                Número de personas a confirmar
                <select
                  value={count}
                  onChange={(e) => updateCount(Number(e.target.value))}
                  className="mt-2 w-full appearance-none rounded-md border border-white/40 bg-accent px-3 py-3 font-sans text-sm text-white outline-none"
                >
                  {options.map((n) => (
                    <option key={n} value={n} className="text-black">
                      {n} {n === 1 ? 'persona' : 'personas'}
                    </option>
                  ))}
                </select>
              </label>

              <div className="mt-6 space-y-8">
                {guests.map((g, i) => (
                  <div key={i} className="space-y-4 border-t border-white/20 pt-5">
                    <p className="font-sans text-xs font-bold tracking-[0.18em] uppercase">
                      Invitado {i + 1}
                    </p>

                    <label className="block font-sans text-[11px] tracking-[0.14em] uppercase">
                      Nombre *
                      <input
                        required
                        value={g.nombre}
                        onChange={(e) =>
                          updateGuest(i, { nombre: e.target.value })
                        }
                        className="mt-1 w-full border-0 border-b border-white/50 bg-transparent py-2 outline-none"
                      />
                    </label>

                    <label className="block font-sans text-[11px] tracking-[0.14em] uppercase">
                      Apellido *
                      <input
                        required
                        value={g.apellido}
                        onChange={(e) =>
                          updateGuest(i, { apellido: e.target.value })
                        }
                        className="mt-1 w-full border-0 border-b border-white/50 bg-transparent py-2 outline-none"
                      />
                    </label>

                    <div className="flex flex-col gap-2">
                      <button
                        type="button"
                        onClick={() => updateGuest(i, { asiste: 'si' })}
                        className={`rounded-full border px-4 py-2.5 font-sans text-xs tracking-[0.16em] uppercase transition ${
                          g.asiste === 'si'
                            ? 'border-white bg-white text-accent'
                            : 'border-white/60'
                        }`}
                      >
                        ¡Confirmo!
                      </button>
                      <button
                        type="button"
                        onClick={() => updateGuest(i, { asiste: 'no' })}
                        className={`rounded-full border px-4 py-2.5 font-sans text-xs tracking-[0.16em] uppercase transition ${
                          g.asiste === 'no'
                            ? 'border-white bg-white text-accent'
                            : 'border-white/60'
                        }`}
                      >
                        No podré asistir
                      </button>
                    </div>

                    {g.asiste === 'si' && (
                      <div className="space-y-4 rounded-xl border border-white/20 bg-white/10 p-4">
                        <p className="font-sans text-[10px] leading-relaxed tracking-[0.08em] text-white/75 uppercase">
                          Los siguientes datos son opcionales, pero nos ayudan a
                          organizar mejor el día
                        </p>

                        <label className="block font-sans text-[11px] tracking-[0.14em] uppercase">
                          ¿Algún requerimiento en la alimentación?
                          <select
                            value={g.dieta}
                            onChange={(e) =>
                              updateGuest(i, { dieta: e.target.value })
                            }
                            className="mt-2 w-full appearance-none rounded-md border border-white/40 bg-accent px-3 py-3 font-sans text-sm text-white outline-none"
                          >
                            {wedding.rsvp.dietaryOptions.map((opt) => (
                              <option
                                key={opt}
                                value={opt}
                                className="text-black"
                              >
                                {opt}
                              </option>
                            ))}
                          </select>
                        </label>

                        <label className="block font-sans text-[11px] tracking-[0.14em] uppercase">
                          ¿Cuál es tu trago preferido?
                          <input
                            value={g.trago}
                            onChange={(e) =>
                              updateGuest(i, { trago: e.target.value })
                            }
                            placeholder="Ej. Fernet, vino, gaseosa..."
                            className="mt-1 w-full border-0 border-b border-white/50 bg-transparent py-2 outline-none placeholder:text-white/40"
                          />
                        </label>

                        <label className="block font-sans text-[11px] tracking-[0.14em] uppercase">
                          La canción que no puede faltar
                          <input
                            value={g.cancion}
                            onChange={(e) =>
                              updateGuest(i, { cancion: e.target.value })
                            }
                            placeholder="Canción y artista"
                            className="mt-1 w-full border-0 border-b border-white/50 bg-transparent py-2 outline-none placeholder:text-white/40"
                          />
                        </label>

                        <label className="block font-sans text-[11px] tracking-[0.14em] uppercase">
                          WhatsApp de contacto
                          <input
                            type="tel"
                            value={g.wpp}
                            onChange={(e) =>
                              updateGuest(i, { wpp: e.target.value })
                            }
                            placeholder="Ej. 387 123 4567"
                            className="mt-1 w-full border-0 border-b border-white/50 bg-transparent py-2 outline-none placeholder:text-white/40"
                          />
                        </label>

                        <label className="block font-sans text-[11px] tracking-[0.14em] uppercase">
                          Comentá tus buenos deseos
                          <input
                            value={g.mensaje}
                            onChange={(e) =>
                              updateGuest(i, { mensaje: e.target.value })
                            }
                            className="mt-1 w-full border-0 border-b border-white/50 bg-transparent py-2 outline-none"
                          />
                        </label>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <button
                type="submit"
                disabled={sending}
                className="mt-8 w-full rounded-sm bg-white/20 px-4 py-3.5 font-sans text-xs tracking-[0.22em] uppercase transition hover:bg-white hover:text-accent disabled:opacity-60"
              >
                {sending ? 'Enviando...' : 'Enviar confirmación'}
              </button>
              {error && (
                <p className="mt-3 text-center font-sans text-xs text-red-200">
                  {error}
                </p>
              )}
            </form>
          </>
        )}
      </motion.div>
    </section>
  )
}
