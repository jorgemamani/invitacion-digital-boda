import { useMemo } from 'react'

/** Tope absoluto del selector (también límite del param URL) */
export const MAX_PERSONAS = 20

/** Sin param en la URL: máximo disponible en el selector */
const DEFAULT_MAX_SIN_URL = 10

export type GuestParams = {
  title: string
  /** Máximo del selector RSVP */
  personas: number
  /** true si title + personas vienen válidos (bloque "Invitación para") */
  hasGuest: boolean
}

/**
 * Lee parámetros de la URL.
 * Ejemplo: /?title=Flia%20Mamani&personas=20
 *
 * - `personas` válido (1–20) define el cupo del selector, aunque falte title.
 * - `hasGuest` requiere title + personas para mostrar saludo y preseleccionar el cupo.
 * - Sin params: cupo máx. 10 y el formulario arranca en 1.
 */
export function useGuestParams(): GuestParams {
  return useMemo(() => {
    const params = new URLSearchParams(window.location.search)

    const rawTitle = (
      params.get('title') ||
      params.get('familia') ||
      params.get('nombre') ||
      ''
    ).trim()

    const rawPersonas =
      params.get('personas') ||
      params.get('cantidad') ||
      params.get('guests')

    const parsed =
      rawPersonas != null && rawPersonas.trim() !== ''
        ? parseInt(rawPersonas, 10)
        : NaN

    const personasValid =
      Number.isFinite(parsed) && parsed >= 1 && parsed <= MAX_PERSONAS

    const hasGuest = rawTitle.length > 0 && personasValid

    return {
      title: hasGuest ? rawTitle : '',
      personas: personasValid ? parsed : DEFAULT_MAX_SIN_URL,
      hasGuest,
    }
  }, [])
}
