import { useEffect, useState } from 'react'

export type Countdown = {
  days: number
  hours: number
  minutes: number
  seconds: number
  done: boolean
}

export function useCountdown(targetIso: string): Countdown {
  const calc = (): Countdown => {
    const diff = new Date(targetIso).getTime() - Date.now()
    if (diff <= 0) {
      return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true }
    }
    const days = Math.floor(diff / (1000 * 60 * 60 * 24))
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24)
    const minutes = Math.floor((diff / (1000 * 60)) % 60)
    const seconds = Math.floor((diff / 1000) % 60)
    return { days, hours, minutes, seconds, done: false }
  }

  const [value, setValue] = useState<Countdown>(calc)

  useEffect(() => {
    const id = window.setInterval(() => setValue(calc()), 1000)
    return () => window.clearInterval(id)
  }, [targetIso])

  return value
}
