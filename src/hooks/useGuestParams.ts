import { useMemo } from 'react'

export type GuestParams = {
  title: string
  personas: number
  /** true solo si title y personas vienen válidos en la URL */
  hasGuest: boolean
}

const DEFAULT_PERSONAS = 10

/**
 * Lee parámetros de la URL.
 * Ejemplo: /?title=Flia%20Mamani&personas=2
 *
 * Si faltan o son inválidos, hasGuest=false y se oculta
 * la sección "Invitación para / title / cupo".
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

    const personasValid = Number.isFinite(parsed) && parsed >= 1 && parsed <= 20
    const hasGuest = rawTitle.length > 0 && personasValid

    return {
      title: hasGuest ? rawTitle : '',
      personas: hasGuest ? parsed : DEFAULT_PERSONAS,
      hasGuest,
    }
  }, [])
}
