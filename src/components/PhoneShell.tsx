import type { ReactNode } from 'react'

type PhoneShellProps = {
  children: ReactNode
}

/**
 * Contenedor mobile-first: en celular ocupa todo el ancho;
 * en desktop se ve como una tarjeta de teléfono centrada.
 */
export function PhoneShell({ children }: PhoneShellProps) {
  return (
    <div className="phone-stage">
      <div className="phone-frame relative">{children}</div>
    </div>
  )
}
